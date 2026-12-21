// Bộ icon tự vẽ theo đúng kiểu trong ảnh mẫu: icon đầy (dùng ở Quick Access, tab đang chọn) và icon nét mảnh.
const line = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
};
const Svg = ({ size = 24, className = '', children, viewBox = '0 0 24 24', ...rest }) => (
  <svg viewBox={viewBox} width={size} height={size} className={className} aria-hidden="true" {...rest}>
    {children}
  </svg>
);

// ---------- Nét mảnh ----------
// Hai bàn tay chắp: ngón tay hướng lên hơi chụm về giữa, ngón cái nở ở dưới (như ảnh mẫu)
const PRAY_L = '11,2 8.2,3.4 7,15 5.2,18.4 5.6,20.6 8.6,21.6 11.7,21.8 11.7,13.2';
const PRAY_R = '13,2 15.8,3.4 17,15 18.8,18.4 18.4,20.6 15.4,21.6 12.3,21.8 12.3,13.2';
const PRAY_FINGERS = 'M10.4 2.3L11 13.2M9.4 2.8l.9 10.5M8.5 3.2l1.1 10.2M13.6 2.3L13 13.2M14.6 2.8l-.9 10.5M15.5 3.2l-1.1 10.2';
export const PrayIcon = ({ size, className }) => (
  <Svg size={size} className={className} {...line} strokeWidth={1.4}>
    <polygon points={PRAY_L} />
    <polygon points={PRAY_R} />
    <path d={PRAY_FINGERS} />
  </Svg>
);
export const PrayFill = ({ size, className }) => (
  <Svg size={size} className={className}>
    <polygon points={PRAY_L} fill="currentColor" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
    <polygon points={PRAY_R} fill="currentColor" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
    <path d={PRAY_FINGERS} fill="none" stroke="#fff" strokeWidth="1" strokeLinecap="round" />
  </Svg>
);
export const MeditateIcon = ({ size, className }) => (
  <Svg size={size} className={className} {...line}>
    <circle cx="12" cy="5.2" r="1.9" />
    <path d="M12 8.7v5M12 9.2c-2.1.6-3.5 2.5-3.9 4.8M12 9.2c2.1.6 3.5 2.5 3.9 4.8M8 14.4c-2.3.6-3.6 1.7-4 3.2 2.2 1 5.1 1.5 8 1.5s5.8-.5 8-1.5c-.4-1.5-1.7-2.6-4-3.2" />
  </Svg>
);
export const HomeIcon = ({ size, className }) => (
  <Svg size={size} className={className} {...line}>
    <path d="M3.6 10.4 11.4 4a1 1 0 0 1 1.2 0l7.8 6.4M5.4 9.3V20h13.2V9.3M9.8 20v-5.6h4.4V20" />
  </Svg>
);
export const BookIcon = ({ size, className }) => (
  <Svg size={size} className={className} {...line}>
    <path d="M12 6.2C10.5 5 8.6 4.4 6.5 4.4c-.8 0-1.6.1-2.3.3-.3.1-.5.4-.5.7v12c0 .5.5.9 1 .8 1.9-.4 3.8-.2 5.5.7.5.3 1.3-.1 1.3-.7V6.9c0-.3-.2-.6-.5-.7z" />
    <path d="M12 6.2c1.5-1.2 3.4-1.8 5.5-1.8.8 0 1.6.1 2.3.3.3.1.5.4.5.7v12c0 .5-.5.9-1 .8-1.9-.4-3.8-.2-5.5.7-.5.3-1.3-.1-1.3-.7" />
  </Svg>
);
export const CalendarIcon = ({ size, className }) => (
  <Svg size={size} className={className} {...line}>
    <rect x="3.6" y="5" width="16.8" height="15.4" rx="3" />
    <path d="M3.6 9.6h16.8M8.2 3v3.6M15.8 3v3.6" />
    <path d="M7.4 12.6h.01M12 12.6h.01M16.6 12.6h.01M7.4 16.2h.01M12 16.2h.01M16.6 16.2h.01" strokeWidth="2.2" />
  </Svg>
);
export const CalendarPlainIcon = ({ size, className }) => (
  <Svg size={size} className={className} {...line}>
    <rect x="4.2" y="5.4" width="15.6" height="14.6" rx="2.6" />
    <path d="M4.2 9.8h15.6M8.4 3.4v3.2M15.6 3.4v3.2" />
  </Svg>
);
export const PlusCircleIcon = ({ size, className }) => (
  <Svg size={size} className={className} {...line}>
    <circle cx="12" cy="12" r="8.8" />
    <path d="M12 8.2v7.6M8.2 12h7.6" />
  </Svg>
);
export const UserIcon = ({ size, className }) => (
  <Svg size={size} className={className} {...line}>
    <circle cx="12" cy="12" r="8.8" />
    <circle cx="12" cy="9.8" r="2.9" />
    <path d="M6.4 18.3c1.1-2 3.2-3.2 5.6-3.2s4.5 1.2 5.6 3.2" />
  </Svg>
);
export const MusicNoteIcon = ({ size, className }) => (
  <Svg size={size} className={className} {...line}>
    <path d="M9.2 18V5.8l9.6-2v12M9.2 9.2l9.6-2" />
    <ellipse cx="6.9" cy="18" rx="2.3" ry="1.9" />
    <ellipse cx="16.5" cy="15.8" rx="2.3" ry="1.9" />
  </Svg>
);
export const HandPointerIcon = ({ size, className }) => (
  <Svg size={size} className={className} viewBox="0 0 24 24">
    <path
      d="M9.4 12.2V4.9a1.6 1.6 0 0 1 3.2 0v4.9l4.7 1a2.7 2.7 0 0 1 2.1 3l-.7 4.3a3.2 3.2 0 0 1-3.2 2.7h-4a3.2 3.2 0 0 1-2.5-1.2l-3.5-4.4a1.5 1.5 0 0 1 2.2-2l1.7 1.5z"
      fill="#fff"
      stroke="#5b4632"
      strokeWidth="1.3"
      strokeLinejoin="round"
    />
  </Svg>
);

// ---------- Icon đầy (màu vàng đồng) ----------
export const MeditateFill = ({ size, className }) => (
  <Svg size={size} className={className}>
    <circle cx="12" cy="4.5" r="2.2" fill="currentColor" />
    <path
      d="M12 7.5c-1 0-1.9.5-2.3 1.4L7.5 13c-.3.6 0 1.4.7 1.6.5.2 1.1 0 1.4-.5l1-1.6v3.2H8.3a6.2 6.2 0 0 0-5.4 3.1c-.3.5 0 1.2.6 1.3 2.8.5 5.6.8 8.5.8s5.7-.3 8.5-.8c.6-.1.9-.8.6-1.3a6.2 6.2 0 0 0-5.4-3.1h-2.3v-3.2l1 1.6c.3.5.9.7 1.4.5.7-.2 1-1 .7-1.6l-2.2-4.1A2.6 2.6 0 0 0 12 7.5z"
      fill="currentColor"
    />
  </Svg>
);
export const BookFill = ({ size, className }) => (
  <Svg size={size} className={className}>
    <path d="M11.2 5.4C9.6 4.2 7.6 3.5 5.4 3.5c-.8 0-1.6.1-2.4.3-.4.1-.7.5-.7.9v12.6c0 .6.6 1.1 1.2 1 2-.4 4.1-.2 5.9.7.6.3 1.8-.1 1.8-.8V6.2c0-.3-.1-.6-.3-.8z" fill="currentColor" />
    <path d="M12.8 5.4c1.6-1.2 3.6-1.9 5.8-1.9.8 0 1.6.1 2.4.3.4.1.7.5.7.9v12.6c0 .6-.6 1.1-1.2 1-2-.4-4.1-.2-5.9.7-.6.3-1.8-.1-1.8-.8V6.2c0-.3.1-.6.3-.8z" fill="currentColor" />
    <path d="M6.2 7.4c1.5 0 2.9.4 4.1 1.2M6.2 10.4c1.5 0 2.9.4 4.1 1.2M17.8 7.4c-1.5 0-2.9.4-4.1 1.2M17.8 10.4c-1.5 0-2.9.4-4.1 1.2" fill="none" stroke="#fff" strokeWidth=".9" strokeLinecap="round" opacity=".85" />
  </Svg>
);
export const CalendarFill = ({ size, className }) => (
  <Svg size={size} className={className}>
    <rect x="6.9" y="2.2" width="2.3" height="4.2" rx="1.15" fill="currentColor" />
    <rect x="14.8" y="2.2" width="2.3" height="4.2" rx="1.15" fill="currentColor" />
    <rect x="3" y="4.4" width="18" height="17.2" rx="3.4" fill="currentColor" />
    <path d="M3 9.2h18" stroke="#fff" strokeWidth="1" opacity=".9" />
    {[12.6, 15.3, 18].map((y) => [7.3, 12, 16.7].map((x) => <circle key={`${x}-${y}`} cx={x} cy={y} r="1.05" fill="#fff" />))}
  </Svg>
);
export const HomeFill = ({ size, className }) => (
  <Svg size={size} className={className}>
    <path d="M11.4 2.9a1 1 0 0 1 1.2 0l8.1 6.6c.24.2.38.5.38.82V20a1.6 1.6 0 0 1-1.6 1.6h-4.3v-6.3H8.6v6.3H4.3A1.6 1.6 0 0 1 2.7 20v-9.68c0-.32.14-.62.38-.82z" fill="currentColor" />
  </Svg>
);
export const BuddhaFill = ({ size, className }) => (
  <Svg size={size} className={className}>
    <circle cx="12" cy="2.5" r="1" fill="currentColor" />
    <circle cx="12" cy="5.3" r="2.3" fill="currentColor" />
    <path
      d="M12 8.4c-1.6 0-3 .9-3.6 2.3l-1 2.4c-.2.5.1 1.1.6 1.3l1.5.5-3 1.7a6.3 6.3 0 0 0-3.1 5h17.2a6.3 6.3 0 0 0-3.1-5l-3-1.7 1.5-.5c.5-.2.8-.8.6-1.3l-1-2.4A3.9 3.9 0 0 0 12 8.4z"
      fill="currentColor"
    />
  </Svg>
);
export const BroomFill = ({ size, className }) => (
  <Svg size={size} className={className}>
    <path d="M19.6 2.4a1.05 1.05 0 0 1 1.5 1.5l-7.2 7.2-1.5-1.5z" fill="currentColor" />
    <path d="M10.2 10.2l3.6 3.6-1.1 1.1c.9 1.9.6 4.2-.9 5.8-.4.4-1 .4-1.4 0l-1.1-1.1-.9 1.2c-.3.4-.9.5-1.3.2l-1.6-1.6c-.3-.4-.2-1 .2-1.3l1.2-.9-1.1-1.1c-.4-.4-.4-1 0-1.4 1.5-1.5 3.9-1.8 5.8-.9z" fill="currentColor" />
  </Svg>
);
/** Sen nở rộng – màu tuỳ theo màu chữ hiện tại. */
export const LotusFill = ({ size, className }) => (
  <Svg size={size} className={className}>
    <path d="M12 3.4c-1.9 2.3-2.9 4.9-2.9 7.2 0 1.9 1 3.6 2.9 4.8 1.9-1.2 2.9-2.9 2.9-4.8 0-2.3-1-4.9-2.9-7.2z" fill="currentColor" />
    <path d="M6.7 5.8c-.9 2.9-.4 5.9 1.7 8 .3.3.7.6 1.1.8-.2-3-1-5.6-2.8-8.8zM17.3 5.8c.9 2.9.4 5.9-1.7 8-.3.3-.7.6-1.1.8.2-3 1-5.6 2.8-8.8z" fill="currentColor" opacity=".88" />
    <path d="M2 9.2c.6 3.4 3 6.1 6.3 6.8-.4-.9-1-1.8-1.7-2.5C5.2 12.1 3.7 10.6 2 9.2zM22 9.2c-.6 3.4-3 6.1-6.3 6.8.4-.9 1-1.8 1.7-2.5 1.4-1.4 2.9-2.9 4.6-4.3z" fill="currentColor" opacity=".76" />
    <path d="M3.2 14.4c2.4 2.3 5.4 3.5 8.8 3.5s6.4-1.2 8.8-3.5c-1.2 4.1-4.6 6.8-8.8 6.8s-7.6-2.7-8.8-6.8z" fill="currentColor" opacity=".95" />
  </Svg>
);

// ---------- Các hình khác ----------
export function MokugyoIcon({ size = 24, className = '' }) {
  return (
    <Svg size={size} className={className} {...line}>
      <path d="M4 17.2c0-3.9 3.6-6.7 8-6.7s8 2.8 8 6.7M3.6 17.2h16.8M8.3 12.4c.9-1.1 2.2-1.7 3.7-1.7s2.8.6 3.7 1.7M10.6 8.6c-.3-1.6.6-2.9 2.2-3.4" />
    </Svg>
  );
}
/** Lá bồ đề nét mảnh. */
export function BodhiLeaf({ size = 24, className = '', ...rest }) {
  return (
    <Svg size={size} className={className} {...line} {...rest}>
      <path d="M12 21c-.6-4.6-1.7-7.2-4-9.6C6 9.3 4.6 7.4 4.4 5.2 8 5.3 10.6 6.6 12 9c1.4-2.4 4-3.7 7.6-3.8-.2 2.2-1.6 4.1-3.6 6.2-2.3 2.4-3.4 5-4 9.6z" />
      <path d="M12 20V8.6M12 12.6l-2.6-2M12 15.4l2.6-2" />
    </Svg>
  );
}
/** Lá vàng (dùng cho lá vàng tâm thành, kho lá vàng). */
export function GoldLeaf({ size = 20, className = '' }) {
  return (
    <Svg size={size} className={className}>
      <defs>
        <linearGradient id="gl-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F6E3A6" />
          <stop offset="0.5" stopColor="#D9B45B" />
          <stop offset="1" stopColor="#B48E36" />
        </linearGradient>
      </defs>
      <path d="M12 2.8c4.2 3 6.6 7.2 6.6 11 0 3.6-2.8 7.4-6.6 7.4s-6.6-3.8-6.6-7.4c0-3.8 2.4-8 6.6-11z" fill="url(#gl-g)" stroke="#8F6E22" strokeWidth="0.9" strokeLinejoin="round" />
      <path d="M12 6.6v12.2" stroke="#FFF5CF" strokeWidth="0.9" strokeLinecap="round" fill="none" />
    </Svg>
  );
}
/** Lá vàng màu trắng kem – dùng trên nút vàng. */
export function LeafLight({ size = 20, className = '' }) {
  return (
    <Svg size={size} className={className} {...line} strokeWidth={1.4}>
      <path d="M12 3.2C7.2 6.6 5 10.2 5 13.4 5 16.6 8 20 12 20s7-3.4 7-6.6c0-3.2-2.2-6.8-7-10.8z" />
      <path d="M12 6v12M12 9.4l-2.6-2M12 13l-2.8-2.2M12 9.4l2.6-2M12 13l2.8-2.2" />
    </Svg>
  );
}
export function Sparkle({ size = 18, className = '', style }) {
  return (
    <Svg size={size} className={className} style={style}>
      <path d="M12 2c.7 5.6 4.4 9.3 10 10-5.6.7-9.3 4.4-10 10-.7-5.6-4.4-9.3-10-10 5.6-.7 9.3-4.4 10-10z" fill="#F4D77E" stroke="#B48E36" strokeWidth="0.7" strokeLinejoin="round" />
    </Svg>
  );
}
export function Burst({ size = 22, className = '', style }) {
  return (
    <Svg size={size} className={className} style={style}>
      <g stroke="#FBE7A6" strokeWidth="1.3" strokeLinecap="round">
        <path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9L4.9 19.1" />
      </g>
      <circle cx="12" cy="12" r="2.4" fill="#FFFBEA" />
    </Svg>
  );
}
