import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, X } from 'lucide-react';
import { back } from '../lib/router';
import { registerBack } from '../lib/back';

/** Vòng tròn tiến trình vàng. */
export function ProgressRing({ value, max = 100, size = 64, stroke = 5, children, className = '' }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const pct = max > 0 ? Math.min(Math.max(value, 0) / max, 1) : 0;
  return (
    <div className={`relative shrink-0 ${className}`} style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="progress-ring -rotate-90" aria-hidden="true">
        <circle className="track" cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth={stroke} />
        <circle
          className="bar"
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          strokeWidth={stroke}
          strokeDasharray={c}
          strokeDashoffset={c * (1 - pct)}
        />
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
        {title && (
          <h3 className="serif pr-8 text-center text-[18px] font-semibold leading-snug text-wood">{title}</h3>
        )}
        <div className="no-scrollbar mt-3 min-h-0 overflow-y-auto">{children}</div>
        {footer && <div className="mt-4">{footer}</div>}
      </div>
    </div>,
    document.getElementById('app-overlay') || document.body
  );
}

/** Thanh tiêu đề cho màn hình con (Đọc kinh, Dát vàng, Quét lá). */
export function SubHeader({ title, subtitle, right, onBack = () => back(), accent = false }) {
  return (
    <header className="relative z-10 shrink-0 px-2 pb-2 pt-1">
      <div className="flex items-start gap-1">
        <button
          type="button"
          onClick={onBack}
          aria-label="Quay lại"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-wood transition hover:bg-gold/10 active:scale-95"
        >
          <ChevronLeft size={22} />
        </button>
        <div className="min-w-0 flex-1 pt-0.5 text-center">
          <h1 className="serif truncate text-[19px] font-bold leading-tight text-wood">{title}</h1>
          {subtitle && <p className="mt-0.5 truncate text-[11.5px] text-muted">{subtitle}</p>}
        </div>
        <div className="flex h-10 w-10 shrink-0 items-center justify-center">{right}</div>
      </div>
    </header>
  );
}

/** Tiêu đề mục nhỏ. */
export function SectionTitle({ children, right, className = '' }) {
  return (
    <div className={`mb-2 flex items-center justify-between px-0.5 ${className}`}>
      <h2 className="text-[14px] font-semibold text-wood">{children}</h2>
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

/** Nút tròn bọc icon. */
export function IconButton({ label, onClick, children, badge = false, className = '' }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className={`relative flex h-10 w-10 items-center justify-center rounded-full border border-line bg-card text-wood shadow-[0_1px_3px_var(--shadow)] transition hover:bg-gold/10 active:scale-95 ${className}`}
    >
      {children}
      {badge && <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-card bg-[#d9534f]" />}
    </button>
  );
}
