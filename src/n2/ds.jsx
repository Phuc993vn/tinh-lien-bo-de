// Thước đo thiết kế của bộ giao diện N2 (đo từ mockup vẽ cho màn hình rộng 390).
// Mọi kích thước trong mockup được quy sang dp theo chuẩn màn 390, rồi nhân tỉ lệ màn hình thật
// (giống DS.s / .dx(context) / dtext() trong bản Flutter):
//   const n2 = useN2();
//   n2.dx(21.4)        kích thước thiết kế (dp)  → px màn hình thật
//   n2.m1(27)          27px của mockup Mẫu 1     → px màn hình thật (tương tự m2(), m3())
//   n2.t(15, {...})    kiểu chữ Be Vietnam Pro cỡ 15dp (tự nhân tỉ lệ)
import { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';

export const FONT_UI = 'Be Vietnam Pro';
export const FONT_VERSE = 'Cormorant Garamond';
/** Hệ số px mockup → dp (chuẩn màn 390) theo từng mẫu. */
export const K = { 1: 390 / 493, 2: 390 / 492, 3: 390 / 514 };

/** Đọc khoảng an toàn (thanh trạng thái / vệt nút Home) qua CSS env(). */
export function readInsets() {
  const probe = document.createElement('div');
  probe.style.cssText = 'position:fixed;visibility:hidden;pointer-events:none;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px);';
  document.body.appendChild(probe);
  const cs = getComputedStyle(probe);
  const out = { top: parseFloat(cs.paddingTop) || 0, bottom: parseFloat(cs.paddingBottom) || 0 };
  probe.remove();
  return out;
}

/** Kiểu chữ Be Vietnam Pro; `size` tính bằng dp thiết kế. */
export function textStyle(s, size, { color, weight = 400, height, letterSpacing = 0, align, italic, family = FONT_UI, maxLines, overflow, ...rest } = {}) {
  const st = {
    fontFamily: `'${family}', system-ui, sans-serif`,
    fontSize: size * s,
    fontWeight: weight,
    color,
    lineHeight: height,
    letterSpacing: letterSpacing * s,
    textAlign: align,
    ...rest,
  };
  if (italic) st.fontStyle = 'italic';
  // maxLines của Flutter → kẹp thành số dòng
  if (maxLines === 1) {
    st.whiteSpace = 'nowrap';
    st.overflow = 'hidden';
    st.textOverflow = overflow === 'fade' ? 'ellipsis' : 'clip';
  } else if (maxLines > 1) {
    st.display = '-webkit-box';
    st.WebkitLineClamp = maxLines;
    st.WebkitBoxOrient = 'vertical';
    st.overflow = 'hidden';
  }
  return st;
}

export function makeN2(width, top = 0, bottom = 0) {
  const s = width / 390;
  const m = (mau) => (px) => px * K[mau] * s;
  return {
    s,
    width,
    top,
    bottom,
    k: K,
    dx: (n) => n * s,
    m1: m(1),
    m2: m(2),
    m3: m(3),
    t: (size, o) => textStyle(s, size, o),
    /** Chữ có cỡ ghi bằng px mockup của mẫu `mau`. */
    tp: (mau, px, o) => textStyle(s, px * K[mau], o),
  };
}

const Ctx = createContext(makeN2(390));

/**
 * Cung cấp thước đo cho một vùng: tỉ lệ = chiều rộng vùng đó / 390.
 * Bọc quanh toàn bộ nội dung app (bên trong khung điện thoại hoặc toàn màn hình).
 */
export function DesignProvider({ children }) {
  const ref = useRef(null);
  const [width, setWidth] = useState(390);
  const [insets, setInsets] = useState({ top: 0, bottom: 0 });
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const upd = () => {
      setWidth(el.clientWidth || 390);
      const forced = window.__N2_INSETS__;
      setInsets(forced ? { top: forced.top || 0, bottom: forced.bottom || 0 } : readInsets());
    };
    upd();
    const ro = typeof ResizeObserver === 'function' ? new ResizeObserver(upd) : null;
    ro?.observe(el);
    window.addEventListener('resize', upd);
    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', upd);
    };
  }, []);
  const value = useMemo(() => makeN2(width, insets.top, insets.bottom), [width, insets.top, insets.bottom]);
  return (
    <Ctx.Provider value={value}>
      <div ref={ref} className="n2 flex h-full min-h-0 w-full flex-col">
        {children}
      </div>
    </Ctx.Provider>
  );
}

export const useN2 = () => useContext(Ctx);

/** Rung phản hồi (theo cài đặt của Cá nhân). */
export const Haptic = {
  on: true,
  light() {
    if (this.on && typeof navigator !== 'undefined' && navigator.vibrate) navigator.vibrate(8);
  },
  selection() {
    if (this.on && typeof navigator !== 'undefined' && navigator.vibrate) navigator.vibrate(5);
  },
};
