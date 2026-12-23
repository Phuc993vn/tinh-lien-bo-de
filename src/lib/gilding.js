// Trạng thái dát vàng (theo logic màn Dát vàng của bộ giao diện N2):
//  - 19 tôn tượng, mỗi tượng cần GILD_TARGET lá; gilding.flakes[id] = danh dấu các lá đã dát.
//  - "Gieo duyên dát vàng": tiêu 1 lá trong ví → lá rơi → chạm đế → tiến trình +1, lớp vàng
//    tràn từ đáy lên theo tiến trình.
//  - Nhận thêm 5 lá khi đã niệm đủ 108 hạt trong ngày (mỗi ngày một lần).
import { useMemo } from 'react';
import { GILD_TOTAL, dateKey, store, useStore } from './store';

export const GILD_TARGET = GILD_TOTAL; // 108 lá cho một tôn tượng

/** Danh mục tôn tượng (tên theo N2; ảnh dát vàng dùng minh họa riêng của từng mẫu giao diện). */
export const STATUES = [
  { id: 'phat_ngoi_da', name: 'Phật ngồi thiền (đá)' },
  { id: 'thichca', name: 'Thích Ca Mâu Ni' },
  { id: 'amida', name: 'Phật A Di Đà' },
  { id: 'diatang', name: 'Địa Tạng Bồ Tát' },
  { id: 'quanam', name: 'Quan Âm Bồ Tát' },
  { id: 'dilac', name: 'Phật Di Lặc' },
  { id: 'phohien', name: 'Phổ Hiền Bồ Tát' },
  { id: 'vanthu', name: 'Văn Thù Bồ Tát' },
  { id: 'daithechi', name: 'Đại Thế Chí' },
  { id: 'datma', name: 'Đạt Ma Tổ Sư' },
  { id: 'dainhat', name: 'Đại Nhật Như Lai' },
  { id: 'anan', name: 'Tôn giả A Nan' },
  { id: 'chuande', name: 'Chuẩn Đề Phật Mẫu' },
  { id: 'duocsu', name: 'Dược Sư Như Lai' },
  { id: 'kimcangthu', name: 'Kim Cang Thủ' },
  { id: 'macadiep', name: 'Ma Ha Ca Diếp' },
  { id: 'quantheam', name: 'Quan Thế Âm' },
  { id: 'tara', name: 'Tara Bồ Tát' },
  { id: 'vida', name: 'Vi Đà Hộ Pháp' },
  { id: 'tuongvang1', name: 'Tượng vàng 3D (Serenity)' },
];

export const statueById = (id) => STATUES.find((s) => s.id === id) || STATUES[1];
export const statueThumb = (id, base = import.meta.env.BASE_URL) => `${base}n2/statues/${id}.webp`;

const g = () => store.get().gilding;
export const flakesOf = (id) => g().flakes[id] || [];
export const progressOf = (id) => Math.min(flakesOf(id).length, GILD_TARGET);
export const totalGilded = () => STATUES.reduce((a, s) => a + progressOf(s.id), 0);

/** Tượng đang chọn: tượng đã chọn rõ ràng, nếu không thì tượng có lá dát gần nhất; mặc định Thích Ca. */
export function currentStatueId() {
  const st = g();
  if (STATUES.some((s) => s.id === st.statue)) return st.statue;
  let pick = 'thichca';
  let latest = -1;
  for (const s of STATUES) {
    const f = st.flakes[s.id];
    if (f && f.length) {
      const last = Number(f[f.length - 1]) || 0;
      if (last > latest) {
        latest = last;
        pick = s.id;
      }
    }
  }
  return pick;
}

export const pickStatue = (id) => store.update('gilding', { statue: id });

/** Ghi `n` lá vừa dát lên tượng `id` (không vượt GILD_TARGET) và chọn tượng đó làm tượng hiện hành. */
export function appendFlakes(id, n) {
  const st = g();
  const cur = st.flakes[id] || [];
  const room = GILD_TARGET - cur.length;
  if (room <= 0) return 0;
  const add = Math.min(n, room);
  const stamp = Date.now();
  const next = [...cur, ...Array.from({ length: add }, (_, i) => String(stamp + i))];
  store.update('gilding', { flakes: { ...st.flakes, [id]: next }, statue: id });
  store.update('gild', (x) => ({ ...x, gilded: totalGilded(), donated: (x.donated || 0) + add }));
  return add;
}

export function resetStatue(id) {
  const st = g();
  store.update('gilding', { flakes: { ...st.flakes, [id]: [] } });
  store.update('gild', (x) => ({ ...x, gilded: totalGilded() }));
}

/** Được nhận 5 lá khi đã niệm đủ 108 hạt trong ngày và chưa nhận hôm nay. */
export const canClaimBeads = () => {
  const s = store.get();
  return s.today.date === dateKey() && s.today.nianfo >= 108 && s.gilding.claimDay !== dateKey();
};

export function claimBeadsReward() {
  if (!canClaimBeads()) return false;
  store.update('gilding', { claimDay: dateKey() });
  store.update('gild', (x) => ({ ...x, leaves: (x.leaves || 0) + 5 }));
  return true;
}

/** Bản hook của toàn bộ trạng thái dát vàng (đọc qua store, tự render lại khi đổi). */
export function useGilding() {
  const state = useStore((s) => s.gilding);
  const wallet = useStore((s) => s.gild.leaves);
  const todayNianfo = useStore((s) => s.today.nianfo);
  const todayDate = useStore((s) => s.today.date);
  return useMemo(() => {
    const byId = Object.fromEntries(STATUES.map((s) => [s.id, Math.min(state.flakes[s.id]?.length || 0, GILD_TARGET)]));
    const pickId = currentStatueId();
    return {
      statues: STATUES,
      target: GILD_TARGET,
      counts: byId,
      statue: statueById(pickId),
      progress: byId[pickId],
      totalGilded: Object.values(byId).reduce((a, b) => a + b, 0),
      wallet,
      beadsDone: todayDate === dateKey() && todayNianfo >= 108,
      canClaim: canClaimBeads(),
      pickStatue,
      appendFlakes,
      resetStatue,
      claimBeadsReward,
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state, wallet, todayNianfo, todayDate]);
}
