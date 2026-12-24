// Cây Đa — ảnh THẬT + N lá vàng đang nằm dưới tán lá (= số lá đã rơi hôm nay, quét rồi = 0)
// và nút "Quét lá" (port của lib/widgets/banyan_card.dart). Dùng chung cho cả 3 mẫu.
import { useN2 } from './ds';
import { usePalette } from './palette';
import { Illus, illusUrl } from './illus';
import { Haptic } from './ds';

/** Vị trí lá nằm (tỉ lệ khung ảnh: x, y, góc quay rad, hệ số cỡ) — cố định, trông tự nhiên. */
const SPOTS = [
  [0.16, 0.74, -0.5, 1.0],
  [0.38, 0.86, 0.6, 0.85],
  [0.62, 0.7, -0.2, 1.1],
  [0.82, 0.88, 0.4, 0.9],
  [0.5, 0.6, -0.8, 0.75],
  [0.28, 0.55, 0.9, 0.8],
];

/** `width`/`height` = kích thước hiển thị (dp thiết kế 390); `leaves` = số lá đang nằm (0 → không vẽ). */
export function BanyanPhoto({ width, height, leaves, leafScale = 1, style }) {
  const n2 = useN2();
  const s = n2.s;
  const pal = usePalette();
  return (
    <div style={{ position: 'relative', width: width * s, height: height * s, ...style }}>
      <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(135deg, ${pal.halo} 0%, ${pal.primaryTint} 100%)` }} />
      <img src={illusUrl('banyan_real')} alt="" draggable={false} style={{ position: 'absolute', left: 0, right: 0, bottom: 0, width: '100%', height: height * s, objectFit: 'contain', objectPosition: 'center center', display: 'block' }} />
      {Array.from({ length: Math.min(leaves, SPOTS.length) }, (_, i) => {
        const [fx, fy, rot, k] = SPOTS[i];
        return (
          <div key={i} style={{ position: 'absolute', left: width * fx * s - 9 * s, top: height * fy * s - 6 * s, transform: `rotate(${rot}rad)` }}>
            <Illus name="m1_leaf" w={(20 * leafScale * k)} h={(24 * leafScale * k)} />
          </div>
        );
      })}
    </div>
  );
}

/** Nút "Quét lá" vàng (đúng kiểu ảnh gốc: nút tròn vàng, chữ đậm). */
export function SweepButton({ onTap, label = 'Quét lá', height = 40, style }) {
  const n2 = useN2();
  const s = n2.s;
  return (
    <button
      type="button"
      onClick={() => {
        Haptic.light();
        onTap();
      }}
      className="n2-press"
      style={{
        height: height * s,
        minHeight: height * s,
        padding: `0 ${16 * s}px`,
        display: 'inline-flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        alignSelf: 'center',
        background: 'linear-gradient(180deg, #F2BE63 0%, #E5A93B 100%)',
        borderRadius: 999,
        boxShadow: '0 3px 10px rgba(229,169,59,0.24)',
        color: '#FFFFFF',
        ...style,
      }}
    >
      <Illus name="m1_leaf" w={13} h={16} />
      <span style={{ marginLeft: 6 * s, fontSize: 13.5 * s, fontWeight: 700, lineHeight: 1.2, whiteSpace: 'nowrap' }}>{label}</span>
    </button>
  );
}
