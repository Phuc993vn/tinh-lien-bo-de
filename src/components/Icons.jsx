// Bộ icon tự vẽ theo đúng kiểu trong ảnh mẫu: icon đầy (dùng ở Quick Access, tab đang chọn) và icon nét mảnh.
// Mỗi icon được vẽ lấp đầy khung nhìn của chính nó, nên `size` là chiều rộng (px) của hình icon như trong ảnh mẫu.
const line = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.4,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
};
/** `viewBox` ôm sát hình icon; chiều cao theo đúng tỉ lệ của hình. */
const Svg = ({ size = 24, className = '', children, viewBox = '0 0 24 24', ...rest }) => {
  const [x, y, w, h] = viewBox.split(' ').map(Number);
  const height = (size * h) / w;
  return (
    <svg viewBox={viewBox} width={size} height={height} className={className} aria-hidden="true" {...rest}>
      {children}
    </svg>
  );
};

/** Lật đường theo trục dọc x = axis (lấy nửa phải của biểu tượng đối xứng). */
const mirrorX = (d, axis) =>
  d.replace(/-?\d*\.?\d+/g, (n, off) => {
    // toạ độ x, y xen kẽ nhau sau mỗi chữ lệnh; chỉ lật các số đứng ở vị trí x
    const before = d.slice(0, off).replace(/[^A-Za-z]/g, '');
    const cmd = before.slice(-1);
    if (cmd === 'Z') return n;
    const seg = d.slice(d.lastIndexOf(cmd, off) + 1, off);
    const nums = seg.match(/-?\d*\.?\d+/g) || [];
    return nums.length % 2 === 0 ? String(+(2 * axis - Number(n)).toFixed(2)) : n;
  });

// ---------- Hai bàn tay chắp (Niệm Phật) ----------
// Ngón trỏ chụm ở đỉnh, hai bàn tay hướng xuống dưới và xoè hai cánh ở đáy – đúng dáng icon trong ảnh mẫu.
const PRAY_L = 'M9.9 1.6C9.1 3.3 7.9 5.7 7.1 8C6.7 9.6 6.6 11.5 6.7 13.5C6.7 15.3 6.3 16.5 5.4 17.2C4.3 17.9 3 18.4 1.9 18.9C0.7 19.4 0.6 20.6 1.1 21.5C1.5 22.3 2.7 22.9 4 22.9C6.5 22.9 9.5 21.7 10.5 19.8C10.7 19.3 10.8 18.8 10.8 17.6L10.9 2.6C10.9 1.8 10.3 1.5 9.9 1.6Z';
const PRAY_R = mirrorX(PRAY_L, 12);
const PRAY_FINGER_L = 'M9.3 8.6C9.1 9.8 8.9 11 8.8 12.3';
const PRAY_FINGER_R = mirrorX(PRAY_FINGER_L, 12);
const PRAY_BOX = '0.6 1.6 22.8 21.6';
export const PrayIcon = ({ size, className }) => (
  <Svg size={size} className={className} viewBox={PRAY_BOX} {...line}>
    <path d={PRAY_L} />
    <path d={PRAY_R} />
    <path d={PRAY_FINGER_L} strokeWidth={1} />
    <path d={PRAY_FINGER_R} strokeWidth={1} />
  </Svg>
);
export const PrayFill = ({ size, className }) => (
  <Svg size={size} className={className} viewBox={PRAY_BOX}>
    <path d={PRAY_L} fill="currentColor" />
    <path d={PRAY_R} fill="currentColor" />
    <path d={PRAY_FINGER_L} fill="none" stroke="#fff" strokeWidth={0.65} strokeLinecap="round" />
    <path d={PRAY_FINGER_R} fill="none" stroke="#fff" strokeWidth={0.65} strokeLinecap="round" />
  </Svg>
);

// ---------- Người tọa thiền (Thiền Định) ----------
// Đầu tròn; thân như mái chùa – vai hẹp, hai bên xéo ra tới bàn tay đặt trên gối, dưới cùng là đế hai chân xếp bằng.
// Nét trắng tách cẳng tay (đặt trên gối) và đế chân khỏi thân – đúng dáng icon trong ảnh mẫu.
const MEDITATE_BODY =
  'M11.75 8.8C10.6 8.8 9.7 9.2 9.1 9.9C8.2 11 7.6 12.5 6.6 13.8C5.5 15.1 4.1 16 3.2 16.9C2.1 17.7 2.1 18.8 2.9 19.6C3.5 20.2 3.9 20.7 3.9 21.5C3.9 22.8 4.6 23.4 6 23.4L17.5 23.4C18.9 23.4 19.6 22.8 19.6 21.5C19.6 20.7 20 20.2 20.6 19.6C21.4 18.8 21.4 17.7 20.3 16.9C19.4 16 18 15.1 16.9 13.8C15.9 12.5 15.3 11 14.4 9.9C13.8 9.2 12.9 8.8 11.75 8.8Z';
const MEDITATE_ARM_L = 'M8.2 16.5L7.7 19.4';
const MEDITATE_TOP_L = 'M4.6 16.3C5.8 16.1 7.2 16.1 8.6 16.4';
const MEDITATE_BASE_L = 'M3.4 19.55C4.5 19.4 5.9 19.4 7.3 19.55';
const MEDITATE_LINES = [MEDITATE_ARM_L, MEDITATE_TOP_L, MEDITATE_BASE_L].map((d) => `${d} ${mirrorX(d, 11.75)}`).join('');
const MEDITATE_BOX = '1.9 1.9 20.2 22';
export const MeditateIcon = ({ size, className }) => (
  <Svg size={size} className={className} viewBox={MEDITATE_BOX} {...line}>
    <circle cx="11.75" cy="5.4" r="2.5" />
    <path d={MEDITATE_BODY} />
    <path d={MEDITATE_LINES} strokeWidth={1} />
  </Svg>
);
export const MeditateFill = ({ size, className }) => (
  <Svg size={size} className={className} viewBox={MEDITATE_BOX}>
    <circle cx="11.75" cy="5.4" r="2.8" fill="currentColor" />
    <path d={MEDITATE_BODY} fill="currentColor" />
    <path d={MEDITATE_LINES} fill="none" stroke="#fff" strokeWidth={0.7} strokeLinecap="round" />
  </Svg>
);

// ---------- Nhà (Trang Chủ) ----------
const HOME = 'M12 .4L24 12.9V14.2L23.2 23.6H15.2V17.2A3.2 3.2 0 0 0 8.8 17.2V23.6H.8L0 14.2V12.9Z';
const HOME_BOX = '0 0 24 24';
export const HomeIcon = ({ size, className }) => (
  <Svg size={size} className={className} viewBox={HOME_BOX} {...line}>
    <path d={HOME} strokeWidth={1.5} />
  </Svg>
);
export const HomeFill = ({ size, className }) => (
  <Svg size={size} className={className} viewBox={HOME_BOX}>
    <path d={HOME} fill="currentColor" />
  </Svg>
);

// ---------- Sách mở (Tụng Kinh) ----------
// Hai trang sách uốn nhẹ, dưới có nét bìa sách lộ ra ở hai bên và ở đáy.
const BOOK_L = 'M2.7 5.1C3.9 4.1 5.9 3.6 8 3.6C9.4 3.6 10.6 4.1 11.4 5L11.4 18.8C9.6 17.9 5.7 17.3 2.7 17.3Z';
const BOOK_R = mirrorX(BOOK_L, 12.05);
const BOOK_COVER = 'M1.2 7.3V20.5H10.3M22.9 7.3V20.5H13.8';
const BOOK_BOX = '0.5 2.9 23 18.3';
export const BookIcon = ({ size, className }) => (
  <Svg size={size} className={className} viewBox={BOOK_BOX} {...line}>
    <path d="M11.4 5C10.6 4.1 9.4 3.6 8 3.6C5.9 3.6 3.9 4.1 2.7 5.1L2.7 17.3C5.7 17.3 9.6 17.9 11.4 18.8Z" />
    <path d="M12.7 5C13.5 4.1 14.7 3.6 16.1 3.6C18.2 3.6 20.2 4.1 21.4 5.1L21.4 17.3C18.5 17.3 14.5 18 12.7 18.8Z" />
  </Svg>
);
export const BookFill = ({ size, className }) => (
  <Svg size={size} className={className} viewBox={BOOK_BOX}>
    <path d={BOOK_L} fill="currentColor" />
    <path d={BOOK_R} fill="currentColor" />
    <path d={BOOK_COVER} fill="none" stroke="currentColor" strokeWidth={1} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

// ---------- Lịch (Lịch Trai) ----------
const CAL_BOX = '1.3 1.3 21.6 22.8';
const CAL_RINGS = (
  <>
    <rect x="5.9" y="1.3" width="2.6" height="4.8" rx="1.3" fill="currentColor" />
    <rect x="15.7" y="1.3" width="2.6" height="4.8" rx="1.3" fill="currentColor" />
  </>
);
export const CalendarIcon = ({ size, className }) => (
  <Svg size={size} className={className} viewBox={CAL_BOX} {...line}>
    {CAL_RINGS}
    <rect x="1.3" y="3.4" width="21.6" height="20.6" rx="3" />
    <path d="M1.3 9.6h21.6" />
    <path d="M7.4 13.6h.01M12.1 13.6h.01M16.8 13.6h.01M7.4 18.2h.01M12.1 18.2h.01M16.8 18.2h.01" strokeWidth="2.2" />
  </Svg>
);
export const CalendarFill = ({ size, className }) => (
  <Svg size={size} className={className} viewBox={CAL_BOX}>
    {CAL_RINGS}
    <rect x="1.6" y="3.6" width="21" height="20.2" rx="2.8" fill="currentColor" />
    {/* ô trắng phía dưới tiêu đề, bên trong là các chấm ngày */}
    <path d="M3.6 9.3h17v9.6a2.6 2.6 0 0 1-2.6 2.6H6.2a2.6 2.6 0 0 1-2.6-2.6z" fill="#fff" />
    {[7.6, 12.1, 16.6].map((x) => [13, 17.9].map((y) => <circle key={x + '-' + y} cx={x} cy={y} r="1.15" fill="currentColor" />))}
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

// ---------- Icon đầy khác (màu vàng đồng) ----------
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
