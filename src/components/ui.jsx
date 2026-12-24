import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, X } from 'lucide-react';
import { back } from '../lib/router';
import { registerBack } from '../lib/back';

/**
 * Vòng tròn tiến trình.
 * @param track  màu vòng nền
 * @param bar    màu vòng tiến trình
 */
export function ProgressRing({ value, max = 100, size = 64, stroke = 5, track = '#EFE9E1', bar, children, className = '', linecap = 'round' }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const pct = max > 0 ? Math.min(Math.max(value, 0) / max, 1) : 0;
  return (
    <div className={`relative shrink-0 ${className}`} style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90" aria-hidden="true">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={track} strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={bar || 'var(--gold)'}
          strokeWidth={stroke}
          strokeLinecap={linecap}
          strokeDasharray={c}
          strokeDashoffset={c * (1 - pct)}
          style={{ transition: 'stroke-dashoffset 0.3s ease-out' }}
        />
        {/* chưa có tiến độ: một chấm tròn nhỏ ở đỉnh vòng (như ảnh mẫu). SVG bị xoay -90° nên đỉnh là mép phải. */}
        {pct <= 0 && <circle cx={size - stroke / 2 - 0.5} cy={size / 2} r={stroke * 0.78} fill={bar || 'var(--gold)'} />}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">{children}</div>
    </div>
  );
}

/** Hộp thoại nằm trong khung ứng dụng. */
export function Modal({ open, onClose, title, children, footer, maxW = 'max-w-[340px]' }) {
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', onKey);
    const off = registerBack(() => onClose?.());
    return () => {
      window.removeEventListener('keydown', onKey);
      off();
    };
  }, [open, onClose]);
  if (!open) return null;
  return createPortal(
    <div className="pointer-events-auto absolute inset-0 z-50 flex items-center justify-center p-6" role="dialog" aria-modal="true">
      <div className="absolute inset-0 animate-fade-in" style={{ background: 'var(--scrim)' }} onClick={onClose} />
      <div className={`card relative flex max-h-full w-full ${maxW} animate-pop-in flex-col p-5`} style={{ background: 'var(--card)' }}>
        <button
          type="button"
          onClick={onClose}
          aria-label="Đóng"
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full text-muted transition hover:bg-gold/10 active:scale-95"
        >
          <X size={18} />
        </button>
        {title && <h3 className="serif pr-8 text-center text-[19px] font-bold leading-snug text-title">{title}</h3>}
        <div className="no-scrollbar mt-3 min-h-0 overflow-y-auto">{children}</div>
        {footer && <div className="mt-4">{footer}</div>}
      </div>
    </div>,
    document.getElementById('app-overlay') || document.body
  );
}

/** Thanh tiêu đề cho màn hình con (Đọc kinh, Dát vàng, Quét lá) – đúng bố cục ảnh mẫu 2. */
export function SubHeader({ title, subtitle, right, onBack = () => back() }) {
  return (
    <header className="relative z-10 flex h-[64px] shrink-0 items-start px-2 pt-[4px]">
      <button
        type="button"
        onClick={onBack}
        aria-label="Quay lại"
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[#4a3b32] transition hover:bg-gold/10 active:scale-95 dark:text-wood"
      >
        <ChevronLeft size={26} strokeWidth={1.7} />
      </button>
      <div className="min-w-0 flex-1 text-center">
        <h1 className="serif truncate text-[19px] font-bold leading-[1.25] text-title">{title}</h1>
      </div>
      <div className="flex h-11 w-11 shrink-0 items-center justify-center">{right}</div>
      {subtitle && <p className="absolute inset-x-3 bottom-[9px] truncate text-center text-[13px] leading-tight text-[#4a4642] dark:text-sub">{subtitle}</p>}
    </header>
  );
}

export function SectionTitle({ children, right, className = '' }) {
  return (
    <div className={`mb-2.5 flex items-center justify-between px-0.5 ${className}`}>
      <h2 className="text-[16px] font-semibold text-title">{children}</h2>
      {right}
    </div>
  );
}

/** Định dạng số có dấu phẩy: 1080 → "1,080". */
export const fmt = (n) => Number(n || 0).toLocaleString('en-US');

/** Định dạng giây → "04:32". */
export const mmss = (s) => {
  const t = Math.max(0, Math.floor(s));
  return `${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`;
};

/** Nhãn đầu màn hình: chữ vàng nhỏ, tiêu đề serif đậm, dòng phụ. */
export function ScreenHeading({ label, title, subtitle, center = true }) {
  return (
    <div className={`pt-[30px] ${center ? 'text-center' : ''}`}>
      <p className="text-[13.5px] font-extrabold uppercase tracking-[0.11em] text-[#a07f36]">{label}</p>
      <h1 className="serif mt-[7px] text-[24px] font-bold leading-[1.2] text-title">{title}</h1>
      {subtitle && <p className="mt-[9px] text-[15.5px] leading-tight text-[#4a4642] dark:text-sub">{subtitle}</p>}
    </div>
  );
}

/** Nút chữ nổi bật. */
export function TextButton({ onClick, children, className = '' }) {
  return (
    <button type="button" onClick={onClick} className={`text-[14px] text-sub transition hover:text-wood active:scale-95 ${className}`}>
      {children}
    </button>
  );
}
