// TAB 2 · MẪU 1 — TU TẬP (port của lib/m1/tutap.dart, mockup mau1/s2.png): "Nhạc thiền & Chánh niệm":
// H1 + phụ đề, ô tìm kiếm, hàng chip lọc, thẻ "Khuyến ngệ" (cuộn ngang), danh sách bài phát được.
// Cuộn tiếp: "Công cụ tu tập".
// Riêng của app này: danh sách phát = SOUND_LIBRARY (n2/data.js); bấm play → startSoundSession(id)
// (mở màn Thiền định với âm nền + thời lượng của bài); thanh tiến độ của bài = tỉ lệ phút thiền hôm nay.
import { useState } from 'react';
import { useN2 } from '../ds';
import { useShell } from '../shell';
import { useEconomy, SOUND_LIBRARY, startSoundSession } from '../data';
import { go } from '../../lib/router';
import { showPending } from '../pending';
import { Illus } from '../illus';
import { MIcon } from '../icons';
import { M1, K1, M1_FONT, M1_LINE, m1t, M1H1, M1H2, M1Card, M1Chip, M1PlayButton, M1IconBox, M1ToolIconBox, M1ThinBar, M1_IT, M1_CARD_SHADOW } from './parts';

const CHIPS = [
  ['all', 'Tất cả'],
  ['nhac', 'Nhạc thiền'],
  ['chuong', 'Tiếng chuông'],
  ['kinh', 'Kinh tụng'],
  ['thien', 'Thiền định'],
  ['moho', 'Chuông mõ'],
];

/** Nhóm của mỗi bài (giống cats của _tracks trong bản Dart) — suy từ chủ đề icon của bài. */
const SUBJECT_CATS = { bell: ['chuong', 'moho'], lotus: ['nhac', 'thien'], scroll: ['kinh'] };
/** Nhãn badge của thẻ carousel theo chủ đề (bài "Khuyên ngệ" ghi đè). */
const SUBJECT_TAG = { bell: 'Tiếng chuông', lotus: 'Thiền định', scroll: 'Kinh tụng' };

const TOOLS = [
  { label: 'Tràng hạt 108', illus: 'm1_mala', onTap: () => go('niemphat') },
  { label: 'Chuông mõ', illus: 'm1_it_bell', onTap: () => go('chuong') },
  { label: 'Thiền định', illus: 'gen/g_m1_meditator', onTap: () => go('thien') },
  { label: 'Tìm chùa', illus: 'gen/g_m1_temple', onTap: () => showPending('Tìm chùa') },
  { label: 'Kinh sách', illus: 'm1_it_scroll', onTap: () => go('kinhlist') },
  { label: 'Lịch âm', illus: 'gen/g_m1_moon', onTap: () => go('lich') },
];

/** Thẻ Khuyến ngệ: rộng ~90% màn, lộ mép thẻ kế; bấm thẻ/nút play → mở phiên thiền của bài.
 *  Thẻ đầu (bài featured) = "Khuyến ngệ" ảnh bình minh; thẻ kế = bài thường, ảnh m1_hero (như bản Dart). */
function FeatureCard({ item, progress, first }) {
  const n2 = useN2();
  return (
    <M1Card radius={14} border={1.5} borderColor="#D1CAB0" shadow={M1_CARD_SHADOW} onTap={() => startSoundSession(item.id)} style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
      <div style={{ position: 'relative', width: '100%', flexShrink: 0 }}>
        <Illus name={first ? 'm1_card_sunrise' : 'm1_hero'} w={437 * K1} h={149 * K1} fit="cover" style={{ borderRadius: `${n2.m1(12.5)}px ${n2.m1(12.5)}px 0 0`, overflow: 'hidden', display: 'block' }} />
        <div style={{ position: 'absolute', top: n2.m1(14), right: n2.m1(16.5), height: n2.m1(37), padding: `0 ${n2.m1(14)}px`, backgroundColor: M1.green, borderRadius: n2.m1(10), display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <span style={m1t(n2, 15, { color: M1.white, weight: 600 })}>{first ? 'Khuyến ngệ' : SUBJECT_TAG[item.subject] || 'Thiền định'}</span>
        </div>
      </div>
      <div style={{ padding: `${n2.m1(6)}px ${n2.m1(20.5)}px ${n2.m1(22)}px ${n2.m1(20)}px`, width: '100%', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', alignItems: 'stretch' }}>
        <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={m1t(n2, 22.5, { weight: 700, maxLines: 1, overflow: 'ellipsis' })}>{item.title}</div>
            <div style={m1t(n2, 15.5, { color: '#636460', maxLines: 1, overflow: 'ellipsis' })}>{item.minutes} phút</div>
          </div>
          <M1PlayButton size={50} alignRight style={{ transform: `translateX(${n2.m1(10)}px)` }} onTap={() => startSoundSession(item.id)} />
        </div>
        <div style={{ height: n2.m1(14.3) }} />
        <M1ThinBar value={progress} />
      </div>
    </M1Card>
  );
}

/** Một bài trong danh sách: ô icon mint + tên + thời lượng + nút play. */
function TrackCard({ item, onTap }) {
  const n2 = useN2();
  return (
    <M1Card radius={14} borderColor={M1.cardBorder2} onTap={() => onTap(item)} style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', height: n2.m1(86), padding: `0 ${n2.m1(13.5)}px 0 ${n2.m1(17)}px`, boxSizing: 'border-box' }}>
      <M1IconBox illus={M1_IT[item.subject] || 'm1_it_lotus'} />
      <div style={{ width: n2.m1(15.5), flexShrink: 0 }} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={m1t(n2, 19, { weight: 700, maxLines: 1, overflow: 'ellipsis' })}>{item.title}</div>
        <div style={m1t(n2, 16, { color: '#767676', maxLines: 1, overflow: 'ellipsis' })}>{item.minutes} phút</div>
      </div>
      <M1PlayButton size={40} alignRight onTap={() => onTap(item)} />
    </M1Card>
  );
}

/** Dòng mở màn khác (Kinh sách / công cụ thiền, chuông): ô icon + nhãn + mũi tên. */
function EntryCard({ label, sub, illus, onTap }) {
  const n2 = useN2();
  return (
    <M1Card radius={14} borderColor={M1.cardBorder2} onTap={onTap} style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', height: n2.m1(86), padding: `0 ${n2.m1(15.5)}px 0 ${n2.m1(17)}px`, boxSizing: 'border-box' }}>
      <M1IconBox illus={illus} />
      <div style={{ width: n2.m1(18), flexShrink: 0 }} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={m1t(n2, 19, { weight: 700, maxLines: 1, overflow: 'ellipsis' })}>{label}</div>
        {sub && <div style={m1t(n2, 16, { color: '#767676', maxLines: 1, overflow: 'ellipsis' })}>{sub}</div>}
      </div>
      <MIcon name="chevron_right" size={n2.m1(26)} color={M1.play} />
    </M1Card>
  );
}

export default function TuTap() {
  const n2 = useN2();
  const s = n2.s;
  const { top, bottom } = useShell();
  const eco = useEconomy();
  const [query, setQuery] = useState('');
  const [cat, setCat] = useState('all');

  const q = query.trim().toLowerCase();
  // Danh sách phát = SOUND_LIBRARY; bài "Khuyến ngệ" (featured) đã có ở carousel nên xếp xuống cuối danh sách.
  const others = SOUND_LIBRARY.filter((t) => !t.featured);
  const featured = SOUND_LIBRARY.filter((t) => t.featured);
  const match = (t) => (cat === 'all' || (SUBJECT_CATS[t.subject] || []).includes(cat)) && (!q || t.title.toLowerCase().includes(q));
  const tracks = [...others, ...featured].filter(match);
  // Carousel: thẻ Khuyến ngệ + thẻ kế (bài thường đầu tiên) để lộ mép như mockup
  const features = [...featured, ...others.filter((t) => !t.featured)].slice(0, 2);
  const showFeature = (cat === 'all' || cat === 'nhac' || cat === 'thien') && !q;
  const showKinhEntry = cat === 'kinh';
  const showTool = cat === 'thien' || cat === 'moho';
  const progressOf = (item) => Math.min(1, eco.medMin / Math.max(1, item.minutes));
  // Ô tìm kiếm: contentPadding 14.6px × 2 + dòng chữ 16px (TextFieldMaterial dùng bodyLarge height 1.5)
  const searchH = n2.m1(14.6) * 2 + n2.m1(16) * 1.5;

  return (
    <div style={{ position: 'absolute', inset: 0, backgroundColor: M1.bg, lineHeight: M1_LINE, display: 'flex', flexDirection: 'column', paddingTop: top }}>
      <style>{`.m1-input::placeholder{color:${M1.textGrey2};opacity:1}`}</style>
      <div className="n2-scroll" style={{ flex: 1, minHeight: 0, paddingBottom: bottom + n2.m1(24) }}>
        {/* H1 + phụ đề */}
        <div style={{ paddingLeft: n2.m1(M1.pagePad), paddingTop: n2.m1(13.7) }}>
          <M1H1 text="Tu tập" />
          <div style={m1t(n2, 18, { color: M1.textGrey })}>Nhạc thiền &amp; Chánh niệm</div>
        </div>

        {/* Ô tìm kiếm */}
        <div style={{ margin: `${n2.m1(24)}px ${n2.m1(25)}px 0 ${n2.m1(25)}px`, height: searchH, display: 'flex', flexDirection: 'row', alignItems: 'center', backgroundColor: M1.searchBg, borderRadius: n2.m1(12), paddingLeft: n2.m1(17), boxSizing: 'border-box' }}>
          <MIcon name="search" size={n2.m1(26)} color={M1.iconGrey} />
          <input
            className="m1-input"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm bài thiền, nhạc chuông..."
            aria-label="Tìm bài thiền, nhạc chuông"
            style={{ flex: 1, minWidth: 0, marginLeft: n2.m1(9), marginRight: n2.m1(12), ...m1t(n2, 16, { color: M1.text, height: 1.5 }), caretColor: M1.gold, outline: 'none', border: 0, background: 'transparent', paddingLeft: 0, paddingRight: 0, paddingBottom: 0, fontFamily: M1_FONT }}
          />
        </div>

        {/* Hàng chip lọc */}
        <div className="n2-row" style={{ height: n2.m1(62.5), paddingLeft: n2.m1(25), paddingRight: n2.m1(25), paddingTop: n2.m1(18.5), columnGap: n2.m1(14), alignItems: 'stretch' }}>
          {CHIPS.map(([id, label]) => (
            <M1Chip key={id} label={label} selected={cat === id} onTap={() => setCat(id)} style={{ height: 'auto', alignSelf: 'stretch' }} />
          ))}
        </div>

        {/* Thẻ Khuyến ngệ (cuộn ngang, lộ mép thẻ kế) */}
        {showFeature && (
          <div style={{ paddingTop: n2.m1(22.5) }}>
            <div className="n2-row" style={{ height: n2.m1(257), paddingLeft: n2.m1(25), paddingRight: n2.m1(25), columnGap: n2.m1(14), alignItems: 'stretch' }}>
              {features.map((f, i) => (
                <div key={f.id} style={{ width: n2.m1(442), flexShrink: 0 }}>
                  <FeatureCard item={f} progress={progressOf(f)} first={i === 0} />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* luôn hiển thị: danh sách có sẵn thẻ vào màn Nhạc thiền riêng (v2.7.0) */}
          <>
            <div style={{ paddingLeft: n2.m1(27), paddingTop: n2.m1(25.4) }}>
              <M1H2 text={cat === 'all' ? 'Nhạc thiền tĩnh tâm' : 'Bài phát được'} />
            </div>
            <div style={{ height: n2.m1(11.7) }} />
            <div style={{ paddingLeft: n2.m1(25), paddingRight: n2.m1(25), display: 'flex', flexDirection: 'column', rowGap: n2.m1(13) }}>
              {/* Màn Nhạc thiền riêng (v2.7.0): 20 bài không lời, chọn bài nghe trực tiếp */}
              <EntryCard label="Nhạc thiền" sub="20 bài Phật giáo không lời · chọn bài để nghe" illus="m1_it_lotus" onTap={() => go('nhacthien')} />
              {/* Màn Nhật ký tu tập (v2.17.0): ghi cảm nhận mỗi ngày */}
              <EntryCard label="Nhật ký tu tập" sub="Ghi cảm nhận sau giờ công phu · +1 lá/ngày" illus="m1_it_scroll" onTap={() => go('nhatky')} />
              {showKinhEntry && <EntryCard label="Kinh sách" sub="Mở kho kinh để đọc & tụng" illus="m1_it_scroll" onTap={() => go('kinhlist')} />}
              {tracks.map((t) => (
                <TrackCard key={t.id} item={t} onTap={(x) => startSoundSession(x.id)} />
              ))}
              {showTool && <EntryCard label={cat === 'thien' ? 'Thiền định' : 'Chuông mõ'} illus={cat === 'thien' ? 'm1_it_lotus' : 'm1_it_bell'} onTap={() => go(cat === 'thien' ? 'thien' : 'chuong')} />}
              {tracks.length === 0 && !showKinhEntry && !showTool && (
                <div style={{ padding: `${n2.m1(18)}px 0`, textAlign: 'center' }}>
                  <span style={m1t(n2, 16, { color: M1.textGrey })}>Không có bài nào khớp</span>
                </div>
              )}
            </div>
          </>

        {/* ── CÔNG CỤ TU TẬP (cuộn xuống mới thấy) ── */}
        <div style={{ paddingTop: n2.m1(26), paddingLeft: n2.m1(25), paddingRight: n2.m1(25) }}>
          <div style={{ paddingLeft: n2.m1(2) }}>
            <M1H2 text="Công cụ tu tập" />
          </div>
          <div style={{ height: n2.m1(13) }} />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', columnGap: n2.m1(15), rowGap: n2.m1(13) }}>
            {TOOLS.map((t) => (
              <M1Card key={t.label} radius={14} borderColor={M1.cardBorder2} padding={[13, 14, 13, 14]} onTap={t.onTap} style={{ display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
                <M1ToolIconBox illus={t.illus} />
                <div style={{ width: n2.m1(9), flexShrink: 0 }} />
                <div style={{ flex: 1, minWidth: 0, ...m1t(n2, 18, { weight: 700, maxLines: 1, overflow: 'ellipsis' }) }}>{t.label}</div>
              </M1Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
