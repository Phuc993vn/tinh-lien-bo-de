// MẪU 3 — Nắng Mai Ấm Áp: màu đo từ mockup, hằng, widget dùng chung trong mẫu
// (port của lib/m3/parts.dart) cho Trang chủ / Tu tập / Dát vàng.
import { useN2, Haptic } from '../ds';
import { usePalette } from '../palette';
import { dialog, snack } from '../overlay';
import { Illus, illusUrl } from '../illus';

/** Hệ số px mockup mẫu 3 → dp (chuẩn màn 390; mockup 514×1120) — trùng K[3] của ds.jsx. */
export const kM3 = 390 / 514;

/** Toạ độ px mockup tương ứng với mép dưới status bar. Mọi khoảng cách dọc tính từ đây. */
export const kSafeTopPx = 79;

/** Thước đo của mẫu 3: `m3(px)` = px mockup → px màn hình; `m3y(px)` = px mockup tính từ đầu màn → px từ mép dưới status bar. */
export function useM3() {
  const n2 = useN2();
  return {
    n2,
    s: n2.s,
    m3: n2.m3,
    m3y: (px) => n2.m3(px - kSafeTopPx),
    dx: n2.dx,
    t: n2.t,
  };
}

/** Màu đo trực tiếp từ mockup (mau3/s1..s3). */
export const M3C = {
  // Nền & bề mặt
  bg: '#FEF6EB',
  card: '#FFFFFF',

  // Chữ
  ink: '#16110C', // tiêu đề — gần đen ấm
  inkBody: '#454542', // phụ đề trang chủ
  inkSub: '#4A4438', // phụ đề tu tập / dát vàng
  inkCardSub: '#3A3A3A', // phụ đề thẻ trắng
  inkBrown: '#734417', // chữ nút "Chạm để niệm"
  inkTan: '#985E2D', // badge ngày tu
  inkBtnOutline: '#8D6038', // "Vun vén ngay" / "Đặt lại"
  inkMuted: '#6F695F', // "/108"
  inkGold: '#845F19', // chip "+1 lá"
  inkRust: '#A06B35', // "Hồi hướng công đức"
  inkSubGold: '#5A4A2E', // phụ đề dát vàng
  inkGrey: '#3B3833', // "Đã dát vàng N%"

  // Banner trang chủ
  bannerA: '#F59272',
  bannerB: '#FCBF86',
  bannerC: '#FDD18A',
  bannerText: '#FFFFFF',

  // Badge / nút viền
  badgeBg: '#FBE7CB',
  badgeLine: '#E5C4A0',
  outlineLine: '#CBAD91',

  // Thẻ tiến độ (hồng / cam / vàng)
  progBg: ['#FEE5DE', '#FDE7D2', '#FEEECC'],
  progLine: ['#DBA698', '#DEB28B', '#DFC080'],
  progIconBg: ['#F6927A', '#F7A460', '#EBB54B'],
  progSub: ['#6B5750', '#6F5741', '#715A36'],
  chevron: '#A8938B',
  tick: '#E9A741',

  // Tu tập
  ringArc: '#E59D49',
  ringTrack: '#F4DFC2',
  tapBtnBg: '#F6E1C5',

  // Dát vàng
  gildBgTop: '#F3D48D',
  gildBgMid: '#F7E2AC',
  gildBgBot: '#FDF0D2',
  gildBarFillA: '#E79C41',
  gildBarFillB: '#E9A84C',
  gildBarTrack: '#EFE3D5',
  goldCardA: '#F0D795',
  goldCardB: '#FFF2D0',
  goldCardC: '#E8CA80',
  goldLine: '#C3A251',
  ctaBg: '#E9A246',
  ctaText: '#FFF8E6',
  creamBtnBg: '#FFF7E1',
  creamBtnLine: '#D8C19F',
  leafIcon: '#F5E68C',

  // Nút bấm (dưới màn)
  primary: '#E9A246',
  primaryDark: '#B45614',
};

/** Bóng đổ mềm của thẻ trắng (đo: tối ~10% ngay dưới thẻ, lan ~10dp). */
export const m3Shadow = '0 4px 12px -3px rgba(138,90,48,0.18)';
export const bannerShadow = '0 6px 16px rgba(217,138,90,0.18)';
export const sowShadow = '0 6px 16px rgba(195,162,81,0.18)';
export const ctaShadow = '0 6px 14px rgba(233,162,70,0.20)';

/** Kẹp giá trị vào [a, b]. */
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

/** Vùng bấm (InkWell của Flutter): rung nhẹ khi chạm, nhún khi giữ. */
export function Tap({ onTap, children, style, className = '', haptic = false, ...rest }) {
  const on = typeof onTap === 'function';
  const fire = () => {
    if (!on) return;
    if (haptic) Haptic.light();
    onTap();
  };
  return (
    <div
      role={on ? 'button' : undefined}
      tabIndex={on ? 0 : undefined}
      className={on ? `n2-press ${className}` : className}
      onClick={on ? fire : undefined}
      onKeyDown={
        on
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                fire();
              }
            }
          : undefined
      }
      style={{ cursor: on ? 'pointer' : 'default', ...style }}
      {...rest}
    >
      {children}
    </div>
  );
}

/** Thẻ trắng bo góc + bóng mềm (M3Card). `radius` theo px mockup (mặc định 20), `padding`/`borderWidth` theo dp. */
export function M3Card({ onTap, color, borderColor, borderWidth, radius = 20, padding, shadow = true, style, children }) {
  const { m3, dx } = useM3();
  return (
    <Tap
      onTap={onTap}
      haptic
      style={{
        padding,
        backgroundColor: color || M3C.card,
        borderRadius: m3(radius),
        border: borderColor ? `${dx(borderWidth ?? 1.5)}px solid ${borderColor}` : undefined,
        boxShadow: shadow ? m3Shadow : undefined,
        boxSizing: 'border-box',
        ...style,
      }}
    >
      {children}
    </Tap>
  );
}

/** Ô icon vuông bo góc nền màu + ẢNH minh họa `gen/g_m3_<illus>` (khối tiện ích). `sizePx` theo px mockup. */
export function M3IconBox({ illus, bg, sizePx = 54, style }) {
  const { m3 } = useM3();
  const s = m3(sizePx);
  return (
    <div style={{ width: s, height: s, backgroundColor: bg, borderRadius: m3(15), display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, boxSizing: 'border-box', ...style }}>
      {illus ? <Illus name={`gen/g_m3_${illus}`} w={sizePx * 0.86 * kM3} h={sizePx * 0.86 * kM3} /> : null}
    </div>
  );
}

/** Tiêu đề khối: sen vàng nhỏ + chữ đậm ("Tiến độ hôm nay"). Chiều cao khối 32px mockup. */
export function M3SectionTitle({ title, size = 16.5, trailing, style }) {
  const { m3, dx, t } = useM3();
  const h = 32 * kM3;
  return (
    <div style={{ position: 'relative', width: '100%', height: dx(h), ...style }}>
      <Illus name="m3_logo_lotus" w={h} h={h} style={{ position: 'absolute', left: 0, top: 0 }} />
      <div style={{ position: 'absolute', left: m3(68 - 23.75), top: m3(6.5) - dx(0.26 * size), ...t(size, { color: M3C.ink, weight: 700, height: 1.265, letterSpacing: -0.2, maxLines: 1, overflow: 'ellipsis' }) }}>{title}</div>
      {trailing && <div style={{ position: 'absolute', right: 0, top: 0 }}>{trailing}</div>}
    </div>
  );
}

/** Chip pill viền (dùng cho "+1 lá", "+5 lá", badge ví lá). Kích thước theo dp. */
export function M3Pill({ label, onTap, bg = 'transparent', line = M3C.goldLine, color = M3C.inkGold, weight = 600, size = 14.5, paddingH = 14, paddingV = 7, enabled = true, iconWidget, style }) {
  const { dx, t } = useM3();
  return (
    <Tap
      onTap={onTap}
      style={{
        opacity: enabled ? 1 : 0.45,
        padding: `${dx(paddingV)}px ${dx(paddingH)}px`,
        backgroundColor: bg,
        borderRadius: 999,
        border: `${dx(1.5)}px solid ${line}`,
        display: 'inline-flex',
        flexDirection: 'row',
        alignItems: 'center',
        alignSelf: 'flex-start',
        boxSizing: 'border-box',
        ...style,
      }}
    >
      {iconWidget ? (
        <>
          {iconWidget}
          <div style={{ width: dx(4) }} />
        </>
      ) : null}
      <span style={t(size, { color, weight, height: 1.2, whiteSpace: 'nowrap' })}>{label}</span>
    </Tap>
  );
}

/** Đường path icon Material chưa có trong icons.jsx (dùng trong màn Dát vàng: nút Chia sẻ). */
export const M3_ICON = {
  share_outlined: 'M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92s2.92-1.31 2.92-2.92-1.31-2.92-2.92-2.92zM18 4c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zM6 13c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm12 7.02c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1z',
};

/** Thông báo nổi kiểu mẫu 3 (m3Toast): nền primaryDark, chữ trắng 13.5 đậm, bo 14 – không che nút phía dưới. */
export const toast = (n2, msg) => snack(msg, { bg: M3C.primaryDark, radius: n2.dx(14), fontSize: n2.dx(13.5), weight: 600 });

/** Hộp thoại xác nhận (Đặt lại …) phong cách mẫu 3. Trả về true nếu bấm đồng ý. */
export async function m3Confirm(n2, { title, body, cancel = 'Hủy', ok = 'Đặt lại' }) {
  const s = n2.s;
  const i = await dialog({
    background: M3C.card,
    style: { borderRadius: n2.dx(18) },
    title: <div style={{ fontSize: 17 * s, fontWeight: 700, color: M3C.ink, lineHeight: 1.265 }}>{title}</div>,
    body: <div style={{ fontSize: 13.5 * s, color: M3C.inkSub, lineHeight: 1.55, whiteSpace: 'pre-line' }}>{body}</div>,
    actions: [
      { label: cancel, textStyle: { fontSize: 14 * s, fontWeight: 600, color: M3C.inkSub } },
      { label: ok, textStyle: { fontSize: 14 * s, fontWeight: 700, color: M3C.primaryDark } },
    ],
    actionsStyle: { marginTop: 24, marginBottom: -10 },
  });
  return i === 1;
}

/** Lấp lánh 4 cánh (✦) như _StarPainter: 4 cánh cong với điểm điều khiển cách tâm 12% bán kính. `sizePx` theo px mockup. */
export function M3Star({ sizePx = 10, color = 'rgba(255,255,255,0.8)', style }) {
  const { m3 } = useM3();
  const s = m3(sizePx);
  return (
    <svg viewBox="0 0 24 24" width={s} height={s} style={{ flexShrink: 0, pointerEvents: 'none', ...style }} aria-hidden="true">
      <path d="M12 0 Q13.44 10.56 24 12 Q13.44 13.44 12 24 Q10.56 13.44 0 12 Q10.56 10.56 12 0 Z" fill={color} />
    </svg>
  );
}

/** Mảng lấp lánh quanh tượng dát vàng (toạ độ px mockup trong vùng 514×326, gốc y = 178px mockup). */
export function M3Sparkles({ width, height }) {
  const pts = [
    [161, 285, 9],
    [325, 275, 4],
    [130, 345, 3.5],
    [386, 405, 8],
    [160, 440, 4],
    [280, 160, 3],
    [240, 205, 2.5],
    [395, 245, 3],
    [430, 345, 3.5],
    [100, 300, 3],
  ];
  const star = (x, y, r) => {
    const k = 0.15; // độ lõm của 4 cánh (như _SparklePainter)
    return `M${x} ${y - r} Q${x + r * k} ${y - r * k} ${x + r} ${y} Q${x + r * k} ${y + r * k} ${x} ${y + r} Q${x - r * k} ${y + r * k} ${x - r} ${y} Q${x - r * k} ${y - r * k} ${x} ${y - r} Z`;
  };
  return (
    <svg viewBox={`0 0 514 326`} width={width} height={height} preserveAspectRatio="none" style={{ position: 'absolute', left: 0, top: 0, pointerEvents: 'none' }} aria-hidden="true">
      {pts.map(([x, y, r], i) => (
        <path key={i} d={star(x, y - 178, r)} fill="rgba(255,255,255,0.8)" />
      ))}
    </svg>
  );
}

/** Hạt ngẫu nhiên có chủ đích (để hiệu ứng lá bay ổn định). */
export function m3Rng(seed = 20261222) {
  let a = seed | 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Vị trí lá nằm (tỉ lệ khung ảnh) — cố định, trông tự nhiên (như BanyanPhoto của Flutter). */
const BANYAN_SPOTS = [
  [0.16, 0.74, -0.5, 1.0],
  [0.38, 0.86, 0.6, 0.85],
  [0.62, 0.7, -0.2, 1.1],
  [0.82, 0.88, 0.4, 0.9],
  [0.5, 0.6, -0.8, 0.75],
  [0.28, 0.55, 0.9, 0.8],
];

/**
 * Cây Đa — ảnh THẬT + N lá vàng đang nằm dưới gốc, đúng như BanyanPhoto của Flutter (lib/widgets/banyan_card.dart):
 * ảnh cao đúng bằng khung (fitHeight), căn giữa ngang, không cắt mất phần đầu ảnh. `width`/`height` theo dp thiết kế.
 */
export function M3BanyanPhoto({ width, height, leaves, leafScale = 1, style }) {
  const { s } = useM3();
  const pal = usePalette();
  return (
    <div style={{ position: 'relative', width: width * s, height: height * s, ...style }}>
      <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(135deg, ${pal.halo} 0%, ${pal.primaryTint} 100%)` }} />
      <img src={illusUrl('banyan_real')} alt="" draggable={false} style={{ position: 'absolute', bottom: 0, left: '50%', transform: 'translateX(-50%)', height: height * s, width: 'auto', display: 'block' }} />
      {Array.from({ length: Math.min(leaves, BANYAN_SPOTS.length) }, (_, i) => {
        const [fx, fy, rot, k] = BANYAN_SPOTS[i];
        return (
          <div key={i} style={{ position: 'absolute', left: width * fx * s - 9 * s, top: height * fy * s - 6 * s, transform: `rotate(${rot}rad)` }}>
            <Illus name="m1_leaf" w={20 * leafScale * k} h={24 * leafScale * k} />
          </div>
        );
      })}
    </div>
  );
}
