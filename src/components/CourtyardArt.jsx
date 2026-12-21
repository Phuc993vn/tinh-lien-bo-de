// Sân chùa thanh tịnh – vector gốc, hệ tọa độ 360×376 (khớp khung cảnh 390×407 như ảnh mẫu 2):
// nhà trái mái cong, cổng tam quan giữa, gốc đa cổ thụ bên phải với rễ treo, nền gạch phối cảnh.
import { useId } from 'react';

const ROWS = [
  [290, 297, 20],
  [297, 306, 24],
  [306, 318, 30],
  [318, 333, 38],
  [333, 352, 48],
  [352, 377, 62],
];

// [cx, cy, rx, ry, màu, độ đậm]
const CANOPY = [
  [96, 26, 66, 34, '#9DB473', 1],
  [170, -4, 80, 44, '#8FA968', 1],
  [262, -6, 84, 46, '#86A05F', 1],
  [336, -4, 70, 46, '#9DB473', 1],
  [118, 74, 44, 20, '#A7BC77', 0.95],
  [150, 56, 58, 28, '#A7BC77', 1],
  [224, 46, 64, 32, '#9DB473', 1],
  [300, 40, 66, 34, '#A7BC77', 1],
  [356, 48, 44, 30, '#B6C684', 1],
  [186, 92, 40, 18, '#B6C684', 1],
  [244, 86, 44, 20, '#C2BC6E', 0.9],
  [304, 80, 46, 22, '#B6C684', 1],
  [340, 104, 30, 14, '#C2BC6E', 0.85],
  [120, 96, 30, 13, '#C2BC6E', 0.8],
];

const LEAF_D = 'M0 0C-5 -1-7 -6-3 -9C-1 -10.5 1 -10.5 3 -9C7 -6 5 -1 0 0Z';
// Lá rủ ở rìa tán: [x, y, góc, cỡ, màu]
const HANGING = [
  [20, 96, -20, 1, '#A9BE7A'],
  [62, 100, 15, 0.9, '#B4C77F'],
  [104, 112, -8, 1.1, '#9DB878'],
  [150, 112, 24, 0.95, '#D9B85C'],
  [204, 110, -18, 1.05, '#B4C77F'],
  [268, 102, 10, 0.9, '#A9BE7A'],
  [322, 100, -14, 1, '#B4C77F'],
  [352, 120, 18, 1.1, '#9DB878'],
];

function Bricks() {
  const out = [];
  ROWS.forEach(([y0, y1, w], r) => {
    const off = r % 2 ? w / 2 : 0;
    for (let x = -w + off; x < 360 + w; x += w) {
      out.push(<rect key={`${r}-${x}`} x={x + 0.7} y={y0 + 0.7} width={w - 1.4} height={y1 - y0 - 1.4} rx={1} fill={(r + Math.round(x / w)) % 2 ? '#D5CDBC' : '#CBC2AF'} />);
    }
  });
  return <g stroke="#B3A894" strokeWidth="0.6" strokeOpacity="0.7">{out}</g>;
}

export default function CourtyardArt({ className = '' }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const ref = (n) => `url(#${uid}-${n})`;
  return (
    <svg viewBox="0 0 360 376" className={className} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#CFE1D3" />
          <stop offset="1" stopColor="#F3F1E5" />
        </linearGradient>
        <linearGradient id={`${uid}-wall`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E8CA95" />
          <stop offset="1" stopColor="#CDA76C" />
        </linearGradient>
        <linearGradient id={`${uid}-roof`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5C5B55" />
          <stop offset="1" stopColor="#33332F" />
        </linearGradient>
        <linearGradient id={`${uid}-ground`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#DAD1BF" />
          <stop offset="1" stopColor="#BDB29D" />
        </linearGradient>
        <linearGradient id={`${uid}-trunk`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#4A3222" />
          <stop offset="0.45" stopColor="#7A5638" />
          <stop offset="1" stopColor="#432B1B" />
        </linearGradient>
        <radialGradient id={`${uid}-shade`} cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#3E2E1E" stopOpacity="0.26" />
          <stop offset="1" stopColor="#3E2E1E" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${uid}-sun`} cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#FFF6D8" stopOpacity="0.9" />
          <stop offset="1" stopColor="#FFF6D8" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="360" height="376" fill={ref('sky')} />
      <circle cx="120" cy="150" r="64" fill={ref('sun')} />
      {/* cây xa */}
      <g fill="#B9CCA4" opacity="0.8">
        <ellipse cx="10" cy="190" rx="46" ry="22" />
        <ellipse cx="120" cy="184" rx="40" ry="18" />
        <ellipse cx="258" cy="190" rx="36" ry="16" />
      </g>

      {/* nhà trái */}
      <rect x="-12" y="152" width="164" height="138" fill={ref('wall')} />
      <rect x="38" y="196" width="26" height="94" fill="#4A2E1D" />
      <rect x="88" y="196" width="26" height="94" fill="#4A2E1D" />
      <path d="M51 198v90M101 198v90" stroke="#6B4629" strokeWidth="1" />
      {[
        [22, 12],
        [68, 14],
        [118, 14],
      ].map(([x, w]) => (
        <rect key={x} x={x} y="150" width={w} height="140" fill="#8F4A33" stroke="#5E2A1C" strokeWidth="0.8" />
      ))}
      <path d="M-24 152C30 122 112 116 172 146C168 136 160 128 148 122C104 106 30 110 -18 134Z" fill={ref('roof')} />
      {Array.from({ length: 9 }, (_, i) => (
        <path key={i} d={`M${-4 + i * 20} ${132 - Math.sin((i / 8) * Math.PI) * 10}C${0 + i * 20} ${136 - Math.sin((i / 8) * Math.PI) * 8} ${4 + i * 20} 142 ${8 + i * 20} 150`} fill="none" stroke="#7C7B74" strokeWidth="0.8" strokeOpacity="0.75" />
      ))}
      <path d="M-18 134C24 110 92 104 148 122" fill="none" stroke="#A3A29A" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M-24 152c-7 -3 -11 -9 -11 -16c5 5 11 7 18 7M172 146c7 -4 11 -11 11 -18c-5 5 -11 8 -18 8" fill={ref('roof')} />
      <path d="M-24 152c-7 -3 -11 -9 -11 -16M172 146c7 -4 11 -11 11 -18" fill="none" stroke="#A3A29A" strokeWidth="1.2" strokeLinecap="round" />
      <rect x="-12" y="286" width="106" height="8" rx="1.5" fill="#CFC6B3" stroke="#A79C88" strokeWidth="0.7" />
      <rect x="-12" y="294" width="88" height="6" rx="1.5" fill="#C4BAa6" stroke="#A79C88" strokeWidth="0.7" />

      {/* cổng tam quan */}
      <rect x="166" y="196" width="56" height="94" fill="#3A2A1E" />
      <rect x="166" y="262" width="56" height="28" fill="#9FB583" opacity="0.5" />
      <path d="M178 290C184 258 196 226 206 196" stroke="#C9B58C" strokeWidth="9" strokeOpacity="0.3" />
      <rect x="154" y="184" width="9" height="106" fill="#8A4B32" />
      <rect x="225" y="184" width="9" height="106" fill="#8A4B32" />
      <rect x="149" y="180" width="90" height="8" rx="1" fill="#7A3F2A" />
      <rect x="149" y="194" width="90" height="3.5" fill="#7A3F2A" />
      <path d="M141 182C164 158 224 154 247 182C240 168 228 158 210 153C188 147 160 156 146 170Z" fill={ref('roof')} />
      {Array.from({ length: 6 }, (_, i) => (
        <path key={i} d={`M${158 + i * 12} 158C${155 + i * 12} 166 ${150 + i * 15} 174 ${144 + i * 17} 182`} fill="none" stroke="#7C7B74" strokeWidth="0.7" strokeOpacity="0.75" />
      ))}
      <path d="M146 170C162 156 188 147 210 153" fill="none" stroke="#A3A29A" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M141 182c-6 -3 -9 -8 -9 -14c4 4 9 6 15 6M247 182c6 -3 9 -8 9 -14c-4 4 -9 6 -15 6" fill={ref('roof')} />
      {/* tường phải cổng */}
      <rect x="234" y="216" width="60" height="74" fill={ref('wall')} />
      <path d="M231 216h66" stroke="#4A4A46" strokeWidth="4.5" strokeLinecap="round" />

      {/* nền gạch */}
      <rect x="0" y="290" width="360" height="86" fill={ref('ground')} />
      <Bricks />
      <ellipse cx="296" cy="316" rx="96" ry="26" fill={ref('shade')} />

      {/* gốc đa */}
      <ellipse cx="306" cy="301" rx="62" ry="13" fill="#B9AE98" stroke="#8F8572" strokeWidth="1.2" />
      <ellipse cx="306" cy="300" rx="53" ry="8" fill="#6E5A44" />
      <path d="M264 300C272 272 276 244 280 212C284 172 288 132 294 92L324 80C332 118 338 158 342 198C346 236 350 272 358 300Z" fill={ref('trunk')} />
      <path d="M294 92C270 74 240 62 196 54M318 82C336 62 350 50 378 40M292 118C276 104 262 96 244 88M298 150C284 140 270 134 254 130" fill="none" stroke="#5A3E2A" strokeWidth="5" strokeLinecap="round" />
      <path d="M282 104C276 132 278 166 280 200M300 62C304 104 308 160 310 212M318 96C322 136 326 184 328 226M290 150C292 186 292 230 292 272" fill="none" stroke="#3A2618" strokeWidth="0.9" strokeOpacity="0.55" />
      <path d="M288 70C294 80 296 92 294 106M326 120C330 138 332 158 332 176" fill="none" stroke="#A07A50" strokeWidth="0.8" strokeOpacity="0.6" />
      {/* rễ treo */}
      <path d="M250 128c-2 30 2 58 0 86M262 134c3 26 -1 52 1 74M272 124c-2 22 3 46 1 70M240 118c-1 24 2 48 1 72" fill="none" stroke="#6B4B33" strokeWidth="1.3" strokeLinecap="round" />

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
