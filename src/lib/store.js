// Kho trạng thái toàn cục: lưu bền vào localStorage (WebView Android & trình duyệt đều hỗ trợ).
import { useSyncExternalStore } from 'react';

const KEY = 'tlbd.state.v1';

export const dateKey = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

const freshToday = () => ({ date: dateKey(), nianfo: 0, meditationMin: 0, sutras: 0, leaves: 0, gilded: 0 });

export const DAILY_GOALS = { meditation: 30, sutras: 3 };

export function initialState() {
  return {
    version: 1,
    theme: 'system', // 'light' | 'dark' | 'system'
    today: freshToday(),
    nianfo: { count: 0, total: 0, name: 'Nam Mô A Di Đà Phật', goal: 1080, dedicated: 0, sound: true, bell: true, vibrate: true },
    meditation: { duration: 10, sounds: ['bell'], totalMinutes: 0, sessions: 0, bellOpen: true, bellClose: true }, // sounds: 'bell' | 'stream' | 'rain' | 'zen'
    sutra: { reads: {}, chapters: {}, readTotal: 0 }, // chapters[id] = chương (phần) đang đọc dở
    reader: { font: 18, mokugyo: false }, // font = cỡ chữ đọc kinh 16–24; mokugyo = nút gõ mõ phụ trợ
    gild: { gilded: 0, donated: 0, leaves: 0, goldFound: 0, vow: '', dedicated: 0, spots: [] }, // leaves = ví lá vàng
    sweep: { level: 'Chậm rãi', music: true, sessions: 0, totalLeaves: 0, bestTime: null },
    // Nhạc thiền (v2.7.0): id bài đang nghe trong màn Nhạc thiền (null = dừng) — phát lặp qua App.jsx
    music: { playing: null, timer: null },
    journal: { entries: {}, streak: 0, best: 0, total: 0 },
    notices: { readOn: null },
    // ── Bộ giao diện N2 ──
    // avatar (v2.3.0) = dataURL ảnh đại diện người dùng tự tải (rỗng = dùng ảnh mặc định từng mẫu)
    ui: { template: 'ivory', sound: true, haptic: true, name: '', firstUse: '', ttsVoice: 'nu', ttsRate: 0.45, avatar: '' },
    // Kinh tế lá vàng: điểm danh, Cây Đa rơi lá, nhiệm vụ ngày (xem src/lib/economy.js)
    eco: {
      day: '',
      checkinDay: '',
      streak: 0,
      checkinBonus: '',
      fallen: 0,
      swept: false,
      questDay: '',
      quests: {},
      bonus6: false,
      kinh10Day: '',
      kinh10Sec: 0,
      bellDay: '',
      bellCount: 0,
    },
    // Dát vàng theo từng tôn tượng: flakes[id] = danh dấu các lá đã dát
    gilding: { statue: 'phat-thich-ca', flakes: {}, claimDay: '' },
    // Chế độ Quản trị (mật khẩu "admin" — xem src/lib/admin.js)
    admin: false,
    // Tài khoản đang đăng nhập (v2.2.0): id = email/SĐT đã chuẩn hoá ('' = khách);
    // trạng thái đầy đủ của từng tài khoản lưu riêng ở localStorage (xem src/lib/accounts.js)
    acct: { id: '', created: '' },
    // Dâng hương mỗi ngày (v2.3.0): day = ngày dâng gần nhất, streak = chuỗi liên tiếp
    incense: { day: '', streak: 0, best: 0, total: 0 },
    // Nhắc tu tập hằng ngày (v2.3.0): giờ 'HH:MM' (thông báo Android — xem src/lib/reminders.js)
    reminders: { on: false, morning: '05:30', evening: '20:30' },
  };
}

/** Trộn sâu saved lên base (dùng cho cả nạp tài khoản — xem src/lib/accounts.js). */
export function deepMerge(base, saved) {
  if (Array.isArray(base)) return Array.isArray(saved) ? saved : base;
  if (base && typeof base === 'object') {
    const out = { ...base };
    if (saved && typeof saved === 'object') {
      for (const k of Object.keys(saved)) out[k] = k in base ? deepMerge(base[k], saved[k]) : saved[k];
    }
    return out;
  }
  return saved === undefined || saved === null ? base : saved;
}

function load() {
  const base = initialState();
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const s = deepMerge(base, JSON.parse(raw));
      // Sang ngày mới: đặt lại bộ đếm trong ngày
      if (s.today.date !== base.today.date) s.today = base.today;
      return s;
    }
  } catch (e) {
    /* localStorage bị chặn hoặc dữ liệu hỏng → dùng trạng thái mặc định */
  }
  return base;
}

export function createStore(initial, { persistKey } = {}) {
  let state = initial;
  if (persistKey) {
    try {
      const raw = localStorage.getItem(persistKey);
      if (raw) state = deepMerge(initial, JSON.parse(raw));
    } catch (e) {
      /* bỏ qua */
    }
  }
  const listeners = new Set();
  const notify = () => listeners.forEach((l) => l());
  const persist = () => {
    if (!persistKey) return;
    try {
      localStorage.setItem(persistKey, JSON.stringify(state));
    } catch (e) {
      /* bộ nhớ đầy: bỏ qua */
    }
  };
  const set = (patch) => {
    state = typeof patch === 'function' ? patch(state) : { ...state, ...patch };
    persist();
    notify();
  };
  const update = (key, patch) =>
    set((s) => ({ ...s, [key]: { ...s[key], ...(typeof patch === 'function' ? patch(s[key]) : patch) } }));
  const subscribe = (l) => {
    listeners.add(l);
    return () => listeners.delete(l);
  };
  const use = (selector = (s) => s) => useSyncExternalStore(subscribe, () => selector(state));
  return { get: () => state, set, update, use, subscribe };
}

export const store = createStore(load(), { persistKey: KEY });

/** Đảm bảo bộ đếm trong ngày thuộc về hôm nay (gọi khi ứng dụng trở lại tiền cảnh). */
export function rollToday() {
  const today = dateKey();
  if (store.get().today.date !== today) store.set({ today: freshToday() });
}

export const useStore = store.use;

/** Mức lá vàng tâm thành nhặt được khi quét một lá đa (tỉ lệ 1/4). */
export const GOLD_LEAF_RATE = 0.25;

/** Số lá vàng để dát trọn một tôn tượng. */
export const GILD_TOTAL = 108;
