// Thư viện widget dùng chung của bộ giao diện N2 (port của lib/widgets/ui.dart):
// thẻ bo góc 18 viền mảnh bóng mềm, nút CTA, chip pill, tiêu đề khối, vòng tiến độ, công tắc…
// Các widget này dùng kích thước CỐ ĐỊNH theo dp (giống bản Flutter, không nhân tỉ lệ màn).
import { useN2, Haptic } from './ds';
import { usePalette } from './palette';

export const SOFT_SHADOW = '0 4px 16px rgba(15,23,42,0.05)';

const pad = (p) => (typeof p === 'number' ? p : p);

/** Thẻ nội dung tiêu chuẩn — nền surface, viền mảnh, bóng mềm. */
export function AppCard({ onTap, padding = 14, radius = 18, color, borderColor, style, children, className = '' }) {
  const pal = usePalette();
  const body = (
    <div
      className={onTap ? `${className} n2-press` : className}
      role={onTap ? 'button' : undefined}
      tabIndex={onTap ? 0 : undefined}
      onClick={
        onTap
          ? (e) => {
              Haptic.light();
              onTap(e);
            }
          : undefined
      }
      style={{
        padding: pad(padding),
        backgroundColor: color || pal.surface,
        borderRadius: radius,
        border: `1px solid ${borderColor || pal.border}`,
        boxShadow: SOFT_SHADOW,
        boxSizing: 'border-box',
        ...style,
      }}
    >
      {children}
    </div>
  );
  return body;
}

/** Thẻ Hero lớn (bo 24, gradient đặc theo từng mẫu). */
export function HeroCard({ padding = '16px 18px', radius = 24, style, children }) {
  const pal = usePalette();
  return (
    <div style={{ padding, background: `linear-gradient(135deg, ${pal.heroA} 0%, ${pal.heroB} 100%)`, borderRadius: radius, border: `1px solid ${pal.border}`, boxShadow: SOFT_SHADOW, boxSizing: 'border-box', ...style }}>
      {children}
    </div>
  );
}

/** Nút CTA chính — nền primary, chữ trắng, bo 15. */
export function PrimaryButton({ onTap, children, height = 48, style, textStyle, disabled }) {
  const pal = usePalette();
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={() => {
        Haptic.light();
        onTap?.();
      }}
      className="n2-press"
      style={{ height, minHeight: height, backgroundColor: pal.primary, borderRadius: 15, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 18px', boxSizing: 'border-box', color: '#FFFFFF', fontSize: 14, fontWeight: 700, opacity: disabled ? 0.5 : 1, ...style }}
    >
      <span style={textStyle}>{children}</span>
    </button>
  );
}

/** Nút nền màu tuỳ chọn (kiểu PrimaryButton). */
export function SolidButton({ color, onTap, children, height = 54, style, textStyle }) {
  return <PrimaryButton onTap={onTap} height={height} style={{ backgroundColor: color, ...style }} textStyle={textStyle}>{children}</PrimaryButton>;
}

/** Nút phụ dạng ghost — nền surface, viền mảnh. */
export function GhostButton({ onTap, children, height = 48, style, textStyle }) {
  const pal = usePalette();
  return (
    <button
      type="button"
      onClick={() => {
        Haptic.light();
        onTap?.();
      }}
      className="n2-press"
      style={{ height, minHeight: height, backgroundColor: pal.surface, border: `1px solid ${pal.border}`, borderRadius: 15, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 18px', boxSizing: 'border-box', color: pal.primaryDark, fontSize: 13.5, fontWeight: 700, ...style }}
    >
      <span style={textStyle}>{children}</span>
    </button>
  );
}

/** Badge full pill — nền tint, chữ primaryDark; `leading` = minh họa nhỏ thay icon. */
export function BadgePill({ text, leading, style }) {
  const pal = usePalette();
  return (
    <div style={{ display: 'inline-flex', flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start', padding: '4px 11px', backgroundColor: pal.primaryTint, borderRadius: 999, border: `1px solid ${pal.border}`, ...style }}>
      {leading && <div style={{ marginRight: 4, display: 'flex' }}>{leading}</div>}
      <span style={{ fontSize: 9.5, fontWeight: 700, letterSpacing: 1.1, color: pal.primaryDark }}>{text}</span>
    </div>
  );
}

/** Chip lọc dạng pill — chọn: nền primary chữ trắng; thường: nền surface chữ phụ. */
export function PillChip({ label, selected, onTap, locked, style }) {
  const pal = usePalette();
  return (
    <button
      type="button"
      onClick={onTap}
      style={{
        padding: '7px 13px',
        backgroundColor: selected ? pal.primary : pal.surface,
        borderRadius: 999,
        border: `${selected ? 1.4 : 1}px solid ${selected ? pal.primary : pal.border}`,
        display: 'inline-flex',
        flexDirection: 'row',
        alignItems: 'center',
        flexShrink: 0,
        boxSizing: 'border-box',
        color: selected ? '#FFFFFF' : pal.textSecondary,
        fontSize: 11.5,
        fontWeight: 600,
        lineHeight: 1.2,
        whiteSpace: 'nowrap',
        ...style,
      }}
    >
      {locked && <span style={{ width: 11, height: 11, borderRadius: 3, border: `1.5px solid currentColor`, marginRight: 4, boxSizing: 'border-box' }} />}
      {label}
    </button>
  );
}

/** Hàng chip cuộn ngang (chiều cao 36, cách nhau 8). */
export function ChipRow({ children, style }) {
  return (
    <div className="n2-row" style={{ height: 36, alignItems: 'center', ...style }}>
      {children.map((c, i) => (
        <div key={i} style={{ marginRight: i === children.length - 1 ? 0 : 8, display: 'flex', alignItems: 'center', flexShrink: 0 }}>
          {c}
        </div>
      ))}
    </div>
  );
}

/** Tiêu đề khối (H2 18 SemiBold). */
export function SectionHeader({ title, actionLabel, onAction, style }) {
  const pal = usePalette();
  return (
    <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', padding: '20px 0 10px', ...style }}>
      <div style={{ flex: 1, fontSize: 18, fontWeight: 700, color: pal.textPrimary }}>{title}</div>
      {actionLabel && (
        <button type="button" onClick={onAction} style={{ fontSize: 12, fontWeight: 600, color: pal.primary, padding: '4px 0 4px 12px' }}>
          {actionLabel}
        </button>
      )}
    </div>
  );
}

/** Ô thống kê — số lớn màu primary + nhãn nhỏ. */
export function StatTile({ value, label, style }) {
  const pal = usePalette();
  return (
    <div style={{ padding: '14px 0', backgroundColor: pal.surface, borderRadius: 18, border: `1px solid ${pal.border}`, boxShadow: SOFT_SHADOW, display: 'flex', flexDirection: 'column', alignItems: 'center', ...style }}>
      <div style={{ fontSize: 22, fontWeight: 800, color: pal.primary }}>{value}</div>
      <div style={{ fontSize: 11.5, fontWeight: 600, color: pal.textSecondary, marginTop: 2 }}>{label}</div>
    </div>
  );
}

/** Vòng tiến độ mảnh 6px — track riêng từng mẫu; `value` = số hiển thị ở giữa (node) hoặc số. */
export function ProgressRing({ value, target, size = 58, stroke = 6, children, style }) {
  const pal = usePalette();
  const v = target > 0 ? Math.max(0, Math.min(1, value / target)) : 0;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  return (
    <div style={{ width: size, height: size, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, ...style }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ position: 'absolute', inset: 0, transform: 'rotate(-90deg)' }} aria-hidden="true">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={pal.ringTrack} strokeWidth={stroke} />
        {v > 0 && <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={pal.primary} strokeWidth={stroke} strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - v)} />}
      </svg>
      {children != null && (typeof children === 'number' || typeof children === 'string' ? <span style={{ fontSize: 16, fontWeight: 800, color: pal.textPrimary }}>{children}</span> : children)}
    </div>
  );
}

/**
 * Công tắc kiểu Material 3. Bản N2 đặt Switch (60×40) trong FittedBox 44×26 → hình hiển thị
 * rộng 39 × cao 26: rãnh 52×32, núm 24 (bật) / 16 (tắt) thu về 65%.
 */
export function Switch({ value, onChanged, scale = 0.65 }) {
  const pal = usePalette();
  const k = scale;
  const trackW = 52 * k;
  const trackH = 32 * k;
  return (
    <div
      role="switch"
      aria-checked={value}
      tabIndex={0}
      onClick={() => onChanged?.(!value)}
      style={{ width: 44, height: 26, position: 'relative', cursor: 'pointer', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
    >
      <div
        style={{
          width: trackW,
          height: trackH,
          borderRadius: 16 * k,
          backgroundColor: value ? pal.primary : pal.surface,
          border: `${2 * k}px solid ${value ? 'transparent' : pal.textSecondary}`,
          boxSizing: 'border-box',
          position: 'relative',
          transition: 'background-color .2s, border-color .2s',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: value ? 4 * k : 8 * k,
            left: value ? 24 * k : 6 * k,
            width: (value ? 24 : 16) * k,
            height: (value ? 24 : 16) * k,
            borderRadius: 999,
            backgroundColor: value ? pal.surface : pal.textSecondary,
            border: value ? 0 : undefined,
            boxShadow: value ? '0 1px 3px rgba(0,0,0,0.3)' : 'none',
            transition: 'left .2s ease-out, top .2s ease-out, width .2s, height .2s, background-color .2s',
          }}
        />
      </div>
    </div>
  );
}

/** Hàng cài đặt dạng list — icon tròn tint + tiêu đề + công tắt. */
export function AppSwitchRow({ leading, title, value, onChanged, style }) {
  const pal = usePalette();
  return (
    <div style={{ backgroundColor: pal.surface, borderRadius: 18, border: `1px solid ${pal.border}`, boxShadow: SOFT_SHADOW, padding: '6px 14px', display: 'flex', flexDirection: 'row', alignItems: 'center', ...style }}>
      {leading && <div style={{ marginRight: 12, display: 'flex' }}>{leading}</div>}
      <div style={{ flex: 1, fontSize: 14, fontWeight: 600, color: pal.textPrimary }}>{title}</div>
      <Switch value={value} onChanged={onChanged} />
    </div>
  );
}

/** Tile danh sách: icon tròn + tiêu đề + phụ đề + mũi tên. */
export function AppTile({ leading, title, subtitle, onTap, trailing, style }) {
  const pal = usePalette();
  return (
    <div
      role={onTap ? 'button' : undefined}
      tabIndex={onTap ? 0 : undefined}
      onClick={() => {
        if (!onTap) return;
        Haptic.light();
        onTap();
      }}
      style={{ backgroundColor: pal.surface, borderRadius: 18, border: `1px solid ${pal.border}`, boxShadow: SOFT_SHADOW, padding: '10px 14px', display: 'flex', flexDirection: 'row', alignItems: 'center', cursor: onTap ? 'pointer' : 'default', ...style }}
    >
      {leading && <div style={{ marginRight: 12, display: 'flex' }}>{leading}</div>}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 14.5, fontWeight: 700, color: pal.textPrimary }}>{title}</div>
        {subtitle && <div style={{ fontSize: 11.5, color: pal.textSecondary, marginTop: 2 }}>{subtitle}</div>}
      </div>
      <div style={{ display: 'flex', alignItems: 'center' }}>{trailing}</div>
    </div>
  );
}

/** Ô đầu trang con (nút quay lại + tiêu đề H1 21 ExtraBold + nút hành động). */
export function SubviewBar({ title, onBack, action, style }) {
  const pal = usePalette();
  return (
    <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', ...style }}>
      <button
        type="button"
        onClick={onBack}
        aria-label="Quay lại"
        style={{ width: 40, height: 40, borderRadius: 14, backgroundColor: pal.surface, border: `1px solid ${pal.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, padding: 0 }}
      >
        <svg viewBox="0 0 24 24" width={16} height={16} fill={pal.primaryDark} aria-hidden="true">
          <path d="M12.7 5.3a1 1 0 0 0-1.41 0l-6 6a1 1 0 0 0 0 1.41l6 6a1 1 0 0 0 1.41-1.41L7.41 12l5.29-5.29a1 1 0 0 0 0-1.41z" />
        </svg>
      </button>
      <div style={{ flex: 1, marginLeft: 12, fontSize: 21, fontWeight: 800, color: pal.textPrimary }}>{title}</div>
      {action}
    </div>
  );
}
