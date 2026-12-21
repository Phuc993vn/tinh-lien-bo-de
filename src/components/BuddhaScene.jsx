// Cảnh chánh điện với tôn tượng Đức Phật – vector gốc. Tượng gồm hai lớp: lớp vàng (dưới) và lớp gỗ son (trên,
// bị " khoét " dần theo từng lá vàng đã dát).
import { STATUE_SHAPES } from '../lib/gildSpots';

const LOTUS = 'M180 252C206 254 228 261 242 273C240 281 232 287 216 290H144C128 287 120 281 118 273C132 261 154 254 180 252Z';
const LEGS = '118,236 126,222 150,210 180,207 210,210 234,222 242,236 238,246 216,253 180,255 144,253 122,246';
const TORSO = '146,128 214,128 218,150 208,188 203,210 157,210 152,188 142,150';
const ARM_L = '147,130 161,138 172,180 179,206 167,213 157,198 144,160';
const ARM_R = '213,130 199,138 188,180 181,206 193,213 203,198 216,160';
const ROBE = '214,126 219,140 212,176 204,208 158,208 172,186 198,152 209,130';

const PALETTES = {
  gold: { body: 'url(#g-body)', robe: 'url(#g-robe)', petal: 'url(#g-petal)', base: 'url(#g-base)', line: '#9A6A12', soft: 'rgba(140,92,10,0.4)', face: '#7E5510' },
  clay: { body: 'url(#c-body)', robe: 'url(#c-robe)', petal: 'url(#c-petal)', base: 'url(#c-base)', line: '#6F5B43', soft: 'rgba(90,72,50,0.4)', face: '#5C4A37' },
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
      {/* tòa sen */}
      <path d={LOTUS} fill={p.petal} stroke={p.line} strokeWidth="1.1" />
      <path d="M180 256c-9 8-11 22-8 33M180 256c9 8 11 22 8 33M154 259c-7 8-8 20-4 30M206 259c7 8 8 20 4 30M134 266c-3 7-2 14 3 21M226 266c3 7 2 14-3 21" stroke={p.soft} fill="none" strokeWidth="1" />
      {/* chân xếp bằng */}
      <polygon points={LEGS} fill={p.robe} stroke={p.line} strokeWidth="1.1" />
      <path d="M126 238c14-10 34-16 54-16s40 6 54 16M132 246c14 5 30 8 48 8s34-3 48-8M126 232c10-12 24-20 38-23M234 232c-10-12-24-20-38-23" stroke={p.soft} fill="none" strokeWidth="1" />
      <ellipse cx={150} cy={228} rx={13} ry={5} fill={p.body} stroke={p.line} strokeWidth="0.9" />
      {/* hai tay */}
      <polygon points={ARM_L} fill={p.body} stroke={p.line} strokeWidth="1" />
      <polygon points={ARM_R} fill={p.body} stroke={p.line} strokeWidth="1" />
      {/* thân, vai tròn */}
      <polygon points={TORSO} fill={p.body} stroke={p.line} strokeWidth="1" />
      <ellipse cx={180} cy={138} rx={39} ry={15} fill={p.body} />
      <path d="M141 138a39 15 0 0 1 78 0" fill="none" stroke={p.line} strokeWidth="1" />
      {/* áo cà sa */}
      <polygon points={ROBE} fill={p.robe} stroke={p.line} strokeWidth="1.1" />
      <path d="M211 138c-14 22-30 44-46 60M207 162c-8 14-16 26-25 38M166 136c-5 22-9 46-10 70" stroke={p.soft} fill="none" strokeWidth="1" />
      {/* hai tay kiết gia đặt trên lòng */}
      <ellipse cx={180} cy={212} rx={23} ry={8} fill={p.body} stroke={p.line} strokeWidth="1" />
      <path d="M163 213c6 3 28 3 34 0" stroke={p.soft} fill="none" />
      {/* cổ & mặt */}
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

const lin = (id, stops) => (
  <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
    {stops.map(([o, c]) => (
      <stop key={o} offset={o} stopColor={c} />
    ))}
  </linearGradient>
);

/**
 * @param {Array} applied  danh sách vị trí lá đã dát {x,y,size}
 * @param {Array} fresh   lá vừa dát (để chạy hiệu ứng)
 * @param {Array} sparks  các tia lấp lánh {id,x,y}
 */
export default function BuddhaScene({ applied = [], fresh = [], sparks = [], complete = false, onPoint, interactive = true }) {
  const rays = Array.from({ length: 28 }, (_, i) => (i * 360) / 28);
  const toScene = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    return { x: ((e.clientX - rect.left) / rect.width) * 360, y: ((e.clientY - rect.top) / rect.height) * 330 };
  };

  return (
    <svg
      viewBox="0 0 360 330"
      className="block h-full w-full touch-none select-none"
      style={{ cursor: interactive ? 'pointer' : 'default' }}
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
      role="img"
      aria-label="Tôn tượng Đức Phật ngồi thiền trên tòa sen trong chánh điện"
    >
      <defs>
        {lin('hall-wall', [
          [0, '#5A2B20'],
          [0.6, '#432016'],
          [1, '#2E1511'],
        ])}
        {lin('hall-pillar', [[0, '#9A3B2C'], [0.5, '#7A2A1F'], [1, '#551A12']])}
        {lin('hall-altar', [[0, '#5A3322'], [1, '#33190F']])}
        <radialGradient id="halo" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#FFE9AE" stopOpacity="0.75" />
          <stop offset="0.55" stopColor="#F2C45A" stopOpacity="0.32" />
          <stop offset="1" stopColor="#F2C45A" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="lamp" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#FFE7A6" stopOpacity="0.9" />
          <stop offset="1" stopColor="#FFB347" stopOpacity="0" />
        </radialGradient>
        {lin('g-body', [[0, '#FFE9A8'], [0.5, '#F3C74F'], [1, '#D6962A']])}
        {lin('g-robe', [[0, '#FFDC92'], [0.5, '#EDB63E'], [1, '#C2851E']])}
        {lin('g-petal', [[0, '#FFF2C4'], [0.5, '#EDC45C'], [1, '#C48A24']])}
        {lin('g-base', [[0, '#DCAE42'], [1, '#A5751C']])}
        {lin('c-body', [[0, '#EADFCB'], [0.5, '#D0BD9E'], [1, '#AD9574']])}
        {lin('c-robe', [[0, '#E0D2B9'], [0.5, '#C6B18F'], [1, '#A48B67']])}
        {lin('c-petal', [[0, '#E7DBC4'], [0.5, '#CCB896'], [1, '#A98F6C']])}
        {lin('c-base', [[0, '#BCA787'], [1, '#8C775A']])}
        <linearGradient id="leaf-sheen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFF8DC" stopOpacity="0.75" />
          <stop offset="1" stopColor="#FFE9A8" stopOpacity="0.05" />
        </linearGradient>
        <filter id="soft-blur" x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation="0.7" />
        </filter>
        <clipPath id="statue-clip">
          {STATUE_SHAPES.map((s, i) => (
            <Shape key={i} s={s} />
          ))}
        </clipPath>
        <mask id="gild-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="360" height="330">
          <rect width="360" height="330" fill="#fff" />
          <g filter="url(#soft-blur)">
            {applied.map((s, i) => (
              <rect key={i} x={s.x - s.size / 2} y={s.y - s.size / 2} width={s.size} height={s.size} rx={2} fill="#000" />
            ))}
          </g>
        </mask>
      </defs>

      {/* Chánh điện */}
      <rect width="360" height="330" fill="url(#hall-wall)" />
      <g stroke="#2A130E" strokeWidth="1" opacity="0.55">
        {[92, 128, 232, 268].map((x) => (
          <path key={x} d={`M${x} 0v300`} />
        ))}
      </g>
      <rect x="0" y="0" width="360" height="14" fill="#2A130E" />
      {/* quang minh */}
      <circle cx="180" cy="96" r="118" fill="url(#halo)" />
      <g stroke="#F6D786" strokeWidth="1" strokeOpacity="0.28" strokeLinecap="round" className="animate-spin-slower" style={{ transformOrigin: '180px 96px' }}>
        {rays.map((a) => {
          const r = (a * Math.PI) / 180;
          return <path key={a} d={`M${180 + 62 * Math.cos(r)} ${96 + 62 * Math.sin(r)}L${180 + (a % 3 ? 108 : 122) * Math.cos(r)} ${96 + (a % 3 ? 108 : 122) * Math.sin(r)}`} />;
        })}
      </g>
      {/* đèn lồng */}
      {[
        [78, 0],
        [282, 0],
      ].map(([x]) => (
        <g key={x}>
          <path d={`M${x} 14v22`} stroke="#1F0E0A" strokeWidth="1.2" />
          <ellipse cx={x} cy={52} rx={22} ry={26} fill="url(#lamp)" />
          <rect x={x - 8} y={34} width={16} height={22} rx={7} fill="#E8A33A" stroke="#8A4B12" strokeWidth="0.9" />
          <path d={`M${x - 8} 41h16M${x - 8} 49h16`} stroke="#B86A1A" strokeWidth="0.8" />
          <path d={`M${x - 3} 56l3 9l3 -9z`} fill="#C23B22" />
        </g>
      ))}
      {/* cột đình */}
      {[
        [14, 42],
        [304, 42],
      ].map(([x, w]) => (
        <g key={x}>
          <rect x={x} y={0} width={w} height={300} fill="url(#hall-pillar)" />
          <rect x={x} y={0} width={w} height={300} fill="none" stroke="#3D120C" strokeWidth="1.2" />
          <rect x={x} y={226} width={w} height={10} fill="#C8A252" opacity="0.85" />
          <rect x={x} y={0} width={w} height={10} fill="#C8A252" opacity="0.85" />
          <rect x={x - 5} y={290} width={w + 10} height={12} rx={2} fill="#3A1D16" stroke="#1F0E0A" strokeWidth="1" />
        </g>
      ))}
      {/* án gian */}
      <rect x="0" y="302" width="360" height={28} fill="url(#hall-altar)" />
      <path d="M0 302.5h360" stroke="#C8A252" strokeWidth="1.4" strokeOpacity="0.8" />
      <ellipse cx="180" cy="303" rx={96} ry={9} fill="#F2C45A" opacity="0.16" />
      {[
        [86, 0],
        [274, 0],
      ].map(([x]) => (
        <g key={x}>
          <ellipse cx={x} cy={288} rx={16} ry={16} fill="url(#lamp)" />
          <rect x={x - 4} y={286} width={8} height={16} rx={2.5} fill="#D9482B" stroke="#7A1F10" strokeWidth="0.8" />
          <ellipse cx={x} cy={283} rx={2.6} ry={4.6} fill="#FFE08A" />
        </g>
      ))}

      {/* Tượng: lớp vàng ở dưới */}
      <g clipPath="url(#statue-clip)">
        <Figure p={PALETTES.gold} />
        <g style={{ opacity: complete ? 0 : 0.55, transition: 'opacity 1.2s ease' }}>
          {applied.map((s, i) => (
            <rect key={i} x={s.x - s.size / 2} y={s.y - s.size / 2} width={s.size} height={s.size} rx={2} fill="url(#leaf-sheen)" />
          ))}
        </g>
      </g>
      {/* Tượng: lớp gỗ son ở trên, khoét dần theo lá vàng */}
      <g
        clipPath="url(#statue-clip)"
        mask="url(#gild-mask)"
        style={{ opacity: complete ? 0 : 1, transition: 'opacity 1.2s ease' }}
      >
        <Figure p={PALETTES.clay} />
      </g>
      {/* Tóc và nhục ut (không dát vàng) */}
      <Hair />

      {/* Lá vừa dát: hiệu ứng hạ xuống */}
      {fresh.map((f) => (
        <g key={f.id} className="leaf-land" style={{ transformOrigin: `${f.x}px ${f.y}px` }}>
          <rect x={f.x - f.size / 2} y={f.y - f.size / 2} width={f.size} height={f.size} rx={2} fill="#F7DF8F" stroke="#A8781E" strokeWidth="0.7" />
        </g>
      ))}
      {/* Tia lấp lánh */}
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
  );
}
