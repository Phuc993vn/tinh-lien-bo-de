// Cảnh chánh điện cho màn "Dát Vàng Tượng Phật": ảnh tôn tượng (Gemini dựng lại từ ảnh mẫu)
// + lớp lá vàng dát lên vùng da của tượng + tia lấp lánh + hào quang.
// Dát trọn vẹn 108 lá thì chuyển sang ảnh tôn tượng đã phủ vàng trọn bộ.
import { useId } from 'react';
import { SCENE_H, SCENE_W } from '../lib/gildSpots';

const BASE = `${import.meta.env.BASE_URL}scenes/`;
const SRC = `${BASE}tuong-phat.jpg`;
const GOLD = `${BASE}tuong-phat-vang.jpg`;
const MASK = `${BASE}tuong-phat-mat-na.png`;
/** Vòng sáng vàng ấm toả ra sau lưng tượng. */
/**
 * Mép lá vàng giật rag (khung 24×24, tâm ở 12;12). Dùng path có sẵn thay cho bộ lọc nhiễu
 * để 108 lá vẫn vẽ nhẹ trên điện thoại.
 */
const LEAF_SHAPES = [
  'M2.6 2.4L10.9 1.5L21.4 2.6L22.5 10.2L21.9 21.3L12.4 22.6L2.3 21.6L1.4 12.6Z',
  'M1.8 3.1L12.2 1.6L22.3 2.2L22.6 13.1L21.2 22.4L10.4 21.9L2.5 22.5L1.3 11.4Z',
  'M3.2 1.4L13.1 2.3L22.6 1.9L21.7 11.8L22.4 21.2L12.8 22.5L3.4 21.7L1.5 13.9Z',
  'M1.5 2.2L9.6 2.9L21.8 1.5L22.5 12.4L20.9 22.6L11.7 21.8L2.9 22.4L2.1 10.9Z',
];
const GLOW = 'radial-gradient(circle, rgba(255,232,150,0.9) 0%, rgba(255,220,120,0.45) 35%, rgba(255,220,120,0) 68%)';

/**
 * @param applied  các lá đã dát {id,x,y,size,rot}
 * @param fresh    lá vừa dát (chạy hoạt ảnh hạ xuống)
 * @param sparks   tia lấp lánh {id,x,y,r}
 * @param glow     số lần dát (đổi số thì hào quang sáng lên một nhịp)
 * @param complete đã dát trọn vẹn
 * @param onPoint  (x, y, phase) theo tọa độ khung cảnh 390×407
 */
export default function StatueScene({ applied = [], fresh = [], sparks = [], glow = 0, complete = false, onPoint, interactive = true }) {
  const uid = useId().replace(/:/g, '');
  const toScene = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    return { x: ((e.clientX - rect.left) / rect.width) * SCENE_W, y: ((e.clientY - rect.top) / rect.height) * SCENE_H };
  };
  return (
    <div
      className={`relative h-full w-full touch-none select-none ${interactive ? 'cursor-pointer' : ''}`}
      role="img"
      aria-label="Tôn tượng Đức Phật ngồi thiền trên đài sen trong chánh điện"
      onPointerDown={(e) => {
        if (!interactive) return;
        e.currentTarget.setPointerCapture?.(e.pointerId);
        const p = toScene(e);
        onPoint?.(p.x, p.y, 'down');
      }}
      onPointerMove={(e) => {
        if (!interactive || e.buttons === 0) return;
        const p = toScene(e);
        onPoint?.(p.x, p.y, 'move');
      }}
    >
      <img src={complete ? GOLD : SRC} alt="" draggable={false} className="absolute inset-0 h-full w-full object-cover" />

      {/* hào quang sau lưng tượng: sáng bùng mỗi lần dát lá, rực rỡ khi dát trọn vẹn */}
      <div key={`glow-${glow}`} className="pointer-events-none absolute" style={{ left: 36, top: -30, width: 322, height: 322, opacity: complete ? 0.8 : 0 }}>
        <div className={`h-full w-full rounded-full ${glow ? 'halo-pulse' : ''}`} style={{ background: GLOW }} />
      </div>

      <svg viewBox={`0 0 ${SCENE_W} ${SCENE_H}`} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id={`${uid}-leaf-gold`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#FFF6C8" />
            <stop offset="0.45" stopColor="#F6CF5A" />
            <stop offset="1" stopColor="#D99A22" />
          </linearGradient>
          <filter id={`${uid}-leaf-rough`} x="-25%" y="-25%" width="150%" height="150%">
            <feTurbulence type="fractalNoise" baseFrequency="0.18" numOctaves="2" seed="7" result="n" />
            <feDisplacementMap in="SourceGraphic" in2="n" scale={3.5} xChannelSelector="R" yChannelSelector="G" />
          </filter>
          {/* mặt nạ vùng da: lá vàng chỉ dính vào da, không tràn ra áo và nền */}
          <mask id={`${uid}-skin`} maskUnits="userSpaceOnUse" x="0" y="0" width={SCENE_W} height={SCENE_H}>
            <image href={MASK} x="0" y="0" width={SCENE_W} height={SCENE_H} preserveAspectRatio="none" />
          </mask>
        </defs>

        {/* các lá vàng đã dán: lá dát sau nằm dưới lá dát trước nên mỗi lá chỉ lộ phần da mới */}
        {!complete && (
          <g mask={`url(#${uid}-skin)`}>
            {[...applied].reverse().map((s) => (
              <path
                key={s.id}
                d={LEAF_SHAPES[s.id % LEAF_SHAPES.length]}
                transform={`translate(${s.x} ${s.y}) rotate(${s.rot}) scale(${(s.size / 24).toFixed(4)}) translate(-12 -12)`}
                fill={`url(#${uid}-leaf-gold)`}
                stroke="#B07C12"
                strokeOpacity="0.45"
                strokeWidth={1}
                opacity="0.94"
              />
            ))}
          </g>
        )}

        {/* lá vừa dát: hạ xuống rồi lặn vào lớp vàng */}
        {fresh.map((f) => (
          <g key={f.id} className="leaf-land" style={{ transformOrigin: `${f.x}px ${f.y}px` }}>
            <path d={LEAF_SHAPES[f.id % LEAF_SHAPES.length]} transform={`translate(${f.x} ${f.y}) rotate(${f.rot}) scale(${(f.size / 24).toFixed(4)}) translate(-12 -12)`} fill="#FFF0A8" stroke="#A8781E" strokeWidth={1.2} filter={`url(#${uid}-leaf-rough)`} />
          </g>
        ))}

        {/* tia lấp lánh */}
        {sparks.map((s) => (
          <path
            key={s.id}
            className="anim-sparkle"
            style={{ transformOrigin: `${s.x}px ${s.y}px` }}
            d={`M${s.x} ${s.y - s.r}L${s.x + s.r * 0.28} ${s.y - s.r * 0.28}L${s.x + s.r} ${s.y}L${s.x + s.r * 0.28} ${s.y + s.r * 0.28}L${s.x} ${s.y + s.r}L${s.x - s.r * 0.28} ${s.y + s.r * 0.28}L${s.x - s.r} ${s.y}L${s.x - s.r * 0.28} ${s.y - s.r * 0.28}Z`}
            fill="#FFF6CF"
            stroke="#E2B24A"
            strokeWidth="0.6"
          />
        ))}
      </svg>
    </div>
  );
}
