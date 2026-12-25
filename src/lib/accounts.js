// Tài khoản người dùng (v2.2.0, yêu cầu riêng): TẠO NHANH chỉ bằng email hoặc số điện
// thoại — không cần mật khẩu (app offline-first, dữ liệu nằm trên thiết bị). Mỗi tài khoản
// có TRẠNG THÁI RIÊNG (ví lá, tiến trình dát vàng, tràng hạt, cài đặt, mẫu giao diện…):
//  - Trạng thái đang dùng vẫn là `tlbd.state.v1` (mọi màn đọc như cũ, không đổi).
//  - Khi đổi tài khoản: trạng thái hiện tại được cất vào hốc riêng của nó
//    (`tlbd.acct.<id|guest>`), rồi nạp trạng thái của tài khoản đích vào store.
//  - Danh sách tài khoản đã tạo trên máy: `tlbd.accounts.v1` (không có máy chủ).
// Đăng nhập = nhập lại email/SĐT; chưa có thì tạo ngay. Đăng xuất = về trạng thái Khách.
import { deepMerge, initialState, dateKey, store, useStore } from './store';

const ACCTS_KEY = 'tlbd.accounts.v1';
const BLOB = (id) => `tlbd.acct.${id || 'guest'}`;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Chuẩn hoá email/SĐT người dùng nhập. Trả về { ok, id, display, kind, err }. */
export function normalizeIdentity(raw) {
  const s = String(raw || '').trim();
  if (!s) return { ok: false, id: '', display: '', kind: '', err: 'Vui lòng nhập email hoặc số điện thoại' };
  if (s.includes('@')) {
    const id = s.toLowerCase();
    if (!EMAIL_RE.test(id)) return { ok: false, id, display: s, kind: 'email', err: 'Email chưa hợp lệ (vd: vidu@gmail.com)' };
    return { ok: true, id, display: id, kind: 'email', err: '' };
  }
  // SĐT: chỉ giữ chữ số; bỏ mã nước 84 / số 0 đầu → id thống nhất mọi cách nhập (09…, +849…, 849…)
  const digits = s.replace(/\D+/g, '');
  const base = digits.replace(/^84/, '').replace(/^0+/, '');
  if (base.length < 9 || base.length > 10) return { ok: false, id: base, display: s, kind: 'phone', err: 'Số điện thoại chưa hợp lệ (9–10 chữ số)' };
  return { ok: true, id: base, display: `0${base}`, kind: 'phone', err: '' };
}

/** Danh sách tài khoản đã tạo trên máy: [{ id, created }]. */
export function listAccounts() {
  try {
    const arr = JSON.parse(localStorage.getItem(ACCTS_KEY))?.users;
    return Array.isArray(arr) ? arr.filter((u) => u && u.id) : [];
  } catch (e) {
    return [];
  }
}

const saveAccounts = (users) => {
  try { localStorage.setItem(ACCTS_KEY, JSON.stringify({ users })); } catch (e) { /* đầy bộ nhớ: bỏ qua */ }
};

const findAccount = (id) => listAccounts().find((u) => u.id === id);

/** Tài khoản đang đăng nhập (hook): { id, created } — id '' = khách. */
export const useAccount = () => useStore((s) => s.acct || { id: '', created: '' });
export const accountId = () => store.get().acct?.id || '';

/** Cất trạng thái hiện tại vào hốc của tài khoản đang dùng (để đổi tài khoản không mất). */
function stashCurrent() {
  try { localStorage.setItem(BLOB(accountId()), JSON.stringify(store.get())); } catch (e) { /* bỏ qua */ }
}

/**
 * Đăng nhập / tạo nhanh tài khoản theo `raw` (email hoặc SĐT). Tài khoản chưa có sẽ được
 * tạo NGAY (yêu cầu "tạo nhanh chỉ cần email hoặc số điện thoại"). Trả về { ok, id, display, err }.
 */
export function loginIdentity(raw) {
  const v = normalizeIdentity(raw);
  if (!v.ok) return { ok: false, id: '', display: '', err: v.err };
  stashCurrent(); // cất trạng thái của tài khoản/khách hiện tại
  let next = null;
  try {
    const rawBlob = localStorage.getItem(BLOB(v.id));
    if (rawBlob) next = deepMerge(initialState(), JSON.parse(rawBlob)); // đã có → nạp tiến độ cũ
  } catch (e) { /* blob hỏng: tạo mới */ }
  const known = findAccount(v.id);
  if (!next) next = initialState(); // chưa có → tạo nhanh tài khoản mới
  next.acct = { id: v.id, created: known ? known.created : dateKey() };
  if (!known) saveAccounts([...listAccounts(), { id: v.id, created: next.acct.created }]);
  store.set(() => next); // thay TOÀN BỘ trạng thái + persist về tlbd.state.v1
  return { ok: true, id: v.id, display: v.display, err: '' };
}

/** Đăng xuất về trạng thái Khách (trạng thái khách trước đó được phục hồi). */
export function logoutAccount() {
  stashCurrent();
  let next = null;
  try {
    const rawBlob = localStorage.getItem(BLOB(''));
    if (rawBlob) next = deepMerge(initialState(), JSON.parse(rawBlob));
  } catch (e) { /* bỏ qua */ }
  if (!next) next = initialState();
  next.acct = { id: '', created: '' };
  store.set(() => next);
}
