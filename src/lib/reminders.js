// NHẮC TU TẬP HẰNG NGÀY (v2.3.0, yêu cầu riêng): lên lịch thông báo hệ thống Android qua
// plugin @capacitor/local-notifications (nạp động để web bundle không nặng thêm). Trên web
// (GitHub Pages) chỉ lưu cấu hình — không có cron; trong app Android thông báo chạy thật
// kể cả khi app đang đóng (allowWhileIdle). Mỗi lần bật/lưu: xin quyền (nếu chưa) → xoá lịch
// cũ → lên lại lịch "mỗi ngày vào giờ X" (schedule.on lặp hằng ngày).
import { Capacitor } from '@capacitor/core';

const NATIVE = () => Capacitor.isNativePlatform();

/** Lên lịch nhắc theo cfg { on, morning: 'HH:MM', evening: 'HH:MM' }.
 *  Trả về: true = đã lên lịch (Android); 'web' = chỉ lưu cấu hình (trên web); false = chưa được cấp quyền. */
export async function applyReminders(cfg) {
  if (!NATIVE()) return 'web';
  if (!cfg?.on) {
    await cancelReminders();
    return false;
  }
  const { LocalNotifications } = await import('@capacitor/local-notifications');
  let perm = await LocalNotifications.checkPermissions();
  if (perm.display !== 'granted') perm = await LocalNotifications.requestPermissions();
  if (perm.display !== 'granted') {
    await cancelReminders();
    return false;
  }
  await LocalNotifications.cancelAll();
  const notes = [];
  const mk = (time, id, title, body) => {
    if (!time) return;
    const [hour, minute] = time.split(':').map((x) => Number(x) || 0);
    notes.push({
      id,
      title,
      body,
      schedule: { on: { hour, minute }, allowWhileIdle: true }, // lặp MỖI NGÀY cùng giờ
    });
  };
  mk(cfg.morning, 1001, 'Nhắc tu tập sáng 🙏', 'Đã đến giờ công phu sáng — niệm Phật an lành.');
  mk(cfg.evening, 1002, 'Nhắc tu tập tối 🙏', 'Đã đến giờ công phu tối — đọc kinh, thiền định một lát nhé.');
  if (notes.length) await LocalNotifications.schedule({ notifications: notes });
  return true;
}

/** Xoá toàn bộ lịch nhắc (tắt nhắc / đăng xuất). An toàn khi gọi trên web. */
export async function cancelReminders() {
  if (!NATIVE()) return;
  try {
    const { LocalNotifications } = await import('@capacitor/local-notifications');
    await LocalNotifications.cancelAll();
  } catch (e) {
    /* chưa có lịch: bỏ qua */
  }
}

/** Khởi động app: dựng lại lịch nếu đang bật (gọi 1 lần trong root.jsx). */
export function bootReminders() {
  try {
    const st = JSON.parse(localStorage.getItem('tlbd.state.v1') || '{}');
    if (st?.reminders?.on) applyReminders(st.reminders).catch(() => {});
  } catch (e) {
    /* bỏ qua */
  }
}
