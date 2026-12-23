// Dữ liệu & hành động dùng chung cho các màn N2: số liệu trong ngày, kinh tế lá, tràng hạt, thư viện âm thanh.
// (Logic nằm ở src/lib/store.js, src/lib/economy.js, src/lib/gilding.js – file này chỉ gom lại thành hook.)
import { useMemo } from 'react';
import { dateKey, store, useStore } from '../lib/store';
import { QUESTS, completeQuest, questsDone } from '../lib/economy';

export { QUESTS };
export { useGilding } from '../lib/gilding';

export const BEAD_ROUND = 108; // một vòng tràng hạt

/** Số liệu trong ngày + kinh tế lá (Trang chủ, Dát vàng, Cây Đa…). */
export function useEconomy() {
  const eco = useStore((s) => s.eco);
  const wallet = useStore((s) => s.gild.leaves);
  const today = useStore((s) => s.today);
  return useMemo(
    () => ({
      wallet,
      fallen: eco.fallen || 0,
      swept: !!eco.swept,
      streak: eco.streak || 0,
      quests: eco.quests || {},
      questsDone: questsDone(eco.quests),
      bonus6: !!eco.bonus6,
      medMin: today.meditationMin || 0, // phút thiền hôm nay
      beadsToday: today.nianfo || 0, // hạt đã niệm hôm nay
      kinhRead: today.sutras || 0, // bài kinh đã đọc hôm nay
      kinhSec: eco.kinh10Day === today.date ? eco.kinh10Sec || 0 : 0,
      bellCount: eco.bellDay === today.date ? eco.bellCount || 0 : 0,
    }),
    [eco, wallet, today]
  );
}

/** Cài đặt chung (Cá nhân): mẫu giao diện, âm, rung, tên hiển thị. */
export function useSettings() {
  return useStore((s) => s.ui);
}

// ── Tràng hạt (Niệm Phật) ──────────────────────────────────────────────────
/**
 * Chạm một hạt: +1 hạt hôm nay và tích luỹ; đủ 108 hạt thì trọn một vòng (đổ chuông, hoàn thành nhiệm vụ).
 * Trả về { round, completed } với round = số hạt của vòng hiện tại (0..108), completed = vừa tròn vòng.
 */
export function beadTap() {
  const s = store.get();
  const n = s.today.nianfo + 1;
  store.set((x) => ({ ...x, today: { ...x.today, nianfo: n }, nianfo: { ...x.nianfo, count: x.nianfo.count + 1, total: x.nianfo.total + 1 } }));
  const completed = n % BEAD_ROUND === 0;
  if (completed) completeQuest('q_tranghat');
  return { round: completed ? BEAD_ROUND : n % BEAD_ROUND, completed };
}

/** Đặt lại vòng tràng hạt hôm nay (tổng tích luỹ vẫn giữ). */
export function resetBeadsToday() {
  store.set((x) => ({ ...x, today: { ...x.today, nianfo: 0 }, nianfo: { ...x.nianfo, count: 0 } }));
}

/** Hồi hướng công đức: ghi nhận một lần hồi hướng, đặt lại bộ đếm mục tiêu. Trả về số câu vừa hồi hướng. */
export function dedicateBeads() {
  const n = store.get().nianfo.count;
  store.update('nianfo', (x) => ({ ...x, count: 0, dedicated: (x.dedicated || 0) + 1 }));
  return n;
}

export function useBeads() {
  const nianfo = useStore((s) => s.nianfo);
  const todayNianfo = useStore((s) => s.today.nianfo);
  return useMemo(
    () => ({
      ...nianfo,
      today: todayNianfo,
      round: todayNianfo % BEAD_ROUND,
      rounds: Math.floor(todayNianfo / BEAD_ROUND),
      pct: Math.min(1, nianfo.count / Math.max(1, nianfo.goal)),
    }),
    [nianfo, todayNianfo]
  );
}

// ── Thư viện âm thanh (tab Tu tập của Mẫu 1, thẻ "Nhạc thiền") ─────────────
/** Mỗi mục = một phiên thiền có âm nền và thời lượng sẵn. */
export const SOUND_LIBRARY = [
  { id: 'zen', title: 'Thiền Tĩnh Tâm Ban Mai', minutes: 15, subject: 'lotus', featured: true },
  { id: 'bell', title: 'Tiếng chuông chánh niệm', minutes: 12, subject: 'bell' },
  { id: 'stream', title: 'Suối chảy thanh tịnh', minutes: 20, subject: 'lotus' },
  { id: 'rain', title: 'Mưa nhẹ an nhiên', minutes: 25, subject: 'scroll' },
];

export const soundById = (id) => SOUND_LIBRARY.find((x) => x.id === id) || SOUND_LIBRARY[0];

/** Mở màn Thiền định với phiên đã chọn (âm nền + thời lượng) và bắt đầu luôn. */
export function startSoundSession(id) {
  const item = soundById(id);
  sessionStorage.setItem('tlbd.thien.autostart', JSON.stringify({ minutes: item.minutes, sounds: [item.id] }));
  window.location.hash = '#/thien';
}

export { dateKey };
