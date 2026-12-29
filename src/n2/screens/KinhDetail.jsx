// KINH · CHI TIẾT (port của lib/screens/kinh_detail.dart) – màn đọc kinh:
//  • Header SubviewBar + nút A−/A+ chỉnh cỡ chữ 16–24 (mặc định 18)
//  • Hàng chip chọn chương (phần của bài) – nhớ chương đang mở
//  • Nội dung từng chương: câu kệ/đoạn đánh số màu vàng sen, font có chân, giãn dòng 1.75, nền giấy ngà
//  • Nút nổi 'Đọc kinh' góc dưới phải – đọc tuần tự từng câu, tô câu đang đọc và cuộn theo;
//    tích luỹ giây đọc kinh (đủ 600 giây/ngày → nhiệm vụ "Đọc kinh 10 phút")
// Riêng của app này: hiện thêm dòng nghĩa Việt dưới mỗi câu kệ, nút gõ mõ phụ trợ,
// nút "Hoàn thành bài tụng" ở cuối bài.
import { useEffect, useRef, useState } from 'react';
import { useN2, Haptic } from '../ds';
import { usePalette } from '../palette';
import { sectionsOf, sutraById } from '../data';
import { SubviewBar, PillChip, ChipRow, GhostButton } from '../ui';
import { ThemeIllus } from '../illus';
import { MIcon } from '../icons';
import { back } from '../../lib/router';
import { store, useStore } from '../../lib/store';
import { speak, stopSpeaking } from '../../lib/tts';
import { addReadingSeconds } from '../../lib/economy';
import { playMokugyo } from '../../lib/audio';
import { vibrate } from '../../lib/haptics';
import { snack } from '../overlay';

const FONT_MIN = 16;
const FONT_MAX = 24;
const FONT_DEFAULT = 18;
const VERSE_FONT = 'Cormorant Garamond';

export default function KinhDetail({ id }) {
  const n2 = useN2();
  const pal = usePalette();
  const sutra = sutraById(id);
  const reader = useStore((s) => s.reader);
  const ttsVoice = useStore((s) => s.ui.ttsVoice);
  const font = reader.font || FONT_DEFAULT;
  const chapters = sectionsOf(sutra);
  const multi = chapters.length > 1;
  const lastIdx = Math.max(0, chapters.length - 1);
  const [chapterSel, setChapter] = useState(() => Math.min(store.get().sutra.chapters?.[sutra.id] ?? 0, lastIdx));
  // Đổi bài đọc bằng route (kinh/a → kinh/b) KHÔNG remount component → nạp lại chương đã lưu
  // của bài mới và kẹp không vượt số chương (v2.4.0 — lỗi crash khi bài sau ngắn hơn bài trước).
  useEffect(() => {
    setChapter(Math.min(store.get().sutra.chapters?.[sutra.id] ?? 0, Math.max(0, sectionsOf(sutra).length - 1)));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sutra.id]);
  const chapter = Math.min(chapterSel, lastIdx);
  const [playing, setPlaying] = useState(false);
  const [verseIdx, setVerseIdx] = useState(-1);
  const [bump, setBump] = useState(0);
  const scrollRef = useRef(null);
  const run = useRef(0);
  const timer = useRef(0);

  const ch = chapters[chapter];
  const title = (ch.title || '').replace(/^\s*\d{1,3}[.)]\s*/, '').trim();
  const showTitle = !!title && title.toLowerCase() !== sutra.title.toLowerCase();

  useEffect(() => () => {
    run.current++;
    stopSpeaking();
    clearInterval(timer.current);
  }, []);

  useEffect(() => {
    if (!playing) return undefined;
    // Tích luỹ giây đọc kinh (đủ 600s/ngày → nhiệm vụ 'Đọc kinh 10 phút')
    clearInterval(timer.current);
    timer.current = setInterval(() => addReadingSeconds(10), 10000);
    return () => clearInterval(timer.current);
  }, [playing]);

  const stopReading = () => {
    run.current++;
    stopSpeaking();
    clearInterval(timer.current);
    setPlaying(false);
    setVerseIdx(-1);
  };

  const scrollToVerse = (i) => {
    const el = scrollRef.current;
    const node = el?.querySelector(`[data-verse="${i}"]`);
    if (!el || !node) return;
    const top = node.offsetTop - el.offsetTop - el.clientHeight * 0.1;
    el.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  };

  /** Đọc tuần tự từng câu kệ của chương đang mở, bắt đầu từ câu `start`. */
  const readFrom = async (start) => {
    const my = ++run.current;
    setPlaying(true);
    for (let i = start; i < ch.blocks.length; i++) {
      if (run.current !== my) return;
      setVerseIdx(i);
      scrollToVerse(i);
      const b = ch.blocks[i];
      // Giọng AI: audio sinh sẵn theo từng câu kệ của chính chương này (mục public/audio/kinh)
      const audioUrl = ttsVoice === 'ai' ? `audio/kinh/${sutra.id}/${chapter}-${i}.mp3` : undefined;
      await speak(b.type === 'verse' ? b.han : b.text, { audioUrl });
    }
    if (run.current !== my) return;
    clearInterval(timer.current);
    setPlaying(false);
    setVerseIdx(-1);
    snack('Đã đọc xong chương');
  };

  const toggleRead = () => {
    Haptic.light();
    if (playing) {
      stopReading();
      return;
    }
    if (!ch.blocks.length) return;
    readFrom(verseIdx >= 0 ? verseIdx : 0);
  };

  const pickChapter = (i) => {
    if (i === chapter) return;
    Haptic.selection();
    stopReading();
    setChapter(i);
    store.update('sutra', (x) => ({ ...x, chapters: { ...x.chapters, [sutra.id]: i } }));
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  };

  const changeFont = (d) => {
    const v = Math.max(FONT_MIN, Math.min(FONT_MAX, font + d));
    if (v === font) return;
    Haptic.light();
    store.update('reader', { font: v });
  };

  const finishRecitation = () => {
    store.update('sutra', (x) => ({ ...x, reads: { ...x.reads, [sutra.id]: (x.reads[sutra.id] || 0) + 1 } }));
    snack(`Đã ghi nhận 1 biến tụng: ${sutra.title}`);
    back();
  };

  const verseStyle = { fontFamily: `'${VERSE_FONT}', Georgia, serif`, fontSize: font, lineHeight: 1.75, color: pal.textPrimary };
  const bottomDock = Math.max(18, n2.bottom + 6);

  return (
    <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', paddingTop: n2.top, background: pal.bg }}>
      <div style={{ padding: '10px 14px 6px' }}>
        <SubviewBar
          title={sutra.title}
          onBack={() => back()}
          action={
            <div style={{ display: 'flex', flexDirection: 'row' }}>
              <button type="button" onClick={() => changeFont(-1)} disabled={font <= FONT_MIN} aria-label="Chữ nhỏ hơn" style={{ width: 40, height: 40, borderRadius: 14, backgroundColor: pal.surface, border: `1px solid ${pal.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: font <= FONT_MIN ? 0.4 : 1, marginRight: 8 }}>
                <span style={{ fontSize: 11.5, fontWeight: 800, color: pal.primaryDark }}>A−</span>
              </button>
              <button type="button" onClick={() => changeFont(1)} disabled={font >= FONT_MAX} aria-label="Chữ to hơn" style={{ width: 40, height: 40, borderRadius: 14, backgroundColor: pal.surface, border: `1px solid ${pal.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: font >= FONT_MAX ? 0.4 : 1 }}>
                <span style={{ fontSize: 11.5, fontWeight: 800, color: pal.primaryDark }}>A+</span>
              </button>
            </div>
          }
        />
      </div>
      {multi && (
        <div style={{ padding: '2px 14px 6px' }}>
          <ChipRow>
            {chapters.map((_, i) => (
              <PillChip key={i} label={`Chương ${i + 1}`} selected={chapter === i} onTap={() => pickChapter(i)} />
            ))}
          </ChipRow>
        </div>
      )}

      <div style={{ flex: 1, minHeight: 0, position: 'relative' }}>
        <div ref={scrollRef} className="n2-scroll" style={{ position: 'absolute', inset: 0, padding: '4px 20px 132px', boxSizing: 'border-box' }}>
          {/* Đầu chương: minh họa quyển kinh + nhãn 'CHƯƠNG N' + tên phẩm/chương */}
          <div style={{ paddingTop: 4, paddingBottom: 12, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <ThemeIllus subject="sutra" h={64} />
            {multi && (
              <>
                <div style={{ height: 10 }} />
                <div style={{ fontSize: 10, letterSpacing: 2.2, fontWeight: 800, color: pal.primary, textAlign: 'center' }}>CHƯƠNG {chapter + 1}</div>
                <div style={{ height: 5 }} />
              </>
            )}
            {showTitle && <div style={{ fontSize: 17, lineHeight: 1.35, fontWeight: 800, color: pal.primaryDark, textAlign: 'center' }}>{title}</div>}
          </div>

          {ch.blocks.map((b, i) => {
            const active = playing && i === verseIdx;
            const vs = active ? { ...verseStyle, color: pal.primaryDark } : verseStyle;
            return (
              <div key={i} data-verse={i} style={{ padding: '8px 0' }}>
                {b.type === 'mantra' && (
                  <div>
                    <span style={{ fontSize: font - 4, fontWeight: 800, color: pal.primary }}>{b.no}.</span>
                    <span style={vs}> {b.text}</span>
                  </div>
                )}
                {b.type === 'verse' && (
                  <div>
                    <div style={vs}>{b.han}</div>
                    <div style={{ fontFamily: vs.fontFamily, fontStyle: 'italic', fontSize: font - 4, lineHeight: 1.5, color: pal.textSecondary, marginTop: 2 }}>{b.vi}</div>
                  </div>
                )}
                {b.type !== 'mantra' && b.type !== 'verse' && <div style={vs}>{b.text}</div>}
              </div>
            );
          })}

          {/* Hoàn thành bài tụng (riêng của app này) */}
          <div style={{ marginTop: 28, display: 'flex', justifyContent: 'center' }}>
            <div style={{ width: 190 }}>
              <GhostButton height={40} onTap={finishRecitation}>
                Hoàn thành bài tụng
              </GhostButton>
            </div>
          </div>
        </div>

        {/* Vùng nổi góc dưới phải: gõ mõ phụ trợ + thanh nhỏ đang đọc + nút pill Đọc kinh */}
        <div style={{ position: 'absolute', right: 18, bottom: bottomDock, display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
          {/* Gõ mõ phụ trợ (riêng của app này) */}
          <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
            {reader.mokugyo && (
              <button
                type="button"
                onClick={() => {
                  playMokugyo();
                  vibrate(10);
                  setBump((v) => v + 1);
                }}
                aria-label="Gõ mõ"
                className="n2-press"
                style={{ width: 48, height: 48, borderRadius: 999, backgroundColor: pal.primaryTint, border: `1px solid ${pal.border}`, boxShadow: '0 4px 16px rgba(15,23,42,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginRight: 8 }}
              >
                <span key={bump} style={{ position: 'absolute', inset: 0, borderRadius: 999, border: '2px solid #F4D77E', animation: 'n2-ring-out .5s ease-out forwards' }} />
                <ThemeIllus subject="woodfish" w={30} h={30} />
              </button>
            )}
            <button
              type="button"
              role="switch"
              aria-checked={!!reader.mokugyo}
              onClick={() => store.update('reader', { mokugyo: !reader.mokugyo })}
              style={{ height: 30, padding: '0 12px', borderRadius: 999, backgroundColor: reader.mokugyo ? pal.primaryTint : pal.surface, border: `1px solid ${pal.border}`, boxShadow: '0 4px 16px rgba(15,23,42,0.05)', display: 'flex', flexDirection: 'row', alignItems: 'center' }}
            >
              <ThemeIllus subject="woodfish" w={16} h={16} />
              <span style={{ marginLeft: 5, fontSize: 10.5, fontWeight: 700, color: reader.mokugyo ? pal.primaryDark : pal.textSecondary }}>Gõ mõ phụ trợ</span>
            </button>
          </div>
          {playing && (
            <div style={{ padding: '6px 12px', marginBottom: 8, backgroundColor: pal.surface, borderRadius: 999, border: `1px solid ${pal.border}`, boxShadow: '0 4px 16px rgba(15,23,42,0.05)', display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
              <MIcon name="graphic_eq" size={14} color={pal.primary} />
              <span style={{ marginLeft: 5, fontSize: 10.5, fontWeight: 700, color: pal.primaryDark }}>Đang đọc: Chương {chapter + 1}</span>
            </div>
          )}
          <button
            type="button"
            onClick={toggleRead}
            className="n2-press"
            style={{ padding: '14px 20px', borderRadius: 999, backgroundColor: pal.primary, display: 'flex', flexDirection: 'row', alignItems: 'center' }}
          >
            <MIcon name={playing ? 'pause' : 'volume_up'} size={19} color="#FFFFFF" />
            <span style={{ marginLeft: 8, fontSize: 13.5, fontWeight: 800, color: '#FFFFFF' }}>{playing ? 'Tạm dừng' : 'Đọc kinh'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
