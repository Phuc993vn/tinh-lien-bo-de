// Chế độ Quản trị (v2.2.0, yêu cầu riêng của người dùng): một tài khoản "admin" được bảo vệ
// bằng mật khẩu — khi bật, chủ app có bảng cộng lá vàng TÙY Ý vào ví dùng chung, nhờ đó dùng
// trọn mọi tính năng tiêu lá (dát vàng 108 lá/tượng…) mà không phụ thuộc điểm danh/nhiệm vụ.
// Lưu ý kiến trúc: app offline-first, KHÔNG có máy chủ → mật khẩu chỉ lưu dạng HASH trong
// bundle (SHA-256, kèm bản dự phòng djb2 cho môi trường không có crypto.subtle); đây là
// chốt tiện dụng trên thiết bị riêng, không phải lớp bảo mật thật sự.
import { useStore, store } from './store';
import { addLeavesToWallet } from './economy';

export const ADMIN_USER = 'admin';

// SHA-256 và djb2 của mật khẩu quản trị (không lưu rõ chữ trong mã nguồn).
const ADMIN_SHA256 = 'ef41b286378ba6f1aa92d2ff62d12af22a23826ce9d50144c3eb3a012b3907cc';
const ADMIN_DJB2 = '15e990bd';

const hex = (buf) => Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, '0')).join('');

const djb2 = (s) => {
  let h = 5381;
  for (const c of s) h = (h * 33 + c.charCodeAt(0)) >>> 0;
  return h.toString(16);
};

/** Đối chiếu mật khẩu quản trị (thử SHA-256; môi trường thiếu crypto.subtle thì dùng djb2). */
export async function adminLogin(password) {
  const pw = String(password || '');
  if (!pw) return false;
  try {
    if (globalThis.crypto?.subtle) {
      const buf = await globalThis.crypto.subtle.digest('SHA-256', new TextEncoder().encode(pw));
      return hex(buf) === ADMIN_SHA256;
    }
  } catch (e) {
    /* rơi xuống djb2 */
  }
  return djb2(pw) === ADMIN_DJB2;
}

export const isAdmin = () => !!store.get().admin;
export const useAdmin = () => useStore((s) => !!s.admin);

/** Bật/tắt chế độ Quản trị (lưu bền trong trạng thái app). */
export const adminSet = (on) => store.set({ admin: !!on });

/** Cộng `n` lá vào ví (n > 0; quản trị mới được gọi — UI đã chặn). */
export function adminAddLeaves(n) {
  const v = Math.floor(Number(n) || 0);
  if (v > 0) addLeavesToWallet(v);
  return v > 0 ? v : 0;
}
