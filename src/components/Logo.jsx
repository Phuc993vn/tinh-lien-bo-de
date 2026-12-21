// Logo "Tịnh Liên Bồ Đề": đóa sen hồng trên đế sen vàng – vector gốc, tự thiết kế.
export function Lotus({ className = '', id = 'l' }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-p`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FBD3DC" />
          <stop offset="0.55" stopColor="#F0A9BC" />
          <stop offset="1" stopColor="#DE7F9A" />
        </linearGradient>
        <linearGradient id={`${id}-p2`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F7C0CD" />
          <stop offset="1" stopColor="#D9748F" />
        </linearGradient>
        <linearGradient id={`${id}-g`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#E8CF8A" />
          <stop offset="0.5" stopColor="#C8A252" />
          <stop offset="1" stopColor="#A98434" />
        </linearGradient>
      </defs>
      {/* đế sen vàng */}
      <path
        d="M32 46.5C23.5 46.5 13.6 43.4 7 35.5c3.6 13.4 13 19.2 25 19.2s21.4-5.8 25-19.2c-6.6 7.9-16.5 11-25 11z"
        fill={`url(#${id}-g)`}
      />
      <path d="M14 44.5c4.6 3.6 11 6.2 18 6.2s13.4-2.6 18-6.2" fill="none" stroke="#FFF4D6" strokeOpacity="0.55" strokeWidth="1.1" strokeLinecap="round" />
      {/* cánh ngoài */}
      <path d="M31 46C22.6 45.2 13.6 40.6 9.6 30.4c9.2.2 17.6 5 21.4 15.6z" fill={`url(#${id}-p2)`} />
      <path d="M33 46c8.4-.8 17.4-5.4 21.4-15.6-9.2.2-17.6 5-21.4 15.6z" fill={`url(#${id}-p2)`} />
      {/* cánh trong */}
      <path d="M32 47c-7.6-3.4-13.4-10.6-13.2-22.6 7.8 3.8 12.2 11.4 13.2 22.6z" fill={`url(#${id}-p)`} />
      <path d="M32 47c7.6-3.4 13.4-10.6 13.2-22.6-7.8 3.8-12.2 11.4-13.2 22.6z" fill={`url(#${id}-p)`} />
      {/* cánh giữa */}
      <path d="M32 48c-6.2-7.2-7.2-20.6 0-35.2 7.2 14.6 6.2 28 0 35.2z" fill={`url(#${id}-p)`} />
      <g fill="none" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="0.9" strokeLinecap="round">
        <path d="M32 45.5V22" />
        <path d="M30.6 44.2c-3.4-3.6-5.8-8.6-6.2-15" />
        <path d="M33.4 44.2c3.4-3.6 5.8-8.6 6.2-15" />
      </g>
      <circle cx="32" cy="20.5" r="1.3" fill="#FFF7E6" fillOpacity="0.9" />
    </svg>
  );
}

/** Biểu tượng tròn: nền kem, viền vàng mảnh, đóa sen ở giữa. */
export function LogoMark({ size = 36, className = '', ring = true }) {
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} className={className} aria-label="Logo Tịnh Liên Bồ Đề" role="img">
      <defs>
        <radialGradient id="lm-bg" cx="50%" cy="38%" r="70%">
          <stop offset="0" stopColor="#FFFDF8" />
          <stop offset="1" stopColor="#F6EDDC" />
        </radialGradient>
      </defs>
      <circle cx="32" cy="32" r="31" fill="url(#lm-bg)" />
      {ring && <circle cx="32" cy="32" r="29.6" fill="none" stroke="#C8A252" strokeWidth="1.2" strokeOpacity="0.85" />}
      <g transform="translate(6.4 6.2) scale(0.9)">
        <Lotus id="lm" />
      </g>
    </svg>
  );
}
