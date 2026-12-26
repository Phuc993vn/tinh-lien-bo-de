// TAB 1 · MẪU 1 — TRANG CHỦ (port của lib/m1/home.dart, mockup mau1/s1.png): header trắng (logo sen +
// tên app vàng + avatar), H1, thẻ Hero (ảnh màu nước + Lời Phật dạy hôm nay), "Nghi thức mỗi ngày"
// (3 ô kem), "Thói khóa hôm nay" (3 vòng %). Cuộn tiếp: Tiện ích tu tập (Kinh sách / Lịch âm /
// Nhạc thiền / Tìm chùa), Cây Đa (quét lá) và Nhiệm vụ ngày.
import { useMemo } from 'react';
import { useN2, Haptic } from '../ds';
import { usePalette } from '../palette';
import { useShell } from '../shell';
import { useEconomy, QUESTS } from '../data';
import { DAILY_QUOTES } from '../../data/content';
import { upcomingEvents } from '../../data/events';
import { go } from '../../lib/router';
import { Illus } from '../illus';
import { MIcon } from '../icons';
import { sheet, snack } from '../overlay';
import { showPending } from '../pending';
import { BanyanPhoto, SweepButton } from '../banyan';
import { M1, K1, M1_LINE, m1t, M1H1, M1H2, M1Card, M1Ring, M1IconBox, M1ThinBar } from './parts';

const pct = (v, target) => (target <= 0 ? 0 : Math.min(100, Math.round((v / target) * 100)));

/** Lời Phật dạy theo ngày (chỉ số = số ngày từ 2026-01-01); các dòng nối thành một đoạn. */
function useQuote() {
  return useMemo(() => {
    const n = DAILY_QUOTES.length;
    const day = Math.floor((Date.now() - new Date(2026, 0, 1).getTime()) / 86400000);
    const q = DAILY_QUOTES[((day % n) + n) % n];
    const parts = q.text
      .split('\n')
      .map((x) => x.trim())
      .filter(Boolean);
    return { text: parts.join(' '), src: q.source || '' };
  }, []);
}

/** Hàng ngang cách đều (`gap` theo px mockup) — thay các SizedBox ngang giữa các Expanded. */
function Row({ gap = 0, children, style }) {
  const n2 = useN2();
  return <div style={{ display: 'flex', flexDirection: 'row', columnGap: n2.m1(gap), width: '100%', ...style }}>{children}</div>;
}

const UTILS = [
  { title: 'Kinh sách', sub: 'Đọc & tụng kinh', illus: 'm1_it_scroll', onTap: () => go('kinhlist') },
  { title: 'Lịch âm', sub: 'Âm lịch · ngày lễ', illus: 'gen/g_m1_moon', onTap: () => go('lich') },
  { title: 'Nhạc thiền', sub: 'Nhạc & chuông lặng', illus: 'm1_it_lotus', onTap: () => go('thien') },
  { title: 'Tìm chùa', sub: 'Chùa gần bạn', illus: 'gen/g_m1_temple', onTap: () => showPending('Tìm chùa') },
];

/** Ô kem: phần trên = ảnh gốc của ô (nền kem + icon + khói hương), phần dưới nối bằng gradient cùng màu + nhãn. */
function RitualBox({ label, illus, onTap }) {
  const n2 = useN2();
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => {
        Haptic.light();
        onTap();
      }}
      style={{
        flex: 1,
        minWidth: 0,
        borderRadius: n2.m1(14),
        border: `1px solid ${M1.creamBorder}`,
        boxShadow: '0 2px 8px rgba(0,0,0,0.078)',
        overflow: 'hidden',
        background: 'linear-gradient(180deg, #F9F2D9 0%, #F9F0D9 65%, #F4F4EF 100%)',
        boxSizing: 'border-box',
        cursor: 'pointer',
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', paddingBottom: n2.m1(20) }}>
        <div style={{ height: n2.m1(14) }} />
        {/* 63px mockup (626→689) = đúng chiều cao khối ảnh gốc */}
        <div style={{ width: '100%', height: n2.m1(63) }}>
          <Illus name={illus} fit="fill" style={{ width: '100%', height: '100%' }} />
        </div>
        {/* nhãn nằm sát ngay dưới icon như mockup (đè lên mép dưới khối ảnh) */}
        <div style={{ transform: `translateY(${-n2.m1(4)}px)`, maxWidth: '100%', ...m1t(n2, 16.5, { weight: 500, color: '#1A1408', align: 'center', maxLines: 1, overflow: 'ellipsis' }) }}>{label}</div>
      </div>
    </div>
  );
}

/** Thẻ tiện ích: ô icon mint + tiêu đề + dòng phụ. */
function UtilCard({ title, sub, illus, onTap }) {
  const n2 = useN2();
  return (
    <M1Card radius={16} padding={13} onTap={onTap} style={{ display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
      <M1IconBox illus={illus} />
      <div style={{ width: n2.m1(11), flexShrink: 0 }} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={m1t(n2, 20, { weight: 700, maxLines: 1, overflow: 'ellipsis' })}>{title}</div>
        <div style={{ height: n2.m1(2) }} />
        <div style={m1t(n2, 13, { color: M1.textGrey, maxLines: 1, overflow: 'ellipsis' })}>{sub}</div>
      </div>
    </M1Card>
  );
}

/** Bảng "Nhiệm vụ hôm nay": ví lá + 5 nhiệm vụ (đã xong = tick xanh, thưởng +2 lá). */
function QuestSheet() {
  const n2 = useN2();
  const s = n2.s;
  const pal = usePalette();
  const eco = useEconomy();
  return (
    <div style={{ lineHeight: M1_LINE }}>
      <div style={{ height: 10 * s }} />
      <div style={{ width: 44 * s, height: 4 * s, borderRadius: 999, backgroundColor: pal.border, margin: '0 auto' }} />
      <div style={{ height: 12 * s }} />
      <div style={m1t(n2, 22, { weight: 800 })}>Nhiệm vụ hôm nay</div>
      <div style={m1t(n2, 14, { color: M1.textGrey })}>Ví lá vàng: {eco.wallet} lá</div>
      <div style={{ height: 10 * s }} />
      {QUESTS.map((d) => {
        const done = !!eco.quests[d.id];
        return (
          <div key={d.id} style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', padding: `${4 * s}px ${16 * s}px` }}>
            <div style={{ width: 24 * s, display: 'flex', justifyContent: 'center', flexShrink: 0 }}>
              <MIcon name={done ? 'check_circle' : 'radio_button_unchecked'} size={22 * s} color={done ? pal.success : pal.border} />
            </div>
            <div style={{ flex: 1, minWidth: 0, marginLeft: 16 * s }}>
              <div style={m1t(n2, 17, { height: 1.5, maxLines: 1, overflow: 'ellipsis' })}>{d.title}</div>
              <div style={m1t(n2, 13, { color: M1.textGrey })}>{d.desc}</div>
            </div>
            <span style={m1t(n2, 13.5, { weight: 700, color: pal.secondary, height: 1.33 })}>+{d.leaves}</span>
          </div>
        );
      })}
      <div style={{ height: 8 * s }} />
    </div>
  );
}

export default function Home() {
  const n2 = useN2();
  const s = n2.s;
  const pal = usePalette();
  const { top, bottom } = useShell();
  const eco = useEconomy();
  const { text: quote, src: quoteSrc } = useQuote();
  // 3 lễ/vía sắp tới (yêu cầu 2026-12-26: lấp khoảng trống cuối Trang chủ)
  const upcoming = useMemo(() => upcomingEvents(new Date(), 3), []);

  const sweptToday = eco.swept || eco.fallen === 0;
  const rings = [
    { name: 'Tịnh tâm', pct: pct(eco.medMin, 20), onTap: () => go('thien') },
    { name: 'Niệm Phật', pct: pct(eco.beadsToday, 108), onTap: () => go('niemphat') },
    { name: 'Thời khóa', pct: pct(eco.kinhRead, 20), onTap: () => go('kinhlist') },
  ];

  /** Chia sẻ lời Phật dạy (Share.share của bản Dart); trình duyệt không hỗ trợ thì sao chép. */
  const shareQuote = async () => {
    Haptic.light();
    const text = `"${quote || 'Tâm bình thế giới bình.'}"${quoteSrc ? `\n${quoteSrc}` : ''}\n— Lời Phật Dạy Hôm Nay · Tịnh Liên Bồ Đề`;
    try {
      if (navigator.share) {
        await navigator.share({ text });
        return;
      }
      await navigator.clipboard.writeText(text);
      snack('Đã sao chép lời Phật dạy', { bg: pal.primaryDark, radius: 14 });
    } catch {
      /* người dùng huỷ chia sẻ */
    }
  };

  const showQuests = () => sheet(<QuestSheet />, { safeBottom: true, background: pal.surface, style: { borderRadius: 24 } });

  return (
    <div style={{ position: 'absolute', inset: 0, backgroundColor: M1.bg, lineHeight: M1_LINE, display: 'flex', flexDirection: 'column', paddingTop: top }}>
      {/* ── Header trắng: logo sen vàng + tên app (vàng) + avatar tròn ──
          (Flutter: SizedBox 67.8px + viền dưới 1dp NẰM NGOÀI SizedBox → tổng 67.8px + 1) */}
      <div style={{ backgroundColor: M1.white, borderBottom: `1px solid ${M1.hair}`, height: n2.m1(67.8) + 1, boxSizing: 'border-box', position: 'relative', flexShrink: 0 }}>
        <div style={{ position: 'absolute', top: n2.m1(7.8), left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'flex-end' }}>
            <Illus name="m1_logo_lotus" style={{ marginBottom: n2.m1(3) }} />
            <div style={{ width: n2.m1(4) }} />
            <span style={m1t(n2, 25.5, { color: M1.gold, weight: 700 })}>Tịnh Liên Bồ Đề</span>
          </div>
        </div>
        {/* Khối avatar 43px (vùng tròn nằm sát trái-dưới khối); hộp chạm 44dp tâm tại tâm vùng tròn */}
        <button
          type="button"
          aria-label="Cá nhân"
          onClick={() => {
            Haptic.light();
            go('canhan');
          }}
          style={{ position: 'absolute', top: n2.m1(2.6), right: n2.m1(16.9), width: 44 * s, height: 44 * s }}
        >
          <Illus name="m1_avatar" style={{ position: 'absolute', right: n2.m1(3.1), top: n2.m1(2.7) }} />
        </button>
      </div>

      <div className="n2-scroll" style={{ flex: 1, minHeight: 0, paddingBottom: bottom + n2.m1(24) }}>
        <div style={{ paddingLeft: n2.m1(M1.pagePad), paddingTop: n2.m1(19.1) }}>
          <M1H1 text="Trang chủ" />
        </div>

        {/* ── Thẻ Hero: ảnh màu nước sen + Lời Phật dạy hôm nay + khối trích dẫn ── */}
        <M1Card
          margin={[25, 19.7, 25, 0]}
          radius={15}
          border={1.5}
          borderColor={M1.cardBorder}
          shadow="0 5px 18px rgba(15,23,42,0.102)"
          style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', overflow: 'hidden' }}
        >
          <div style={{ width: '100%' }}>
            <Illus name="m1_hero" w={437 * K1} h={161 * K1} fit="cover" style={{ width: '100%', height: n2.m1(161) }} />
          </div>
          <div style={{ padding: `${n2.m1(14.2)}px ${n2.m1(17)}px ${n2.m1(15)}px ${n2.m1(20.5)}px`, width: '100%', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
            <div style={m1t(n2, 23.5, { weight: 700 })}>Lời Phật dạy hôm nay</div>
            <div style={{ height: n2.m1(10.7) }} />
            {/* Khối trích dẫn nền kem: dấu “ + 2 dòng lời Phật dạy (bấm = chia sẻ) */}
            <div
              role="button"
              tabIndex={0}
              onClick={shareQuote}
              style={{
                width: '100%',
                boxSizing: 'border-box',
                padding: `0 ${n2.m1(12)}px ${n2.m1(13.1)}px ${n2.m1(15)}px`,
                backgroundColor: M1.quoteBg,
                borderRadius: n2.m1(9),
                display: 'flex',
                alignItems: 'flex-start',
                cursor: 'pointer',
              }}
            >
              {/* Dấu “ : hộp chữ cao 80px nhưng chỉ chiếm 16px để không đẩy khối */}
              <div style={{ position: 'relative', width: n2.m1(24.6), height: n2.m1(16), flexShrink: 0 }}>
                <div style={{ position: 'absolute', top: -n2.m1(3.8) + n2.m1(1.3), left: 0, width: n2.m1(24.6), lineHeight: 1, whiteSpace: 'nowrap', ...m1t(n2, 56, { color: M1.quoteMark, weight: 700 }) }}>“</div>
              </div>
              <div style={{ width: n2.m1(10.4), flexShrink: 0 }} />
              <div style={{ flex: 1, minWidth: 0, paddingTop: n2.m1(12.1), ...m1t(n2, 21.6, { height: 1.2, maxLines: 2, overflow: 'ellipsis' }) }}>{quote}</div>
            </div>
          </div>
        </M1Card>

        {/* ── Nghi thức mỗi ngày: 3 ô nền kem ── */}
        <div style={{ paddingTop: n2.m1(29.4), paddingLeft: n2.m1(25), paddingRight: n2.m1(25) }}>
          <M1H2 text="Nghi thức mỗi ngày" />
          <div style={{ height: n2.m1(15.9) }} />
          <Row gap={17}>
            <RitualBox label="Dâng hương" illus="m1_cell_incense" onTap={() => go('danghuong')} />
            <RitualBox label="Thỉnh chuông" illus="m1_cell_bell" onTap={() => go('chuong')} />
            <RitualBox label="Niệm Phật" illus="m1_cell_mala" onTap={() => go('niemphat')} />
          </Row>
        </div>

        {/* ── Thói khóa hôm nay: 3 thẻ trắng có vòng % ── */}
        <div style={{ paddingTop: n2.m1(15.4), paddingLeft: n2.m1(25), paddingRight: n2.m1(25) }}>
          <M1H2 text="Thói khóa hôm nay" />
          <div style={{ height: n2.m1(14.9) }} />
          <Row gap={17}>
            {rings.map((r) => (
              <M1Card key={r.name} radius={14} borderColor="#D5CDBB" padding={[0, 18, 0, 18]} onTap={r.onTap} style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <M1Ring value={r.pct} target={100} label={`${r.pct}%`} labelSize={18.5} />
                {/* mockup chỉ có tên nhãn ngay dưới vòng (không dòng phụ) */}
                <div style={{ height: n2.m1(11) }} />
                <div style={{ maxWidth: '100%', ...m1t(n2, 18, { weight: 500, align: 'center', maxLines: 1, overflow: 'ellipsis' }) }}>{r.name}</div>
              </M1Card>
            ))}
          </Row>
        </div>

        {/* ── TIỆN ÍCH TU TẬP (cuộn xuống mới thấy): Kinh sách · Lịch âm · Nhạc thiền · Tìm chùa ── */}
        <div style={{ paddingTop: n2.m1(28), paddingLeft: n2.m1(25), paddingRight: n2.m1(25) }}>
          <M1H2 text="Tiện ích tu tập" />
          <div style={{ height: n2.m1(14) }} />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', columnGap: n2.m1(15), rowGap: n2.m1(13) }}>
            {UTILS.map((u) => (
              <UtilCard key={u.title} {...u} />
            ))}
          </div>
        </div>

        {/* ── Cây Đa (quét lá) + Nhiệm vụ ngày ── */}
        <div style={{ paddingTop: n2.m1(13), paddingLeft: n2.m1(25), paddingRight: n2.m1(25) }}>
          <Row gap={15} style={{ alignItems: 'flex-start' }}>
            <M1Card radius={16} padding={14} style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
              {/* CÂY ĐA THẬT (ảnh project gốc) + số lá đang nằm */}
              <div style={{ borderRadius: n2.m1(10), overflow: 'hidden' }}>
                <BanyanPhoto width={134 * K1} height={66 * K1} leaves={sweptToday ? 0 : eco.fallen} leafScale={0.8} />
              </div>
              <div style={{ height: n2.m1(8) }} />
              <div style={m1t(n2, 19, { weight: 700 })}>Cây Đa</div>
              <div style={{ height: n2.m1(6) }} />
              <div style={{ maxWidth: '100%', ...m1t(n2, 14.5, { color: sweptToday ? M1.textGrey : pal.accentGreen, weight: sweptToday ? 500 : 700, maxLines: 1, overflow: 'ellipsis' }) }}>{sweptToday ? 'Đã quét hết lá hôm nay' : `${eco.fallen} lá đã rơi`}</div>
              <div style={{ height: n2.m1(10) }} />
              <SweepButton onTap={() => go('cayda')} height={30} />
            </M1Card>
            <M1Card radius={16} padding={14} onTap={showQuests} style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
              <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', maxWidth: '100%' }}>
                <Illus name="gen/g_m1_quest_scroll" w={26 * K1} h={26 * K1} />
                <div style={{ width: n2.m1(7), flexShrink: 0 }} />
                <div style={m1t(n2, 19, { weight: 700, maxLines: 1, overflow: 'ellipsis' })}>Nhiệm vụ ngày</div>
              </div>
              <div style={{ height: n2.m1(6) }} />
              <div style={{ maxWidth: '100%', ...m1t(n2, 14.5, { color: M1.textGrey, maxLines: 1, overflow: 'ellipsis' }) }}>Hoàn thành: {eco.questsDone}/5 nhiệm vụ</div>
              <div style={{ height: n2.m1(12) }} />
              <M1ThinBar value={eco.questsDone / 5} color={M1.ring} track={M1.ringTrack} style={{ width: '100%' }} />
            </M1Card>
          </Row>
        </div>

        {/* ── Sự kiện sắp tới: 3 lễ/vía gần nhất + nút mở Lịch (lấp khoảng trống cuối Trang chủ) ── */}
        {upcoming.length > 0 && (
          <div style={{ paddingTop: n2.m1(13), paddingLeft: n2.m1(25), paddingRight: n2.m1(25) }}>
            <M1H2 text="Sự kiện sắp tới" />
            <div style={{ height: n2.m1(14.9) }} />
            <M1Card radius={16} padding={14} onTap={() => go('lich')} style={{ display: 'flex', flexDirection: 'column', alignItems: 'stretch' }}>
              {upcoming.map((ev, i) => (
                <div
                  key={`${ev.name}-${i}`}
                  style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', ...(i ? { borderTop: `1px solid ${M1.creamBorder}`, marginTop: n2.m1(10), paddingTop: n2.m1(10) } : {}) }}
                >
                  <div style={{ flexShrink: 0, padding: `${n2.m1(2.8)}px ${n2.m1(9)}px`, backgroundColor: M1.cream, borderRadius: n2.m1(6) }}>
                    <span style={m1t(n2, 12, { color: M1.ringText, weight: 600, whiteSpace: 'nowrap' })}>{ev.lunar ? `${ev.day}/${ev.month} ÂL` : `${ev.day}/${ev.month} DL`}</span>
                  </div>
                  <div style={{ width: n2.m1(10) }} />
                  <div style={{ flex: 1, minWidth: 0, ...m1t(n2, 13.5, { weight: 600 }) }}>{ev.name}</div>
                  <div style={{ width: n2.m1(10) }} />
                  {ev.daysUntil === 0 ? (
                    <span style={{ flexShrink: 0, ...m1t(n2, 12, { color: M1.green, weight: 700, whiteSpace: 'nowrap' }) }}>Hôm nay</span>
                  ) : (
                    <span style={{ flexShrink: 0, ...m1t(n2, 12, { color: M1.textGrey, whiteSpace: 'nowrap' }) }}>còn {ev.daysUntil} ngày</span>
                  )}
                </div>
              ))}
              <button
                type="button"
                aria-label="Xem Lịch"
                onClick={(e) => {
                  e.stopPropagation();
                  Haptic.light();
                  go('lich');
                }}
                className="n2-press"
                style={{
                  marginTop: n2.m1(12),
                  height: n2.m1(38),
                  width: '100%',
                  backgroundColor: M1.btnGold,
                  border: 'none',
                  borderRadius: n2.m1(10),
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: n2.m1(4),
                  cursor: 'pointer',
                  boxSizing: 'border-box',
                }}
              >
                <span style={m1t(n2, 15, { color: '#FFFFFF', weight: 700 })}>Xem Lịch</span>
                <MIcon name="chevron_right" size={n2.m1(20)} color="#FFFFFF" />
              </button>
            </M1Card>
          </div>
        )}
      </div>
    </div>
  );
}
