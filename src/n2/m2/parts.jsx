// MẪU 2 · Thanh Ngọc An Nhiên — màu đo từ mockup (mau2/s1..s3), hằng số và widget dùng chung
// trong mẫu (port của lib/m2/parts.dart).
// Quy ước: mọi kích thước viết theo PX MOCKUP (màn 492px) rồi đổi sang px màn hình bằng `n2.m2(px)`;
// chữ theo px mockup → `m2t(n2, px, {...})` / `useM2Text()` (cao dòng mặc định 1.42 như bản Flutter).
import { useN2, Haptic } from '../ds';
import { Illus } from '../illus';
import { SOFT_SHADOW } from '../ui';
import { snack } from '../overlay';

/** Hệ số px mockup → dp (chuẩn màn 390) của mẫu 2. */
export const kM2 = 390 / 492;

/** Màu đo trực tiếp từ mockup mẫu 2. */
export const M2C = {
  bg: '#F3FAF9', // nền trang
  ink: '#0B1514', // chữ chính (gần đen)
  ink2: '#4B5F5C', // chữ phụ
  teal: '#4A9689', // teal nút / FAB / dát vàng
  tealDeep: '#0F766E', // = ST.primary
  ring: '#47958A', // vòng tiến độ
  ringTrack: '#D4EAE7',
  mint: '#DAEEEB', // nút nền mint
  iconTeal: '#3A625C', // icon nét mảnh
  // Hero (s1)
  heroA: '#A4D1C8', // gradient trái-trên
  heroB: '#EBF5F1', // gradient phải-dưới
  heroBadgeBg: '#D4F7D9',
  heroBadgeText: '#215631',
  heroBorder: '#91ADA7',
  heroDesc: '#192623',
  heroBtnText: '#0F1E1A',
  lunarBadgeBg: '#DAEAE8',
  lunarBadgeText: '#273634',
  // Kinh sách (s2)
  chipSelBg: '#D9EBEB',
  chipSelText: '#1F3D3A',
  chipBg: '#F7FDFD',
  chipBorder: '#DDE5E5',
  searchBorder: '#C7D1D0',
  searchIcon: '#7A8A88',
  searchText: '#6F7574',
  badgeBg: '#E0EEEA',
  badgeText: '#2A4743',
  subText: '#3A3F3E',
  // Dát vàng (s3)
  barTeal: '#4E8A80',
  gold: '#EBC876',
  goldDeep: '#C9A85C',
  barGray: '#E2E7EB',
  dotGray: '#D9DDE0',
  stageTop: '#D2E9E3', // nền sân khấu (trên)
  stageMid: '#EEF7F6', // nền sân khấu (dưới)
  chipBorder3: '#DDE3E2',
};

/** Bóng đổ mềm của thẻ trắng (cùng chuẩn docx). */
export const m2CardShadow = SOFT_SHADOW;

/** Kiểu chữ theo px mockup (mặc định màu chữ chính M2C.ink, cao dòng như bản Flutter dựng golden). */
export const M2_LINE = 1.42; // Be Vietnam Pro: ascent 1.09em + descent 0.33em (đo từ golden)
export const m2t = (n2, px, { height = M2_LINE, ...o } = {}) => n2.tp(2, px, { color: M2C.ink, height, ...o });
export function useM2Text() {
  const n2 = useN2();
  return (px, o) => m2t(n2, px, o);
}

/** `padding` kiểu Flutter: số (cả 4 phía) hoặc [trái, trên, phải, dưới] theo px mockup → chuỗi CSS. */
function padCss(n2, padding) {
  if (padding == null) return undefined;
  const p = Array.isArray(padding) ? padding : [padding, padding, padding, padding];
  return `${n2.m2(p[1])}px ${n2.m2(p[2])}px ${n2.m2(p[3])}px ${n2.m2(p[0])}px`;
}

/** Thẻ trắng bo góc (bo theo px mockup) — nền trắng, bóng mềm, viền không. */
export function M2Card({ children, radiusPx = 15, padding, onTap, color, style, className = '' }) {
  const n2 = useN2();
  return (
    <div
      role={onTap ? 'button' : undefined}
      tabIndex={onTap ? 0 : undefined}
      onClick={
        onTap
          ? () => {
              Haptic.light();
              onTap();
            }
          : undefined
      }
      className={onTap ? `n2-press ${className}` : className}
      style={{ padding: padCss(n2, padding), backgroundColor: color || '#FFFFFF', borderRadius: n2.m2(radiusPx), boxShadow: m2CardShadow, boxSizing: 'border-box', ...style }}
    >
      {children}
    </div>
  );
}

/** Chip pill: chọn = nền mint chữ teal đậm; thường = nền trắng viền nhạt. */
export function M2Chip({ label, selected, onTap, fontSizePx = 15, heightPx = 36, selectedColor, style }) {
  const n2 = useN2();
  return (
    <button
      type="button"
      onClick={() => {
        Haptic.selection();
        onTap?.();
      }}
      style={{
        height: n2.m2(heightPx),
        padding: `0 ${n2.m2(15)}px`,
        backgroundColor: selected ? selectedColor || M2C.chipSelBg : M2C.chipBg,
        borderRadius: 999,
        border: `1px solid ${selected ? 'transparent' : M2C.chipBorder}`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        boxSizing: 'border-box',
        ...style,
      }}
    >
      <span style={m2t(n2, fontSizePx, { weight: 500, color: selected ? M2C.chipSelText : '#1C1F20', maxLines: 1, overflow: 'ellipsis' })}>{label}</span>
    </button>
  );
}

/**
 * Hộp icon mint vuông (lưới tiện ích phần dưới trang chủ). `illus` = tên ảnh minh họa
 * ('gen/<tên>' hoặc tên mockup) — KHÔNG dùng icon vector cho minh họa nội dung.
 */
export function M2IconBox({ illus, icon, sizePx = 46, style }) {
  const n2 = useN2();
  return (
    <div
      style={{
        width: n2.m2(sizePx),
        height: n2.m2(sizePx),
        backgroundColor: M2C.mint,
        borderRadius: n2.m2(12),
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        boxSizing: 'border-box',
        ...style,
      }}
    >
      {illus && <Illus name={illus} w={sizePx * 0.9 * kM2} h={sizePx * 0.9 * kM2} />}
    </div>
  );
}

/** Tiêu đề khối H2 (phần dưới trang chủ, cùng phong cách). */
export function M2H2({ text, style }) {
  const n2 = useN2();
  return <div style={{ ...m2t(n2, 20, { weight: 700 }), ...style }}>{text}</div>;
}

/**
 * Vòng tiến độ % — đường kính ngoài (khung) 94px mockup, nét 11px đầu bo, bắt đầu 12h theo chiều
 * kim đồng hồ (như CircularProgressIndicator của Flutter: nét vẽ trong khung).
 */
export function M2Ring({ value, label, sizePx = 94, strokePx = 11, fontPx = 23, style }) {
  const n2 = useN2();
  const size = n2.m2(sizePx);
  const stroke = n2.m2(strokePx);
  const v = Math.max(0, Math.min(1, value || 0));
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  return (
    <div style={{ width: size, height: size, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, ...style }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ position: 'absolute', inset: 0, transform: 'rotate(-90deg)' }} aria-hidden="true">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={M2C.ringTrack} strokeWidth={stroke} />
        {v > 0 && <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={M2C.ring} strokeWidth={stroke} strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - v)} />}
      </svg>
      <span style={m2t(n2, fontPx, { weight: 700 })}>{label}</span>
    </div>
  );
}

/** Điểm danh / lá vàng: ép kiểu % hiển thị (làm tròn LÊN, tối đa 100). */
export function m2Percent(value, target) {
  if (target <= 0 || value <= 0) return 0;
  return Math.max(0, Math.min(100, Math.ceil((value * 100) / target)));
}

const LUNAR_MONTHS = ['Một', 'Hai', 'Ba', 'Tư', 'Năm', 'Sáu', 'Bảy', 'Tám', 'Chín', 'Mười', 'Mười Một', 'Mười Hai'];

/** Tên tháng âm lịch kiểu đọc số (mockup: "14 Tháng Chạp" → dữ liệu thật). */
export function m2LunarLabel(day, month, { leap = false } = {}) {
  const name = month >= 1 && month <= 12 ? LUNAR_MONTHS[month - 1] : String(month);
  return `${day} Tháng ${name}${leap ? ' (nhuận)' : ''}`;
}

/** Tượng Phật mẫu 2 đúng kích thước mockup (gồm sen, nụ, lá hai bên). `dark` = trạng thái CHƯA dát vàng. */
export const m2Buddha = (dark = false) => <Illus name={dark ? 'm2_buddha_dark' : 'm2_buddha'} />;

/** Thông báo nổi (SnackBar floating nền teal đậm, chữ trắng) của mẫu 2. */
export const m2Toast = (msg) => snack(msg, { bg: M2C.tealDeep, radius: 14, fontSize: 12.5, weight: 600, color: '#FFFFFF' });

/** Icon Material chưa có trong icons.jsx — path 24×24. */
export const M2_ICON_PATHS = {
  keyboard_arrow_down: 'M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6z',
};
export function M2Icon({ name, size, color, style }) {
  const d = M2_ICON_PATHS[name];
  if (!d) return null;
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} style={{ flexShrink: 0, fill: color, ...style }} aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

/** Lerp 2 màu hex (như Color.lerp của Flutter). */
export function lerpColor(a, b, t) {
  const pa = parseInt(a.slice(1), 16);
  const pb = parseInt(b.slice(1), 16);
  const ch = (sh) => Math.round(((pa >> sh) & 255) + (((pb >> sh) & 255) - ((pa >> sh) & 255)) * t);
  return `rgb(${ch(16)},${ch(8)},${ch(0)})`;
}
