// Minh họa BITMAP của bộ giao diện N2 (nguyên tắc của N2: không vẽ minh họa bằng emoji/icon vector).
//  - <Illus name="m1_buddha" />        ảnh trích từ mockup (assets/illus), mặc định hiện ĐÚNG kích thước mockup
//  - <ThemeIllus subject="bell" />     ảnh theo mẫu giao diện đang chọn (mockup riêng từng mẫu hoặc ảnh sinh bằng AI)
// Kích thước `w`/`h` là dp THIẾT KẾ (chuẩn màn 390), tự nhân tỉ lệ màn hình như trong bản Flutter.
import { useN2 } from './ds';
import { usePalette } from './palette';

const BASE = import.meta.env.BASE_URL;

/** Minh họa trích từ mockup: tên → [rộng px mockup, cao px mockup, số mẫu]. */
export const ILLUS = {
  m1_avatar: [43, 43, 1],
  m1_bell: [64, 64, 1],
  m1_buddha: [304, 366, 1],
  m1_buddha_dark: [304, 366, 1],
  m1_card_sunrise: [436, 149, 1],
  m1_cell_bell: [135, 63, 1],
  m1_cell_incense: [133, 63, 1],
  m1_cell_mala: [135, 63, 1],
  m1_handlotus: [34, 30, 1],
  m1_hero: [436, 161, 1],
  m1_incense: [56, 72, 1],
  m1_it_bell: [54, 54, 1],
  m1_it_lotus: [54, 54, 1],
  m1_it_scroll: [54, 54, 1],
  m1_leaf: [48, 56, 1],
  m1_logo_lotus: [52, 38, 1],
  m1_mala: [76, 58, 1],
  m2_avatar: [64, 64, 2],
  m2_book: [63, 62, 2],
  m2_buddha: [374, 342, 2],
  m2_buddha_dark: [374, 342, 2],
  m2_cell_cal: [60, 56, 2],
  m2_cell_listen: [68, 56, 2],
  m2_cell_med: [60, 56, 2],
  m2_hero_art: [199, 281, 2],
  m2_logo_lotus: [66, 42, 2],
  m3_avatar: [46, 46, 3],
  m3_banner_art: [225, 235, 3],
  m3_banyan: [204, 201, 3],
  m3_bellcard: [192, 150, 3],
  m3_buddha: [280, 326, 3],
  m3_buddha_dark: [280, 326, 3],
  m3_cell_med: [54, 53, 3],
  m3_cell_pray: [54, 54, 3],
  m3_cell_read: [54, 54, 3],
  m3_headset: [190, 150, 3],
  m3_leaf_big: [92, 114, 3],
  m3_logo_lotus: [42, 42, 3],
  m3_mala: [376, 382, 3],
  m3_meditator: [132, 118, 3],
  m3_wave: [52, 32, 3],
  m3_woodfish: [186, 154, 3],
  nav_m1_book_off: [38, 30, 1],
  nav_m1_book_on: [38, 30, 1],
  nav_m1_buddha_off: [31, 33, 1],
  nav_m1_buddha_on: [31, 33, 1],
  nav_m1_home_off: [31, 32, 1],
  nav_m1_lotus_on: [41, 28, 1],
  nav_m1_user_off: [31, 31, 1],
  nav_m2_book_off: [39, 31, 2],
  nav_m2_book_on: [43, 31, 2],
  nav_m2_lotus2_off: [44, 31, 2],
  nav_m2_lotus2_on: [44, 31, 2],
  nav_m2_lotus_off: [43, 31, 2],
  nav_m2_lotus_on: [43, 31, 2],
  nav_m2_user_off: [31, 32, 2],
  nav_m3_buddha_off: [32, 30, 3],
  nav_m3_buddha_on: [32, 30, 3],
  nav_m3_cal_off: [32, 30, 3],
  nav_m3_cal_on: [32, 30, 3],
  nav_m3_group_off: [50, 30, 3],
  nav_m3_home_off: [38, 30, 3],
  nav_m3_home_on: [38, 30, 3],
  nav_m3_user_off: [29, 30, 3],
};

/** Kích thước thiết kế (dp chuẩn 390, CHƯA nhân tỉ lệ màn). Ảnh không có trong bảng → 100×100. */
export function illusDesign(name) {
  const d = ILLUS[name];
  if (!d) return { w: 100, h: 100 };
  return { w: d[0] * KOf(d[2]), h: d[1] * KOf(d[2]) };
}
const KOf = (mau) => ({ 1: 390 / 493, 2: 390 / 492, 3: 390 / 514 })[mau] || 1;

/** Địa chỉ ảnh: 'gen/<tên>' → n2/illus/gen/<tên>.webp ; tên có dấu '/' khác = đường dẫn trong public/. */
export const illusUrl = (name) =>
  name.startsWith('gen/') ? `${BASE}n2/illus/${name}.webp` : name.includes('/') ? `${BASE}${name.replace(/^\/?/, '').replace(/\.png$/, '.webp')}` : `${BASE}n2/illus/${name}.webp`;

/**
 * Ảnh minh họa đúng kích thước mockup. `w`/`h` ghi đè (dp thiết kế). `tint` tô màu đơn sắc (giữ alpha).
 * `fit`: 'contain' (mặc định) | 'cover' | 'fill'.
 */
export function Illus({ name, w, h, fit = 'contain', tint, style, className = '', alt = '' }) {
  const n2 = useN2();
  const d = illusDesign(name);
  const box = { width: (w ?? d.w) * n2.s, height: (h ?? d.h) * n2.s, flexShrink: 0, position: 'relative', ...style };
  const url = illusUrl(name);
  if (tint) {
    const size = fit === 'cover' ? 'cover' : 'contain';
    return (
      <div
        className={className}
        style={{
          ...box,
          backgroundColor: tint,
          WebkitMaskImage: `url("${url}")`,
          maskImage: `url("${url}")`,
          WebkitMaskSize: size,
          maskSize: size,
          WebkitMaskRepeat: 'no-repeat',
          maskRepeat: 'no-repeat',
          WebkitMaskPosition: 'center',
          maskPosition: 'center',
        }}
      />
    );
  }
  return (
    <div className={className} style={box}>
      <img src={url} alt={alt} draggable={false} style={{ display: 'block', width: '100%', height: '100%', objectFit: fit === 'fill' ? 'fill' : fit }} />
    </div>
  );
}

// ── Minh họa theo MẪU giao diện đang chọn ────────────────────────────────
/** Ảnh mockup dùng chung mọi mẫu (ưu tiên hơn bản sinh). */
const SHARED_MOCK = { mala: 'm3_mala', banyan: 'banyan_real' };
/** Silhouette TRẮNG dùng chung — icon minh họa trên nút nền đậm. */
const SHARED_GEN = { leaf_white: 'gen/g_m1_leaf_white', pray_white: 'gen/g_m1_pray_white' };
const SHARED_GEN_ASPECT = { leaf_white: 0.86, pray_white: 0.69 };
/** Ảnh mockup riêng từng mẫu. */
const THEME_MOCK = { avatar: 'avatar', buddha: 'buddha', buddha_dark: 'buddha_dark' };
const GEN_PREFIX = { ivory: 'g_m1_', jade: 'g_m2_', apricot: 'g_m3_' };
/** Mẫu CHƯA có ảnh gen cho các chủ đề này → dùng bản gen Mẫu 1. */
const GEN_MISSING = { jade: ['bud', 'lotus_bloom', 'pray_lotus', 'singing_bowl'] };
/** Tỉ lệ w/h của ảnh gen (đo từ file 720px). */
const GEN_ASPECT = {
  g_m1_: { bell: 0.73, bud: 0.91, flame: 0.75, incense_altar: 0.75, leaf_big: 0.7, lotus_bloom: 1.14, mala_big: 0.73, meditator: 0.93, moon: 1.06, music: 1.11, pray_lotus: 0.69, quest_scroll: 1.37, singing_bowl: 1.45, sutra: 1.13, temple: 1.06, woodfish: 1.07 },
  g_m2_: { bell: 0.69, flame: 0.69, incense_altar: 0.73, leaf_big: 0.75, mala_big: 0.76, meditator: 0.98, moon: 0.95, music: 1.23, quest_scroll: 1.51, sutra: 1.12, temple: 0.99, woodfish: 1.13 },
  g_m3_: { bell: 0.73, bud: 0.91, flame: 0.75, incense_altar: 0.75, leaf_big: 0.7, lotus_bloom: 1.14, mala_big: 0.73, meditator: 0.93, moon: 1.06, music: 1.11, pray_lotus: 0.69, quest_scroll: 1.37, singing_bowl: 1.45, sutra: 1.13, temple: 1.06, woodfish: 1.07 },
};
const MAU_OF = { ivory: 'm1', jade: 'm2', apricot: 'm3' };

/** Tên ảnh (đưa vào <Illus>) cho chủ đề `subject` theo mẫu `themeKey`. */
export function themeIllusAsset(themeKey, subject) {
  if (subject.startsWith('gen/') || subject.includes('/')) return subject; // đã là tên ảnh đầy đủ
  if (SHARED_MOCK[subject]) return SHARED_MOCK[subject];
  if (SHARED_GEN[subject]) return SHARED_GEN[subject];
  if (THEME_MOCK[subject]) return `${MAU_OF[themeKey] || 'm1'}_${THEME_MOCK[subject]}`;
  let prefix = GEN_PREFIX[themeKey] || 'g_m1_';
  if (GEN_MISSING[themeKey]?.includes(subject)) prefix = 'g_m1_';
  return `gen/${prefix}${subject}`;
}

/** Tỉ lệ w/h của ảnh. */
export function themeIllusAspect(asset) {
  const shared = Object.entries(SHARED_GEN).find(([, v]) => v === asset);
  if (shared) return SHARED_GEN_ASPECT[shared[0]] || 1;
  if (asset.startsWith('gen/')) {
    const base = asset.slice(4);
    const cut = base.indexOf('_', base.indexOf('_') + 1);
    return GEN_ASPECT[base.slice(0, cut + 1)]?.[base.slice(cut + 1)] || 1;
  }
  const d = illusDesign(asset);
  return d.w > 0 && d.h > 0 ? d.w / d.h : 1;
}

/**
 * Ảnh minh họa [subject] theo mẫu hiện tại:
 *  • cho MỘT trong w/h → chiều kia tính đúng tỉ lệ ảnh;
 *  • cho cả hai → ảnh nằm vừa (contain) trong ô đó;
 *  • không cho → ảnh trích mockup hiện đúng kích thước mockup, ảnh gen 100×100.
 * Chủ đề: avatar · buddha · buddha_dark · mala · banyan · bell · woodfish · meditator · temple · sutra ·
 * moon · incense_altar · flame · music · mala_big · quest_scroll · lotus_bloom · bud · pray_lotus ·
 * singing_bowl · leaf_big · leaf_white · pray_white
 */
export function ThemeIllus({ subject, w, h, fit = 'contain', tint, style }) {
  const key = usePalette().key;
  const asset = themeIllusAsset(key, subject);
  if (w != null && h != null) return <Illus name={asset} w={w} h={h} fit={fit} tint={tint} style={style} />;
  if (w == null && h == null) return <Illus name={asset} fit={fit} tint={tint} style={style} />;
  const ar = themeIllusAspect(asset);
  const width = w ?? h * ar;
  const height = h ?? w / ar;
  return <Illus name={asset} w={width} h={height} fit={fit} tint={tint} style={style} />;
}

/** Ô icon minh họa: nền primaryTint bo 13 + viền + ảnh nằm vừa trong ô `illus`. */
export function IllusIconBox({ subject, size = 44, illus = 36, color, radius = 13, style }) {
  const n2 = useN2();
  const pal = usePalette();
  return (
    <div
      style={{
        width: n2.dx(size),
        height: n2.dx(size),
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        backgroundColor: color || pal.primaryTint,
        borderRadius: n2.dx(radius),
        border: `1px solid ${pal.border}`,
        boxSizing: 'border-box',
        ...style,
      }}
    >
      <ThemeIllus subject={subject} w={illus} h={illus} />
    </div>
  );
}

/** Pill "ảnh + chữ" — vd ví lá vàng, số hạt. */
export function IllusPill({ text, subject, illus = 14, color, textColor, style }) {
  const n2 = useN2();
  const pal = usePalette();
  return (
    <div
      className="n2-noselect"
      style={{
        display: 'inline-flex',
        flexDirection: 'row',
        alignItems: 'center',
        alignSelf: 'flex-start',
        padding: `${n2.dx(3.5)}px ${n2.dx(11)}px ${n2.dx(3.5)}px ${n2.dx(9)}px`,
        backgroundColor: color || pal.primaryTint,
        borderRadius: 999,
        border: `1px solid ${pal.border}`,
        ...style,
      }}
    >
      <ThemeIllus subject={subject} w={illus} h={illus} />
      <span style={{ fontSize: 10, fontWeight: 800, letterSpacing: 0.6, color: textColor || pal.primaryDark, marginLeft: 5 }}>{text}</span>
    </div>
  );
}

/** Trạng thái trống / chờ: ảnh + tiêu đề + phụ đề + nội dung tuỳ chọn. */
export function IllusEmpty({ title, subtitle, children, subject = 'bud', height = 90, titleSize = 14.5 }) {
  const pal = usePalette();
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: 28, textAlign: 'center' }}>
      <ThemeIllus subject={subject} h={height} />
      <div style={{ fontSize: titleSize, fontWeight: 700, color: pal.textPrimary, marginTop: 14 }}>{title}</div>
      {subtitle && <div style={{ fontSize: 11.5, lineHeight: 1.4, color: pal.textSecondary, marginTop: 5 }}>{subtitle}</div>}
      {children && <div style={{ marginTop: 16 }}>{children}</div>}
    </div>
  );
}
