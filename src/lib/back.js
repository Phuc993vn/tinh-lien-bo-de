// Sổ đăng ký xử lý nút Back (Android): hộp thoại mở trước sẽ được đóng trước khi quay lại màn hình.
const stack = [];

export function registerBack(fn) {
  stack.push(fn);
  return () => {
    const i = stack.indexOf(fn);
    if (i !== -1) stack.splice(i, 1);
  };
}

/** Trả về true nếu có một handler đã xử lý. */
export function fireBack() {
  const fn = stack[stack.length - 1];
  if (!fn) return false;
  fn();
  return true;
}
