// Phiên thiền đang diễn ra (chỉ trong bộ nhớ, không cần lưu bền).
import { createStore } from './store';
import { playBell } from './audio';
import { store } from './store';
import { toast } from './toast';

/** status: 'idle' | 'running' | 'paused' | 'done' ; endAt: mốc kết thúc (ms) khi đang chạy; remaining: giây còn lại khi tạm dừng. */
export const session = createStore({
  status: 'idle',
  total: 0,
  endAt: 0,
  remaining: 0,
  startedAt: 0,
  elapsed: 0,
  doneMinutes: 0,
});

export function startSession(minutes) {
  const total = minutes * 60;
  const now = Date.now();
  session.set({ status: 'running', total, endAt: now + total * 1000, remaining: total, startedAt: now, elapsed: 0, doneMinutes: 0 });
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

/** Ghi nhận số phút đã tọa thiền được (làm tròn xuống). */
function record(minutes) {
  if (minutes < 1) return;
  store.set((s) => ({
    ...s,
    today: { ...s.today, meditationMin: s.today.meditationMin + minutes },
    meditation: { ...s.meditation, totalMinutes: s.meditation.totalMinutes + minutes, sessions: s.meditation.sessions + 1 },
  }));
}

function elapsedMinutes(s) {
  const until = s.status === 'running' ? Math.min(Date.now(), s.endAt) : Date.now();
  return Math.max(0, Math.floor((until - s.startedAt) / 60000));
}

/** Kết thúc sớm (khi người dùng chủ động dừng). */
export function endSessionEarly() {
  const s = session.get();
  if (s.status !== 'running' && s.status !== 'paused') return;
  const min = elapsedMinutes({ ...s, endAt: s.status === 'paused' ? s.startedAt + (s.total - s.remaining) * 1000 : s.endAt });
  record(min);
  stopSession();
  toast(min > 0 ? `Đã ghi nhận ${min} phút tọa thiền` : 'Đã kết thúc buổi thiền');
}

export function stopSession() {
  session.set({ status: 'idle', total: 0, endAt: 0, remaining: 0, startedAt: 0, elapsed: 0, doneMinutes: 0 });
}

/** Số giây còn lại theo đồng hồ thực. */
export function remainingNow() {
  const s = session.get();
  if (s.status === 'running') return Math.max(0, Math.ceil((s.endAt - Date.now()) / 1000));
  return s.remaining;
}

let watching = false;

/**
 * Trình theo dõi toàn cục: khi hết giờ thì chuông kêu, ghi nhận công phu dù người dùng đang ở tab khác.
 * Gọi một lần khi ứng dụng khởi động.
 */
export function startWatcher() {
  if (watching) return;
  watching = true;
  setInterval(() => {
    const s = session.get();
    if (s.status === 'running' && Date.now() >= s.endAt) {
      const minutes = Math.round(s.total / 60);
      session.set({ status: 'done', remaining: 0, doneMinutes: minutes });
      record(minutes);
      playBell(0.6, 440);
      setTimeout(() => playBell(0.55, 523.25), 2200);
      setTimeout(() => playBell(0.5, 392), 4600);
      toast(`Đã hoàn thành ${minutes} phút thiền định`, { duration: 3200 });
    }
  }, 500);
}
