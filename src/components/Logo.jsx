// Logo & họa tiết sen.
// Logo chính là hình người dùng cung cấp (assets/logo-nguon.png → public/logo/*.png, xử lý bởi scripts/make-logo.mjs).

/** Huy hiệu logo (đĩa sen vàng) – dùng ở Header. */
export function LogoMark({ size = 40, className = '', ring = true }) {
  return (
    <img
      src={`${import.meta.env.BASE_URL}logo/emblem.png`}
      width={size}
      height={size}
      alt="Tịnh Liên Bồ Đề"
      draggable={false}
      className={`shrink-0 select-none ${ring ? 'rounded-full ring-1 ring-[#8a6d3a]/35' : ''} ${className}`}
      style={{ width: size, height: size }}
    />
  );
}

const petal = (angle, scale, fill, stroke, sw = 1.2) => (
  <path
    d="M0 0C-11 -14 -11 -40 0 -54C11 -40 11 -14 0 0Z"
    fill={fill}
    stroke={stroke}
    strokeWidth={sw}
    strokeLinejoin="round"
    transform={`translate(60 86) rotate(${angle}) scale(${scale})`}
  />
);

/** Đóa sen hồng nét mềm – họa tiết trên thẻ "Lời Phật Dạy Hôm Nay" và nền trang. */
export function Lotus({ className = '', style }) {
  return (
    <svg viewBox="0 0 120 120" className={className} style={style} aria-hidden="true">
      <path d="M60 86c0 10 1 20 4 30" fill="none" stroke="#C8A252" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M62 104c8-6 16-7 24-4-6 8-15 10-24 4z" fill="#D9B765" opacity="0.9" />
      {[-72, 72].map((a) => petal(a, 1, '#FBE3E6', '#EFB9C3'))}
      {[-44, 44].map((a) => petal(a, 1.02, '#F9D8DD', '#ECADB9'))}
      {[-26, 26].map((a) => petal(a, 0.84, '#F7CDD5', '#E8A1AF'))}
      {[-11, 11].map((a) => petal(a, 0.78, '#F4C1CB', '#E397A7'))}
      {petal(0, 0.9, '#F1B5C2', '#DF8D9F')}
      <path d="M60 86c-12 6-26 6-38-2M60 86c12 6 26 6 38-2" fill="none" stroke="#D9B765" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}
