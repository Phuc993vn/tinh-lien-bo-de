// Phiên thiền đang diễn ra (chỉ trong bộ nhớ, không cần lưu bền) – giữ chạy cả khi rời khỏi màn Thiền định.
import { createStore } from './store';
import { playBell } from './audio';

/** status: 'idle' | 'running' | 'paused' ; endAt: mốc kết thúc (ms) khi đang chạy; remaining: giây còn lại khi tạm dừng. */
export const session = createStore({
  status: 'idle',
  total: 0,
  endAt: 0,
  remaining: 0,
  startedAt: 0,
  doneMinutes: 0,
});

export function startSession(minutes) {
  const total = minutes * 60;
  const now = Date.now();
  session.set({ status: 'running', total, endAt: now + total * 1000, remaining: total, startedAt: now, doneMinutes: 0 });
}

export function pauseSession() {
  const s = session.get();
  if (s.status !== 'running') return;
  session.set({ status: 'paused', remaining: Math.max(0, Math.ceil((s.endAt - Date.now()) / 1000)) });
}

export function resumeSession() {
  const s = session.get();
  if (s.status !== 'paused') return;
  session.set({ status: 'running', endAt: Date.now() + s.remaining * 1000 });
}

/** Ghi nhận số phút đã tọa thiền được vào công phu hôm nay và tổng tích luỹ. */
function record(minutes) {
  if (minutes < 1) return;
  import('./store').then(({ store }) =>
    store.set((s) => ({
      ...s,
      today: { ...s.today, meditationMin: s.today.meditationMin + minutes },
      meditation: { ...s.meditation, totalMinutes: s.meditation.totalMinutes + minutes, sessions: s.meditation.sessions + 1 },
    }))
  );
}

/**
 * Kết thúc phiên (hết giờ hoặc người dùng chủ động dừng): ghi số phút thực tế (làm tròn) rồi đưa về trạng thái sẵn sàng.
 * Trả về số phút đã ghi nhận.
 */
export function endSession() {
  const s = session.get();
  if (s.status !== 'running' && s.status !== 'paused') return 0;
  const left = s.status === 'running' ? remainingNow() : s.remaining;
  const elapsed = Math.max(0, s.total - left);
  const mins = Math.max(0, Math.min(720, Math.floor((elapsed + 30) / 60)));
  record(mins);
  session.set({ status: 'idle', total: 0, endAt: 0, remaining: 0, startedAt: 0, doneMinutes: mins });
  return mins;
}

/** Dùng khi chưa cần số phút (tương thích màn cũ). */
export const stopSession = () => session.set({ status: 'idle', total: 0, endAt: 0, remaining: 0, startedAt: 0, doneMinutes: 0 });
export const endSessionEarly = () => {
  endSession();
};

/** Số giây còn lại theo đồng hồ thực. */
export function remainingNow() {
  const s = session.get();
  if (s.status === 'running') return Math.max(0, Math.ceil((s.endAt - Date.now()) / 1000));
  return s.remaining;
}

let watching = false;
let finishListener = null;

/** Đăng hàm gọi khi phiên kết thúc vì hết giờ (để chuông đóng phiên và báo kết quả dù đang ở màn khác). */
export function setFinishListener(fn) {
  finishListener = fn;
}

/**
 * Trình theo dõi toàn cục: khi hết giờ thì kết thúc phiên dù người dùng đang ở tab khác.
 * Gọi một lần khi ứng dụng khởi động.
 */
export function startWatcher() {
  if (watching) return;
  watching = true;
  setInterval(() => {
    const s = session.get();
    if (s.status === 'running' && Date.now() >= s.endAt) {
      const mins = endSession();
      finishListener?.(mins, true);
    }
  }, 500);
}
