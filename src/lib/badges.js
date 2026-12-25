// HUY HIỆU THÀNH TỰU (v2.3.0, yêu cầu riêng): định nghĩa huy hiệu theo tiến độ tu tập
// THẬT trong store (tràng hạt, thiền, dát vàng, điểm danh, đọc kinh, quét lá, dâng hương).
// Dùng chung: màn Thành tựu (src/n2/screens/ThanhTuu.jsx) + thẻ đếm ở Cá nhân.
import { useStore } from './store';
import { GILD_TARGET, STATUES } from './gilding';

/**
 * Định nghĩa huy hiệu. `value(s)` đọc trực tiếp từ state → giá trị hiện tại.
 * BADGES (metadata tĩnh, không phụ thuộc state) dùng cho đếm số lượng/hiển thị tên.
 */
const DEFS = [
  // ── Niệm Phật (tràng hạt 108) ──
  { id: 'bead1', icon: 'graphic_eq', name: 'Nhập môn tràng hạt', desc: 'Hoàn 1 vòng tràng hạt 108', target: 1, unit: 'vòng', value: (s) => Math.floor((s.nianfo.total || 0) / 108) },
  { id: 'bead10', icon: 'graphic_eq', name: 'Tràng hạt tinh tấn', desc: 'Hoàn 10 vòng tràng hạt', target: 10, unit: 'vòng', value: (s) => Math.floor((s.nianfo.total || 0) / 108) },
  { id: 'bead50', icon: 'graphic_eq', name: 'Tràng hạt bền bỉ', desc: 'Hoàn 50 vòng tràng hạt', target: 50, unit: 'vòng', value: (s) => Math.floor((s.nianfo.total || 0) / 108) },
  // ── Thiền định ──
  { id: 'thien1', icon: 'radio_button_checked', name: 'Thiền sơ cơ', desc: 'Đóng 1 buổi thiền định', target: 1, unit: 'buổi', value: (s) => s.meditation.sessions || 0 },
  { id: 'thien30', icon: 'radio_button_checked', name: 'Thiền an trú', desc: 'Đóng 30 buổi thiền định', target: 30, unit: 'buổi', value: (s) => s.meditation.sessions || 0 },
  // ── Dát vàng (tượng trọn 108 lá) ──
  { id: 'gild1', icon: 'check_circle', name: 'Dát vàng khai tâm', desc: 'Dát trọn 1 tôn tượng đủ 108 lá', target: 1, unit: 'tượng', value: (s) => STATUES.filter((t) => (s.gilding.flakes[t.id] || []).length >= GILD_TARGET).length },
  { id: 'gild15', icon: 'check_circle', name: 'Dát vàng viên mãn', desc: `Dát tròn đủ ${STATUES.length} tôn tượng`, target: STATUES.length, unit: 'tượng', value: (s) => STATUES.filter((t) => (s.gilding.flakes[t.id] || []).length >= GILD_TARGET).length },
  // ── Điểm danh liên tiếp ──
  { id: 'streak7', icon: 'restart_alt', name: 'Bảy ngày không gián đoạn', desc: 'Điểm danh liên tiếp 7 ngày', target: 7, unit: 'ngày', value: (s) => s.eco.streak || 0 },
  { id: 'streak30', icon: 'restart_alt', name: 'Tháng tu nghiêm cẩn', desc: 'Điểm danh liên tiếp 30 ngày', target: 30, unit: 'ngày', value: (s) => s.eco.streak || 0 },
  // ── Đọc kinh ──
  { id: 'kinh10', icon: 'format_size', name: 'Siêng năng kinh sách', desc: 'Đọc trọn 10 chương kinh', target: 10, unit: 'chương', value: (s) => s.sutra.readTotal || 0 },
  // ── Quét lá Cây Đa ──
  { id: 'sweep10', icon: 'delete', name: 'Chuột chùa chăm chỉ', desc: 'Quét sân chùa 10 phiên', target: 10, unit: 'phiên', value: (s) => s.sweep?.sessions || 0 },
  // ── Dâng hương liên tiếp (v2.3.0) ──
  { id: 'huong7', icon: 'notifications', name: 'Hương mỗi ngày', desc: 'Dâng hương liên tiếp 7 ngày', target: 7, unit: 'ngày', value: (s) => s.incense?.streak || 0 },
];

/** Metadata tĩnh (không cần state) — dùng cho đếm số lượng, tên hiển thị nhanh. */
export const BADGES = DEFS.map(({ id, icon, name, desc, target, unit }) => ({ id, icon, name, desc, target, unit }));

/** Toàn bộ huy hiệu kèm giá trị hiện tại: [{ ...meta, cur, unlocked }]. */
export function badgesOf(state) {
  return DEFS.map((b) => {
    const raw = b.value(state);
    return { id: b.id, icon: b.icon, name: b.name, desc: b.desc, target: b.target, unit: b.unit, cur: Math.max(0, Math.min(raw, b.target)), unlocked: raw >= b.target };
  });
}

/** Hook dùng trong component: danh sách huy hiệu theo state hiện tại. */
export function useBadgeList() {
  const state = useStore((s) => s);
  return badgesOf(state);
}

/** Hook đếm nhanh cho thẻ Cá nhân: số đã mở + huy hiệu sắp đạt kế tiếp. */
export function useBadgeCount() {
  const list = useBadgeList();
  return { unlocked: list.filter((b) => b.unlocked).length, total: list.length, next: list.find((b) => !b.unlocked) || null };
}
