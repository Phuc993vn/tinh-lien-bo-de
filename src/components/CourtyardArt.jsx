// Sân chùa thanh tịnh: gốc đa cổ thụ, cổng tam quan, nền gạch – vector gốc, hệ tọa độ 360×300.

const ROWS = [
  [218, 222.5, 16],
  [222.5, 228, 19],
  [228, 235, 23],
  [235, 244, 28],
  [244, 255, 34],
  [255, 268, 42],
  [268, 284, 52],
  [284, 302, 64],
];

// [cx, cy, rx, ry, màu, độ đậm]
const CANOPY = [
  [150, 52, 54, 30, '#6F8E52', 0.95],
  [205, 30, 62, 34, '#77955A', 1],
  [262, 12, 70, 36, '#6F8E52', 1],
  [322, 4, 62, 34, '#77955A', 1],
  [130, 24, 44, 24, '#87A363', 0.95],
  [182, 56, 50, 24, '#87A363', 1],
  [236, 44, 58, 28, '#8FAB69', 1],
  [296, 34, 56, 28, '#87A363', 1],
  [346, 30, 46, 30, '#8FAB69', 1],
  [160, 78, 34, 16, '#9DB878', 1],
  [214, 80, 40, 18, '#A5BC77', 1],
  [272, 74, 44, 20, '#9DB878', 1],
  [326, 66, 40, 20, '#A5BC77', 1],
  [196, 20, 36, 16, '#B6C684', 0.9],
  [262, 46, 30, 13, '#B6C684', 0.9],
  [306, 12, 34, 14, '#C2BC6E', 0.85],
  [236, 62, 22, 9, '#C2BC6E', 0.9],
  [350, 46, 20, 10, '#C2BC6E', 0.8],
];

// Lá bồ đề rủ ở rìa tán: [x, y, góc, cỡ, màu]
const HANGING = [
  [128, 92, -20, 1, '#A9BE7A'],
  [146, 98, 15, 0.9, '#B4C77F'],
  [176, 100, -8, 1.1, '#9DB878'],
  [196, 96, 24, 0.95, '#D9B85C'],
  [222, 100, -18, 1.05, '#B4C77F'],
  [248, 94, 10, 0.9, '#A9BE7A'],
  [296, 96, -14, 1, '#B4C77F'],
  [318, 90, 18, 1.1, '#9DB878'],
  [344, 80, -6, 0.95, '#D9B85C'],
  [356, 98, 20, 1, '#A9BE7A'],
];

const LEAF_D = 'M0 0C-5 -1-7 -6-3 -9C-1 -10.5 1 -10.5 3 -9C7 -6 5 -1 0 0Z';

function Bricks() {
  const out = [];
  ROWS.forEach(([y0, y1, w], r) => {
    const off = r % 2 ? w / 2 : 0;
    for (let x = -w + off; x < 360 + w; x += w) {
      out.push(<rect key={`${r}-${x}`} x={x + 0.6} y={y0 + 0.6} width={w - 1.2} height={y1 - y0 - 1.2} rx={1} fill={(r + Math.round(x / w)) % 2 ? '#D6CCB9' : '#CDC2AE'} />);
    }
  });
  return <g>{out}</g>;
}

export default function CourtyardArt({ className = '' }) {
  return (
    <svg viewBox="0 0 360 300" className={className} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="cy-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#CFE1D3" />
          <stop offset="1" stopColor="#F3F1E5" />
        </linearGradient>
        <linearGradient id="cy-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E8CA95" />
          <stop offset="1" stopColor="#CDA76C" />
        </linearGradient>
        <linearGradient id="cy-roof" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5C5B55" />
          <stop offset="1" stopColor="#33332F" />
        </linearGradient>
        <linearGradient id="cy-ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#DAD1BF" />
          <stop offset="1" stopColor="#BEB39E" />
        </linearGradient>
        <linearGradient id="cy-trunk" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#4A3222" />
          <stop offset="0.45" stopColor="#7A5638" />
          <stop offset="1" stopColor="#432B1B" />
        </linearGradient>
        <radialGradient id="cy-shade" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#3E2E1E" stopOpacity="0.3" />
          <stop offset="1" stopColor="#3E2E1E" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="cy-sun" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#FFF6D8" stopOpacity="0.9" />
          <stop offset="1" stopColor="#FFF6D8" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="360" height="300" fill="url(#cy-sky)" />
      <circle cx="96" cy="78" r="58" fill="url(#cy-sun)" />
      {/* cây xa */}
      <g fill="#B9CCA4" opacity="0.75">
        <ellipse cx="30" cy="126" rx="46" ry="20" />
        <ellipse cx="120" cy="132" rx="38" ry="16" />
        <ellipse cx="196" cy="128" rx="40" ry="15" />
        <ellipse cx="252" cy="134" rx="30" ry="13" />
      </g>

      {/* nhà trái */}
      <rect x="-6" y="130" width="136" height="92" fill="url(#cy-wall)" />
      <path d="M-6 130h136" stroke="#8B6236" strokeWidth="1" strokeOpacity="0.5" />
      <rect x="46" y="162" width="36" height="60" rx="3" fill="#4A2E1D" />
      <path d="M64 164v58M48 186h32M48 204h32" stroke="#6B4629" strokeWidth="1" />
      {[
        [12, 166],
        [98, 166],
      ].map(([x, y]) => (
        <g key={x}>
          <rect x={x} y={y} width="22" height="24" rx="2" fill="#4A2E1D" />
          <path d={`M${x + 7.3} ${y}v24M${x + 14.6} ${y}v24M${x} ${y + 8}h22M${x} ${y + 16}h22`} stroke="#7A5232" strokeWidth="0.8" />
        </g>
      ))}
      <path d="M6 100C42 92 80 92 114 100C122 110 134 122 150 133L-30 133C-16 124 -2 112 6 100Z" fill="url(#cy-roof)" />
      {Array.from({ length: 9 }, (_, i) => (
        <path key={`t${i}`} d={`M${12 + i * 13.5} 100C${9 + i * 14.6} 111, ${-4 + i * 18.6} 123, ${-18 + i * 21} 133`} fill="none" stroke="#7C7B74" strokeWidth="0.8" strokeOpacity="0.75" />
      ))}
      <path d="M6 100C42 92 80 92 114 100" fill="none" stroke="#A3A29A" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M-30 133h180" stroke="#232320" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M-30 133c-7 -3 -11 -9 -11 -16c5 5 11 7 18 7M150 133c7 -3 11 -9 11 -16c-5 5 -11 7 -18 7" fill="url(#cy-roof)" />
      <path d="M-30 133c-7 -3 -11 -9 -11 -16M150 133c7 -3 11 -9 11 -16" fill="none" stroke="#A3A29A" strokeWidth="1.2" strokeLinecap="round" />

      {/* cổng tam quan */}
      <rect x="124" y="158" width="40" height="64" fill="url(#cy-wall)" />
      <path d="M122 158h44" stroke="#4A4A46" strokeWidth="4" strokeLinecap="round" />
      <rect x="168" y="132" width="50" height="90" fill="#3A2A1E" />
      <path d="M176 222C182 190 196 160 206 132" stroke="#C9B58C" strokeWidth="9" strokeOpacity="0.35" />
      <rect x="159" y="126" width="9" height="96" fill="#8A4B32" />
      <rect x="218" y="126" width="9" height="96" fill="#8A4B32" />
      <rect x="154" y="124" width="78" height="8" rx="1" fill="#7A3F2A" />
      <rect x="154" y="140" width="78" height="4" fill="#7A3F2A" />
      <path d="M160 108C177 104 203 104 220 108C227 114 234 120 242 127L138 127C146 120 153 114 160 108Z" fill="url(#cy-roof)" />
      {Array.from({ length: 6 }, (_, i) => (
        <path key={`g${i}`} d={`M${165 + i * 10.5} 108C${163.5 + i * 11} 114, ${158 + i * 13.6} 121, ${151 + i * 15.6} 127`} fill="none" stroke="#7C7B74" strokeWidth="0.7" strokeOpacity="0.75" />
      ))}
      <path d="M160 108C177 104 203 104 220 108" fill="none" stroke="#A3A29A" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M138 127h104" stroke="#232320" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M138 127c-6 -3 -9 -8 -9 -14c4 4 9 6 15 6M242 127c6 -3 9 -8 9 -14c-4 4 -9 6 -15 6" fill="url(#cy-roof)" />
      <path d="M138 127c-6 -3 -9 -8 -9 -14M242 127c6 -3 9 -8 9 -14" fill="none" stroke="#A3A29A" strokeWidth="1.1" strokeLinecap="round" />
      {/* tường phải */}
      <rect x="227" y="152" width="70" height="70" fill="url(#cy-wall)" />
      <path d="M224 152h76" stroke="#4A4A46" strokeWidth="4" strokeLinecap="round" />

      {/* nền gạch */}
      <rect x="0" y="218" width="360" height="84" fill="url(#cy-ground)" />
      <Bricks />
      <ellipse cx="286" cy="256" rx="92" ry="40" fill="url(#cy-shade)" />

      {/* gốc đa */}
      <path d="M248 244C258 236 262 228 264 210C268 172 270 130 262 92C258 74 260 62 268 44L292 40C296 64 300 92 304 124C310 166 312 206 318 236C322 246 330 250 338 252Z" fill="url(#cy-trunk)" />
      <path d="M266 46C244 34 216 26 186 22M284 42C306 26 332 16 358 10M270 92C250 84 236 74 224 60M296 70C312 58 326 50 344 44" fill="none" stroke="#5A3E2A" strokeWidth="5" strokeLinecap="round" />
      <path d="M270 100C274 140 272 180 270 214M290 60C294 104 300 160 304 214M278 120C280 160 282 190 284 222" fill="none" stroke="#3A2618" strokeWidth="0.9" strokeOpacity="0.55" />
      <path d="M266 52C272 60 274 70 272 82M292 100C296 116 298 134 298 150" fill="none" stroke="#A07A50" strokeWidth="0.8" strokeOpacity="0.6" />

      {/* tán lá */}
      {CANOPY.map(([cx, cy, rx, ry, c, o], i) => (
        <ellipse key={i} cx={cx} cy={cy} rx={rx} ry={ry} fill={c} opacity={o} />
      ))}
      {HANGING.map(([x, y, r, s, c], i) => (
        <path key={`h${i}`} d={LEAF_D} fill={c} transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} />
      ))}
    </svg>
  );
}
