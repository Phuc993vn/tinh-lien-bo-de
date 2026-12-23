// Kinh tế lá vàng (theo logic của bộ giao diện N2 – lib/services/leaf_economy.dart):
//  - Điểm danh mỗi ngày (+1 lá; liên tiếp tròn 7 ngày thì +3 thêm)
//  - Cây Đa rơi lá mỗi ngày (0–4 lá), quét để nhặt vào ví
//  - Nhiệm vụ ngày: 5 nhiệm vụ × 2 lá; đủ 5 nhiệm vụ → nhận thêm 1 lá (nhiệm vụ thứ 6)
// Ví lá dùng chung trường `gild.leaves` (của màn Dát vàng).
// Riêng của app này: mỗi lá quét được có tỉ lệ GOLD_LEAF_RATE nhặt thêm một lá vàng tâm thành.
import { GOLD_LEAF_RATE, dateKey, store } from './store';

export const QUESTS = [
  { id: 'q_xemkinh', title: 'Xem kinh sách', desc: 'Mở màn Kinh sách và đọc một kinh', leaves: 2 },
  { id: 'q_kinh10', title: 'Đọc kinh 10 phút', desc: 'Bật đọc kinh đủ 10 phút', leaves: 2 },
  { id: 'q_quetla', title: 'Quét lá cây Đa', desc: 'Nhặt những lá Đa đã rơi trong ngày', leaves: 2 },
  { id: 'q_chuongmo', title: 'Chuông mõ 10 lần', desc: 'Thỉnh chuông hoặc gõ mõ 10 tiếng', leaves: 2 },
  { id: 'q_tranghat', title: 'Tràng hạt 108', desc: 'Hoàn thành một vòng 108 hạt', leaves: 2 },
];

const eco = () => store.get().eco;
const addLeaves = (n) => store.update('gild', (g) => ({ ...g, leaves: Math.max(0, (g.leaves || 0) + n) }));

/** Gọi khi mở app (và khi sang ngày mới): điểm danh, Cây Đa rơi lá, đặt lại nhiệm vụ. Trả về thông báo điểm danh ('' nếu đã điểm danh hôm nay). */
export function initDaily() {
  const today = dateKey();
  const e = eco();
  let notice = '';
  const patch = {};
  // 1. Điểm danh
  if (e.checkinDay !== today) {
    const yest = dateKey(new Date(Date.now() - 86400000));
    const streak = e.checkinDay === yest ? (e.streak || 0) + 1 : 1;
    let bonus = 1;
    if (streak % 7 === 0) bonus += 3; // tròn tuần +3
    patch.streak = streak;
    patch.checkinDay = today;
    patch.checkinBonus = `+${bonus}`;
    notice = `Điểm danh ngày ${today}: +${bonus} lá (liên tiếp ${streak} ngày)`;
    addLeaves(bonus);
  }
  // 2. Cây Đa rơi lá (0..4)
  if (e.day !== today) {
    patch.day = today;
    patch.fallen = new Date().getDate() % 5;
    patch.swept = false;
  }
  // 3. Nhiệm vụ ngày
  if (e.questDay !== today) {
    patch.questDay = today;
    patch.quests = {};
    patch.bonus6 = false;
  }
  if (Object.keys(patch).length) store.update('eco', patch);
  return notice;
}

/** Quét lá Cây Đa — nhặt toàn bộ lá rơi vào ví + hoàn thành nhiệm vụ quét. Trả về { picked, bonus } (0 lá nếu không có lá hoặc đã quét). */
export function sweepLeaves() {
  const e = eco();
  if (e.fallen <= 0 || e.swept) return { picked: 0, bonus: 0 };
  let bonus = 0;
  for (let i = 0; i < e.fallen; i++) if (Math.random() < GOLD_LEAF_RATE) bonus++;
  store.update('eco', { swept: true });
  addLeaves(e.fallen + bonus);
  store.update('sweep', (s) => ({ ...s, sessions: (s.sessions || 0) + 1, totalLeaves: (s.totalLeaves || 0) + e.fallen }));
  store.update('gild', (g) => ({ ...g, goldFound: (g.goldFound || 0) + bonus }));
  completeQuest('q_quetla');
  return { picked: e.fallen, bonus };
}

export const questsDone = (quests = {}) => QUESTS.filter((q) => quests[q.id]).length;

export function completeQuest(id) {
  const def = QUESTS.find((q) => q.id === id);
  if (!def) return;
  const e = eco();
  if (e.quests[id]) return;
  const quests = { ...e.quests, [id]: true };
  store.update('eco', { quests, bonus6: questsDone(quests) >= 5 ? true : e.bonus6 });
  addLeaves(def.leaves);
}

/** Nhiệm vụ thứ 6: nhận +1 lá khi đủ 5 nhiệm vụ. */
export function claimBonus6() {
  if (!eco().bonus6) return false;
  store.update('eco', { bonus6: false });
  addLeaves(1);
  return true;
}

/** Cộng giây đọc kinh hôm nay; đủ 600 giây → nhiệm vụ "Đọc kinh 10 phút". */
export function addReadingSeconds(sec) {
  const today = dateKey();
  const e = eco();
  const total = (e.kinh10Day === today ? e.kinh10Sec : 0) + sec;
  store.update('eco', { kinh10Day: today, kinh10Sec: total });
  if (total >= 600) completeQuest('q_kinh10');
}

/** Đếm số lần thỉnh chuông / gõ mõ trong ngày; đủ 10 → nhiệm vụ "Chuông mõ 10 lần". */
export function countBellStrike() {
  const today = dateKey();
  const e = eco();
  const n = (e.bellDay === today ? e.bellCount : 0) + 1;
  store.update('eco', { bellDay: today, bellCount: n });
  if (n >= 10) completeQuest('q_chuongmo');
}

export function addLeavesToWallet(n) {
  addLeaves(n);
}

/** Tiêu `n` lá trong ví. Trả về false nếu không đủ lá (không trừ). */
export function spendLeaves(n) {
  const have = store.get().gild.leaves || 0;
  if (have < n) return false;
  addLeaves(-n);
  return true;
}
