// Rung nhẹ (haptic) trên điện thoại; trên máy tính không có gì xảy ra.
export function vibrate(pattern = 12) {
  try {
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      navigator.vibrate(pattern);
    }
  } catch (e) {
    /* bỏ qua */
  }
}
