// Bộ icon nét mảnh tự vẽ cho những hình không có sẵn trong Lucide (chắp tay niệm Phật, tọa thiền, mõ, lá bồ đề…).
const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
};

export function PrayIcon({ size = 24, className = '' }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} {...base} aria-hidden="true">
      <path d="M12 3.2c-1.1 1.6-2.5 4-4 6.7-1.3 2.3-2.6 4.3-2.6 6.6 0 2.9 2.9 4.3 6.6 4.3s6.6-1.4 6.6-4.3c0-2.3-1.3-4.3-2.6-6.6-1.5-2.7-2.9-5.1-4-6.7z" />
      <path d="M12 3.6v17" />
      <path d="M9.2 10.2l-.2 4.2M14.8 10.2l.2 4.2" />
    </svg>
  );
}

export function MeditateIcon({ size = 24, className = '' }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} {...base} aria-hidden="true">
      <circle cx="12" cy="5.4" r="1.9" />
      <path d="M12 8.9v5.4" />
      <path d="M12 9.4c-2.1.6-3.5 2.5-3.9 4.8M12 9.4c2.1.6 3.5 2.5 3.9 4.8" />
      <path d="M8.1 14.6c-2.3.6-3.6 1.7-4 3.2 2.2 1 5.1 1.5 7.9 1.5s5.7-.5 7.9-1.5c-.4-1.5-1.7-2.6-4-3.2" />
    </svg>
  );
}

export function MokugyoIcon({ size = 24, className = '' }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} {...base} aria-hidden="true">
      <path d="M4 17.2c0-3.9 3.6-6.7 8-6.7s8 2.8 8 6.7" />
      <path d="M3.6 17.2h16.8" />
      <path d="M8.3 12.4c.9-1.1 2.2-1.7 3.7-1.7s2.8.6 3.7 1.7" />
      <path d="M10.6 8.6c-.3-1.6.6-2.9 2.2-3.4" />
    </svg>
  );
}

/** Lá bồ đề (hình tim kéo dài, có gân lá). */
export function BodhiLeaf({ size = 24, className = '' }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} {...base} aria-hidden="true">
      <path d="M12 21c-.6-4.6-1.7-7.2-4-9.6C6 9.3 4.6 7.4 4.4 5.2 8 5.3 10.6 6.6 12 9c1.4-2.4 4-3.7 7.6-3.8-.2 2.2-1.6 4.1-3.6 6.2-2.3 2.4-3.4 5-4 9.6z" />
      <path d="M12 20V8.6M12 12.6l-2.6-2M12 15.4l2.6-2" />
    </svg>
  );
}

/** Lá vàng hình thoi nhỏ (dùng cho lá vàng tâm thành). */
export function GoldLeaf({ size = 20, className = '' }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} aria-hidden="true">
      <defs>
        <linearGradient id="gl-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F6E3A6" />
          <stop offset="0.5" stopColor="#D9B45B" />
          <stop offset="1" stopColor="#B48E36" />
        </linearGradient>
      </defs>
      <path d="M12 2.8c4.2 3 6.6 7.2 6.6 11 0 3.6-2.8 7.4-6.6 7.4s-6.6-3.8-6.6-7.4c0-3.8 2.4-8 6.6-11z" fill="url(#gl-g)" stroke="#8F6E22" strokeWidth="0.9" strokeLinejoin="round" />
      <path d="M12 6.6v12.2" stroke="#FFF5CF" strokeWidth="0.9" strokeLinecap="round" fill="none" />
    </svg>
  );
}

/** Chùm sao lấp lánh 4 cánh. */
export function Sparkle({ size = 18, className = '', style }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} style={style} aria-hidden="true">
      <path d="M12 2c.7 5.6 4.4 9.3 10 10-5.6.7-9.3 4.4-10 10-.7-5.6-4.4-9.3-10-10 5.6-.7 9.3-4.4 10-10z" fill="#F4D77E" stroke="#B48E36" strokeWidth="0.7" strokeLinejoin="round" />
    </svg>
  );
}

/** Ngôi sao lấp lánh nhiều tia cho hiệu ứng dát vàng. */
export function Burst({ size = 22, className = '', style }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} style={style} aria-hidden="true">
      <g stroke="#FBE7A6" strokeWidth="1.3" strokeLinecap="round">
        <path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9L4.9 19.1" />
      </g>
      <circle cx="12" cy="12" r="2.4" fill="#FFFBEA" />
    </svg>
  );
}
