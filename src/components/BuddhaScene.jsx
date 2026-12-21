// Cảnh chánh điện với tôn tượng Đức Phật – vector gốc, hệ tọa độ 360×414 (khung cảnh 390×449 như ảnh mẫu 2).
// Tượng gồm hai lớp: lớp vàng lá (dưới) và lớp đồng son (trên) được "khoét" dần theo từng lá vàng đã dát.
import { STATUE_SHAPES } from '../lib/gildSpots';
import { useId } from 'react';

const LOTUS = 'M180 252C206 254 228 261 242 273C240 281 232 287 216 290H144C128 287 120 281 118 273C132 261 154 254 180 252Z';
const LEGS = '118,236 126,222 150,210 180,207 210,210 234,222 242,236 238,246 216,253 180,255 144,253 122,246';
const TORSO = '146,128 214,128 218,150 208,188 203,210 157,210 152,188 142,150';
const ARM_L = '147,130 161,138 172,180 179,206 167,213 157,198 144,160';
const ARM_R = '213,130 199,138 188,180 181,206 193,213 203,198 216,160';
const ROBE = '214,126 219,140 212,176 204,208 158,208 172,186 198,152 209,130';

/** Tọa độ tượng bên trong cảnh 312×376: phóng 1.28 lần, đặt đế tượng tại y=352 */
const K = 1.28;
const CX = 156;
const BASE_Y = 352;
const FEET_Y = 302;
export const toStatue = (x, y) => ({ x: (x - CX) / K + 180, y: (y - BASE_Y) / K + FEET_Y });

const PALETTES = {
  gold: { body: 'g-body', robe: 'g-robe', petal: 'g-petal', base: 'g-base', line: '#9A6A12', soft: 'rgba(140,92,10,0.4)', face: '#7E5510' },
  bronze: { body: 'b-body', robe: 'b-robe', petal: 'b-petal', base: 'b-base', line: '#7A5A2A', soft: 'rgba(90,65,25,0.42)', face: '#6E4F1E' },
};

function Shape({ s, ...rest }) {
  if (s.t === 'e') return <ellipse cx={s.cx} cy={s.cy} rx={s.rx} ry={s.ry} {...rest} />;
  if (s.t === 'r') return <rect x={s.x} y={s.y} width={s.w} height={s.h} {...rest} />;
  return <polygon points={s.pts.map((p) => p.join(',')).join(' ')} {...rest} />;
}

/** Thân tượng với một bảng màu. */
function Figure({ p }) {
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      <rect x={130} y={286} width={100} height={16} rx={3} fill={p.base} stroke={p.line} strokeWidth="1" />
      <path d="M136 294h88" stroke={p.soft} fill="none" />
      <path d={LOTUS} fill={p.petal} stroke={p.line} strokeWidth="1.1" />
      <path d="M180 256c-9 8-11 22-8 33M180 256c9 8 11 22 8 33M154 259c-7 8-8 20-4 30M206 259c7 8 8 20 4 30M134 266c-3 7-2 14 3 21M226 266c3 7 2 14-3 21" stroke={p.soft} fill="none" strokeWidth="1" />
      <polygon points={LEGS} fill={p.robe} stroke={p.line} strokeWidth="1.1" />
      <path d="M126 238c14-10 34-16 54-16s40 6 54 16M132 246c14 5 30 8 48 8s34-3 48-8M126 232c10-12 24-20 38-23M234 232c-10-12-24-20-38-23" stroke={p.soft} fill="none" strokeWidth="1" />
      <ellipse cx={150} cy={228} rx={13} ry={5} fill={p.body} stroke={p.line} strokeWidth="0.9" />
      <polygon points={ARM_L} fill={p.body} stroke={p.line} strokeWidth="1" />
      <polygon points={ARM_R} fill={p.body} stroke={p.line} strokeWidth="1" />
      <polygon points={TORSO} fill={p.body} stroke={p.line} strokeWidth="1" />
      <ellipse cx={180} cy={138} rx={39} ry={15} fill={p.body} />
      <path d="M141 138a39 15 0 0 1 78 0" fill="none" stroke={p.line} strokeWidth="1" />
      <polygon points={ROBE} fill={p.robe} stroke={p.line} strokeWidth="1.1" />
      <path d="M211 138c-14 22-30 44-46 60M207 162c-8 14-16 26-25 38M166 136c-5 22-9 46-10 70" stroke={p.soft} fill="none" strokeWidth="1" />
      <ellipse cx={180} cy={212} rx={23} ry={8} fill={p.body} stroke={p.line} strokeWidth="1" />
      <path d="M163 213c6 3 28 3 34 0" stroke={p.soft} fill="none" />
      <rect x={171.5} y={111} width={17} height={20} rx={7} fill={p.body} stroke={p.line} strokeWidth="1" />
      <ellipse cx={153.5} cy={99} rx={4.5} ry={11.5} fill={p.body} stroke={p.line} strokeWidth="1" />
      <ellipse cx={206.5} cy={99} rx={4.5} ry={11.5} fill={p.body} stroke={p.line} strokeWidth="1" />
      <ellipse cx={180} cy={92} rx={26} ry={30} fill={p.body} stroke={p.line} strokeWidth="1.1" />
      {/* nét mặt thanh tịnh */}
      <g fill="none" stroke={p.face} strokeWidth="1.25">
        <path d="M167.5 91c3 3 7.5 3 10.5 0.2" />
        <path d="M192.5 91c-3 3-7.5 3-10.5 0.2" />
        <path d="M165.5 84.5c3.5-2.4 8.5-2.4 12-1" />
        <path d="M194.5 84.5c-3.5-2.4-8.5-2.4-12-1" />
        <path d="M180 91v8.5c-1.6 1.2-3 1.2-4 0.4" />
        <path d="M174.5 107c3 2.4 8 2.4 11 0" />
      </g>
      <circle cx={180} cy={80} r={1.7} fill={p.face} />
    </g>
  );
}

function Hair() {
  const curls = [];
  [
    [0.42, 15, 30],
    [0.8, 10, 22.5],
  ].forEach(([k, a0, step]) => {
    for (let a = a0; a <= 180 - a0; a += step) {
      const r = (a * Math.PI) / 180;
      curls.push([180 + 26 * k * Math.cos(r), 78 - 19 * k * Math.sin(r)]);
    }
  });
  const bun = [];
  for (let a = 20; a <= 160; a += 35) {
    const r = (a * Math.PI) / 180;
    bun.push([180 + 9 * Math.cos(r), 54 - 7.5 * Math.sin(r)]);
  }
  return (
    <g>
      <path d="M153.5 80a26.5 19.5 0 0 1 53 0v5c-8.5-4.5-18-6.8-26.5-6.8s-18 2.3-26.5 6.8z" fill="#27304A" stroke="#161C2E" strokeWidth="0.9" />
      <ellipse cx={180} cy={54} rx={14} ry={12} fill="#27304A" stroke="#161C2E" strokeWidth="0.9" />
      {curls.map(([x, y], i) => (
        <circle key={`c${i}`} cx={x} cy={y + 1} r={1.7} fill="#3B4670" />
      ))}
      {bun.map(([x, y], i) => (
        <circle key={`b${i}`} cx={x} cy={y + 1} r={1.6} fill="#3B4670" />
      ))}
      <circle cx={180} cy={40.5} r={3.2} fill="#F4D77E" stroke="#9A6A12" strokeWidth="0.7" />
    </g>
  );
}

const lin = (uid, id, stops) => (
  <linearGradient id={`${uid}-${id}`} x1="0" y1="0" x2="0" y2="1">
    {stops.map(([o, c]) => (
      <stop key={o} offset={o} stopColor={c} />
    ))}
  </linearGradient>
);

/**
 * @param applied  vị trí lá đã dát {x,y,size} (tọa độ tượng)
 * @param fresh    lá vừa dát
 * @param sparks   tia lấp lánh
 * @param onPoint  (x, y, phase) với x,y theo tọa độ tượng
 */
export default function BuddhaScene({ applied = [], fresh = [], sparks = [], glow = 0, complete = false, onPoint, interactive = true }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const ref = (n) => `url(#${uid}-${n})`;
  const pal = (name) => {
    const p = PALETTES[name];
    return { ...p, body: ref(p.body), robe: ref(p.robe), petal: ref(p.petal), base: ref(p.base) };
  };
  const rays = Array.from({ length: 28 }, (_, i) => (i * 360) / 28);
  const toStatueXY = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    return toStatue(((e.clientX - rect.left) / rect.width) * 312, ((e.clientY - rect.top) / rect.height) * 376);
  };

  return (
    <svg
      viewBox="0 0 312 376"
      preserveAspectRatio="xMidYMid slice"
      className="block h-full w-full touch-none select-none"
      style={{ cursor: interactive ? 'pointer' : 'default' }}
      onPointerDown={(e) => {
        if (!interactive) return;
        e.currentTarget.setPointerCapture?.(e.pointerId);
        const p = toStatueXY(e);
        onPoint?.(p.x, p.y, 'down');
      }}
      onPointerMove={(e) => {
        if (!interactive || e.buttons === 0) return;
        const p = toStatueXY(e);
        onPoint?.(p.x, p.y, 'move');
      }}
      role="img"
      aria-label="Tôn tượng Đức Phật ngồi thiền trên tòa sen trong chánh điện"
    >
      <defs>
        {lin(uid, 'hall-wall', [
          [0, '#5A2B20'],
          [0.6, '#432016'],
          [1, '#2E1511'],
        ])}
        {lin(uid, 'hall-pillar', [
          [0, '#9A3B2C'],
          [0.5, '#7A2A1F'],
          [1, '#551A12'],
        ])}
        {lin(uid, 'hall-altar', [
          [0, '#5A3322'],
          [1, '#33190F'],
        ])}
        {lin(uid, 'hall-floor', [
          [0, '#C9B897'],
          [1, '#A89672'],
        ])}
        <radialGradient id={`${uid}-halo`} cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#FFE9AE" stopOpacity="0.8" />
          <stop offset="0.55" stopColor="#F2C45A" stopOpacity="0.34" />
          <stop offset="1" stopColor="#F2C45A" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${uid}-lamp`} cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#FFE7A6" stopOpacity="0.9" />
          <stop offset="1" stopColor="#FFB347" stopOpacity="0" />
        </radialGradient>
        {lin(uid, 'g-body', [[0, '#FFE9A8'], [0.5, '#F3C74F'], [1, '#D6962A']])}
        {lin(uid, 'g-robe', [[0, '#FFDC92'], [0.5, '#EDB63E'], [1, '#C2851E']])}
        {lin(uid, 'g-petal', [[0, '#FFF2C4'], [0.5, '#EDC45C'], [1, '#C48A24']])}
        {lin(uid, 'g-base', [[0, '#DCAE42'], [1, '#A5751C']])}
        {lin(uid, 'b-body', [[0, '#D6B983'], [0.5, '#B89459'], [1, '#926F38']])}
        {lin(uid, 'b-robe', [[0, '#CBAC72'], [0.5, '#AE884A'], [1, '#8A6832']])}
        {lin(uid, 'b-petal', [[0, '#D8BC86'], [0.5, '#BB985C'], [1, '#94723A']])}
        {lin(uid, 'b-base', [[0, '#B99A61'], [1, '#896A36']])}
        <linearGradient id={`${uid}-leaf-sheen`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFF8DC" stopOpacity="0.8" />
          <stop offset="1" stopColor="#FFE9A8" stopOpacity="0.05" />
        </linearGradient>
        <filter id={`${uid}-soft-blur`} x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation="0.7" />
        </filter>
        <clipPath id={`${uid}-statue-clip`}>
          {STATUE_SHAPES.map((s, i) => (
            <Shape key={i} s={s} />
          ))}
        </clipPath>
        <mask id={`${uid}-gild-mask`} maskUnits="userSpaceOnUse" x="60" y="0" width="240" height="330">
          <rect x="60" y="0" width="240" height="330" fill="#fff" />
          <g filter={ref('soft-blur')}>
            {applied.map((s, i) => (
              <rect key={i} x={s.x - s.size / 2} y={s.y - s.size / 2} width={s.size} height={s.size} rx={2} fill="#000" />
            ))}
          </g>
        </mask>
      </defs>

      {/* Chánh điện */}
      <rect width="312" height="376" fill={ref('hall-wall')} />
      <g stroke="#2A130E" strokeWidth="1" opacity="0.5">
        {[86, 110, 202, 226].map((x) => (
          <path key={x} d={`M${x} 0v348`} />
        ))}
      </g>
      {/* xà ngang */}
      <rect x="0" y="0" width="312" height="50" fill="#2E1710" />
      <rect x="0" y="44" width="312" height="11" rx="2" fill="#5A2B1C" />
      <path d="M0 55h312" stroke="#C8A252" strokeWidth="1.2" strokeOpacity="0.7" />
      {Array.from({ length: 15 }, (_, i) => (
        <path key={i} d={`M${12 + i * 21} 9c4 5 4 11 0 16c-4 -5 -4 -11 0 -16zM${12 + i * 21} 27v10`} fill="none" stroke="#C8A252" strokeWidth="0.9" strokeOpacity="0.55" />
      ))}
      {/* quang minh */}
      <circle key={`halo-${glow}`} cx={CX} cy="104" r="150" fill={ref('halo')} className={glow ? 'halo-pulse' : undefined} style={{ transformOrigin: `${CX}px 104px` }} />
      <g stroke="#F6D786" strokeWidth="1" strokeOpacity="0.3" strokeLinecap="round" className="animate-spin-slower" style={{ transformOrigin: `${CX}px 104px` }}>
        {rays.map((a) => {
          const r = (a * Math.PI) / 180;
          const len = a % 3 ? 134 : 148;
          return <path key={a} d={`M${CX + 78 * Math.cos(r)} ${104 + 78 * Math.sin(r)}L${CX + len * Math.cos(r)} ${104 + len * Math.sin(r)}`} />;
        })}
      </g>
      {/* đèn lồng */}
      {[
        [64, 0],
        [248, 0],
      ].map(([x]) => (
        <g key={x}>
          <path d={`M${x} 55v16`} stroke="#1F0E0A" strokeWidth="1.2" />
          <ellipse cx={x} cy={87} rx={22} ry={26} fill={ref('lamp')} />
          <rect x={x - 8} y={70} width={16} height={22} rx={7} fill="#E8A33A" stroke="#8A4B12" strokeWidth="0.9" />
          <path d={`M${x - 8} 77h16M${x - 8} 85h16`} stroke="#B86A1A" strokeWidth="0.8" />
          <path d={`M${x - 3} 92l3 9l3 -9z`} fill="#C23B22" />
        </g>
      ))}
      {/* cột đình */}
      {[
        [0, 30],
        [282, 30],
      ].map(([x, w]) => (
        <g key={x}>
          <rect x={x} y={0} width={w} height={352} fill={ref('hall-pillar')} />
          <rect x={x} y={0} width={w} height={352} fill="none" stroke="#3D120C" strokeWidth="1.2" />
          <rect x={x} y={0} width={w} height={8} fill="#C8A252" opacity="0.85" />
          <rect x={x} y={294} width={w} height={9} fill="#C8A252" opacity="0.85" />
          {Array.from({ length: 5 }, (_, i) => (
            <path key={i} d={`M${x + 4} ${86 + i * 42}c6 5 6 12 0 17c-6 -5 -6 -12 0 -17`} fill="none" stroke="#C8A252" strokeWidth="0.8" strokeOpacity="0.35" />
          ))}
          <rect x={x - 4} y={340} width={w + 8} height={13} rx={2} fill="#3A1D16" stroke="#1F0E0A" strokeWidth="1" />
        </g>
      ))}
      {/* nền gạch & án gian */}
      <rect x="0" y="352" width="312" height="24" fill={ref('hall-floor')} />
      <g stroke="#7C6A4C" strokeWidth="0.7" strokeOpacity="0.7">
        {Array.from({ length: 11 }, (_, i) => (
          <path key={i} d={`M${i * 30} 352v24`} />
        ))}
        <path d="M0 364h312" />
      </g>
      <rect x="0" y="346" width="312" height="9" fill={ref('hall-altar')} />
      <path d="M0 346.5h312" stroke="#C8A252" strokeWidth="1.3" strokeOpacity="0.8" />
      <ellipse cx={CX} cy="348" rx={96} ry={6} fill="#F2C45A" opacity="0.2" />
      {[
        [90, 0],
        [222, 0],
      ].map(([x]) => (
        <g key={x}>
          <ellipse cx={x} cy={337} rx={16} ry={16} fill={ref('lamp')} />
          <rect x={x - 4} y={333} width={8} height={14} rx={2.5} fill="#D9482B" stroke="#7A1F10" strokeWidth="0.8" />
          <ellipse cx={x} cy={330} rx={2.6} ry={4.6} fill="#FFE08A" />
        </g>
      ))}

      {/* Tôn tượng */}
      <g transform={`translate(${CX} ${BASE_Y}) scale(${K}) translate(-180 -${FEET_Y})`}>
        <g clipPath={ref('statue-clip')}>
          <Figure p={pal('gold')} />
          <g style={{ opacity: complete ? 0 : 0.6, transition: 'opacity 1.2s ease' }}>
            {applied.map((s, i) => (
              <rect key={i} x={s.x - s.size / 2} y={s.y - s.size / 2} width={s.size} height={s.size} rx={2} fill={ref('leaf-sheen')} />
            ))}
          </g>
        </g>
        <g clipPath={ref('statue-clip')} mask={ref('gild-mask')} style={{ opacity: complete ? 0 : 1, transition: 'opacity 1.2s ease' }}>
          <Figure p={pal('bronze')} />
        </g>
        <Hair />
        {fresh.map((f) => (
          <g key={f.id} className="leaf-land" style={{ transformOrigin: `${f.x}px ${f.y}px` }}>
            <rect x={f.x - f.size / 2} y={f.y - f.size / 2} width={f.size} height={f.size} rx={2} fill="#F7DF8F" stroke="#A8781E" strokeWidth="0.7" />
          </g>
        ))}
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
      </g>
    </svg>
  );
}
