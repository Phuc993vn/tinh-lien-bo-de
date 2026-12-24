// MẪU 1 · BẠCH LIÊN HIỆN ĐẠI (port của lib/m1/parts.dart): màu đo từ mockup (mau1/s1..s3.png),
// hằng số, widget dùng chung trong mẫu. Mọi kích thước ghi theo px mockup (màn 493 rộng) → n2.m1(px);
// chữ theo cỡ px mockup → m1t(n2, px, {...}).
import { useEffect, useState } from 'react';
import { useN2, K, Haptic, FONT_UI } from '../ds';
import { alpha } from '../palette';
import { Illus } from '../illus';
import { MIcon } from '../icons';

/** Hệ số px mockup → dp thiết kế (390). */
export const K1 = K[1];

export const M1 = {
  // Nền & bề mặt
  bg: '#FAF9F4',
  white: '#FFFFFF',
  hair: '#E8E5DC', // hairline header
  cardBorder: '#D4C9AD', // viền thẻ hero
  cardBorder2: '#D9D3C3', // viền thẻ nhạt
  cream: '#F9F2DC', // ô nghi thức
  creamBorder: '#D2C7A9',
  quoteBg: '#F8F0E3',
  searchBg: '#EFEBE0',
  chipBg: '#FAF0D8', // chip đang chọn
  chipBorderSel: '#D4C4AA',
  chipBorder: '#DCD8CC',
  mint: '#E7EFE4', // ô icon mint
  trackBar: '#EAE6DB',
  // Vàng
  gold: '#A08148', // chữ tên app
  ring: '#C9A662', // vòng %
  ringTrack: '#EFE8D9',
  ringText: '#826A3C',
  play: '#CAA861',
  quoteMark: '#CBA97A',
  btnGold: '#CDAB64',
  gildCardBorder: '#E9D8AC',
  gildBarA: '#C9A460',
  gildBarB: '#F5D98A',
  gildBarC: '#FFF09E',
  gildBarTrack: '#EADFCD',
  // Xanh
  green: '#7F9D77', // badge Khuyến ngệ
  // Chữ
  text: '#000000',
  textGrey: '#5D5A53',
  textGrey2: '#767366',
  iconGrey: '#7B786F',
  // Lề trang (px mockup)
  pagePad: 25,
};

/** BoxShadow(color: 0x100F172A, blur 12, y 2) và (0x1A0F172A, blur 18, y 5) — đơn vị dp. */
export const M1_SOFT_SHADOW = `0 2px 12px ${alpha('#0F172A', 0x10 / 255)}`;
export const M1_CARD_SHADOW = `0 5px 18px ${alpha('#0F172A', 0x1a / 255)}`;

/** Icon nhỏ của mỗi bài (theo `subject` trong SOUND_LIBRARY) — dùng ảnh icon trích từ mockup. */
export const M1_IT = { bell: 'm1_it_bell', lotus: 'm1_it_lotus', scroll: 'm1_it_scroll' };

/** [trái, trên, phải, dưới] theo px mockup → chuỗi padding/margin CSS (số đơn → đều 4 phía). */
export function m1Box(n2, v) {
  if (typeof v === 'number') return n2.m1(v);
  const [l, t, r, b] = v;
  return `${n2.m1(t)}px ${n2.m1(r)}px ${n2.m1(b)}px ${n2.m1(l)}px`;
}

/** Bằng chứng chung cho chữ của mẫu (overlay portal ra ngoài .n2 nên cần ghi rõ font). */
export const M1_FONT = `'${FONT_UI}', system-ui, sans-serif`;
/** Chiều cao dòng mặc định của bản Flutter: mọi Text không ghi height nằm trong Material của Scaffold nên
 *  thừa hưởng Material 3 bodyMedium (height 1.43, leading distribution even). Tailwind đặt 1.5 trên html
 *  → đặt 1.43 ở gốc mỗi trang để các dòng thừa hưởng; Text có height riêng vẫn ghi đè qua n2.tp. */
export const M1_LINE = 1.43;

/**
 * Chữ theo cỡ px mockup, đúng cả chiều cao dòng lẫn vị trí glyph của bản Flutter. Flutter đặt baseline
 * theo font metric của Windows (đo từ golden: thấp hơn Chrome 0.035em ở cùng line-height 1.43) → trong
 * Chrome dùng line-height 1.36 + padding-top 0.07em (tổng vẫn 1.43em, glyph xuống đúng chỗ).
 * Ghi `height` riêng (Dart có height) → dùng nguyên height như CSS line-height (Flutter phân phối leading even).
 */
export function m1t(n2, px, { height, ...o } = {}) {
  return height != null ? n2.tp(1, px, { height, ...o }) : n2.tp(1, px, { lineHeight: 1.36, paddingTop: '0.07em', ...o });
}

/** Hàm ngẫu nhiên có hạt giống (thay math.Random(seed) của bản Dart – lá rơi ổn định). */
export function mulberry32(a) {
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Kích thước (px màn hình) của phần tử `ref` – dùng cho gradient/hình vẽ phụ thuộc chiều cao. */
export function useSize(ref) {
  const [size, setSize] = useState({ width: 390, height: 844 });
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const upd = () => setSize({ width: el.clientWidth || 390, height: el.clientHeight || 844 });
    upd();
    const ro = typeof ResizeObserver === 'function' ? new ResizeObserver(upd) : null;
    ro?.observe(el);
    window.addEventListener('resize', upd);
    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', upd);
    };
  }, [ref]);
  return size;
}

/** H1 — "Trang chủ" / "Tu tập" (px mockup: 30, đậm 800). */
export function M1H1({ text, size = 30, color, style }) {
  const n2 = useN2();
  return <div style={m1t(n2, size, { weight: 800, color: color ?? M1.text, ...style })}>{text}</div>;
}

/** H2 — tiêu đề khối ("Nghi thức mỗi ngày"). */
export function M1H2({ text, color, style }) {
  const n2 = useN2();
  return <div style={m1t(n2, 21.5, { weight: 700, color, ...style })}>{text}</div>;
}

/**
 * Thẻ trắng bo góc, viền mảnh, bóng mềm. `radius`, `border`, `padding`, `margin` theo px mockup
 * (`padding`/`margin` = số hoặc [trái, trên, phải, dưới]).
 */
export function M1Card({ children, color = M1.white, borderColor = M1.cardBorder2, radius = 14, border = 1, shadow = M1_SOFT_SHADOW, onTap, padding = 0, margin = 0, style, className = '' }) {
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
      className={onTap ? `${className} n2-press` : className}
      style={{
        margin: m1Box(n2, margin),
        padding: m1Box(n2, padding),
        backgroundColor: color,
        borderRadius: n2.m1(radius),
        border: `${n2.m1(border)}px solid ${borderColor}`,
        boxShadow: shadow,
        boxSizing: 'border-box',
        cursor: onTap ? 'pointer' : undefined,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

/** Nút play tròn vàng (mũi tên trắng); vùng chạm ≥ 44dp. `alignRight`: nút bám mép phải hộp chạm. */
export function M1PlayButton({ onTap, size = 40, playing = false, alignRight = false, style }) {
  const n2 = useN2();
  const d = n2.m1(size);
  const hit = Math.max(44 * n2.s, d);
  return (
    <div style={{ width: hit, height: hit, display: 'flex', alignItems: 'center', justifyContent: alignRight ? 'flex-end' : 'center', flexShrink: 0, ...style }}>
      <button
        type="button"
        aria-label={playing ? 'Tạm dừng' : 'Phát'}
        onClick={() => {
          Haptic.light();
          onTap?.();
        }}
        style={{
          width: d,
          height: d,
          borderRadius: '50%',
          backgroundColor: M1.play,
          boxShadow: `0 ${n2.m1(2)}px ${n2.m1(8)}px ${alpha('#8A6E3E', 0.2)}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 0,
          flexShrink: 0,
        }}
      >
        <MIcon name={playing ? 'pause' : 'play_arrow'} size={d * 0.62} color={M1.white} />
      </button>
    </div>
  );
}

/** Vòng % vàng (bắt đầu 12h, theo chiều kim đồng hồ, đầu tròn) + chữ giữa.
 *  CircularProgressIndicator của Flutter vẽ cung tại bán kính = nửa hộp (strokeAlign centre) → nét đè ra
 *  nửa stroke mỗi phía; hộp = đường kính ngoài − stroke (như bản Dart). */
export function M1Ring({ value, target, size = 78, stroke = 7.5, label, labelSize = 17, labelColor = M1.ringText, style }) {
  const n2 = useN2();
  const v = target <= 0 ? 0 : Math.max(0, Math.min(1, value / target));
  const d = n2.m1(size - stroke);
  const sw = n2.m1(stroke);
  const r = d / 2;
  const c = 2 * Math.PI * r;
  return (
    <div style={{ width: d, height: d, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, ...style }}>
      <svg width={d} height={d} viewBox={`0 0 ${d} ${d}`} style={{ position: 'absolute', inset: 0, transform: 'rotate(-90deg)', overflow: 'visible' }} aria-hidden="true">
        <circle cx={d / 2} cy={d / 2} r={r} fill="none" stroke={M1.ringTrack} strokeWidth={sw} />
        {v > 0 && <circle cx={d / 2} cy={d / 2} r={r} fill="none" stroke={M1.ring} strokeWidth={sw} strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - v)} />}
      </svg>
      <span style={m1t(n2, labelSize, { weight: 600, color: labelColor, maxLines: 1 })}>{label}</span>
    </div>
  );
}

/** Ô icon mint bo góc (icon minh họa m1_it_* hoặc ảnh gen/ nằm vừa ô 40px). */
export function M1IconBox({ illus, size = 54, color = M1.mint, style }) {
  const n2 = useN2();
  const d = n2.m1(size);
  return (
    <div style={{ width: d, height: d, backgroundColor: color, borderRadius: n2.m1(10), display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, ...style }}>
      {illus.startsWith('gen/') ? <Illus name={illus} w={40 * K1} h={40 * K1} /> : <Illus name={illus} />}
    </div>
  );
}

/** Ô icon của khối "Công cụ tu tập": tràng hạt dùng ảnh m1_mala thu nhỏ, còn lại = M1IconBox. */
export function M1ToolIconBox({ illus }) {
  const n2 = useN2();
  if (illus !== 'm1_mala') return <M1IconBox illus={illus} />;
  const d = n2.m1(54);
  return (
    <div style={{ width: d, height: d, backgroundColor: M1.mint, borderRadius: n2.m1(10), display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
      <Illus name="m1_mala" w={44 * K1} h={31 * K1} />
    </div>
  );
}

/** Chip pill lọc (cao 40px mockup; trong hàng cuộn ngang bị kéo giãn theo chiều cao hàng). */
export function M1Chip({ label, selected, onTap, style }) {
  const n2 = useN2();
  return (
    <button
      type="button"
      onClick={() => {
        Haptic.selection();
        onTap?.();
      }}
      style={{
        height: n2.m1(40),
        padding: `0 ${n2.m1(15)}px`,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        backgroundColor: selected ? M1.chipBg : M1.white,
        borderRadius: 999,
        border: `${n2.m1(selected ? 1.5 : 1)}px solid ${selected ? M1.chipBorderSel : M1.chipBorder}`,
        boxSizing: 'border-box',
        ...style,
      }}
    >
      <span style={m1t(n2, 17.5, { weight: 500, color: selected ? '#1F190D' : '#141310', maxLines: 1 })}>{label}</span>
    </button>
  );
}

/** Thanh tiến độ mảnh nền kem (thẻ Khuyến ngệ). */
export function M1ThinBar({ value, height = 6, color = M1.play, track = M1.trackBar, style }) {
  const n2 = useN2();
  const v = Math.max(0, Math.min(1, value));
  return (
    <div style={{ height: n2.m1(height), borderRadius: 999, backgroundColor: track, overflow: 'hidden', ...style }}>
      {v > 0 && <div style={{ width: `${v * 100}%`, height: '100%', backgroundColor: color }} />}
    </div>
  );
}
