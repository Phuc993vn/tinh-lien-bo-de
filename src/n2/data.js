// Dữ liệu & hành động dùng chung cho các màn N2: số liệu trong ngày, kinh tế lá, tràng hạt, thư viện âm thanh.
// (Logic nằm ở src/lib/store.js, src/lib/economy.js, src/lib/gilding.js – file này chỉ gom lại thành hook.)
import { useMemo } from 'react';
import { dateKey, store, useStore } from '../lib/store';
import { QUESTS, completeQuest, questsDone } from '../lib/economy';
import { AMBIENCE_FILES } from '../lib/audio';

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
/** 20 bài nhạc thiền Phật giáo KHÔNG LỜI (v2.6.0, CC0 freesound — nguồn trong docs/nhac-thien.md).
 *  v2.7.0: tách hẳn khỏi thư viện phiên thiền — 20 bài sống trong MÀN NHẠC THIỀN riêng
 *  (screens/NhacThien.jsx, vào từ tab Tu tập) để CHỌN BÀI NGHE trực tiếp, không phải phiên đếm ngược. */
export const NHAC_THIEN = [
  ['nt-01', 'Bát thiền ngân vang', 'bowl'],
  ['nt-02', 'Bát đồng tĩnh tại', 'bowl'],
  ['nt-03', 'Bát nhã thâm trầm', 'bowl'],
  ['nt-04', 'Bát sóng an nhiên', 'bowl'],
  ['nt-05', 'Chuông chùa quê hương', 'bell'],
  ['nt-06', 'Chuông vang thiền thất', 'bell'],
  ['nt-07', 'Chuông gió vườn thiền', 'bell'],
  ['nt-08', 'Linh chuông trước gió', 'bell'],
  ['nt-09', 'Tông trầm tĩnh lặng', 'drone'],
  ['nt-10', 'Tông sâu thăm thẳm', 'drone'],
  ['nt-11', 'Tông sen lưu chuyển', 'drone'],
  ['nt-12', 'Tông ngân tambura', 'drone'],
  ['nt-13', 'Chuông chùa Zenkoji', 'nature'],
  ['nt-14', 'Chùa cổ vắng lặng', 'nature'],
  ['nt-15', 'Chùa đồi sương phủ', 'nature'],
  ['nt-16', 'Gió rừng tre thiền', 'nature'],
  ['nt-17', 'Sáo trúc thiền định', 'instrument'],
  ['nt-18', 'Đàn tranh ngân dài', 'instrument'],
  ['nt-19', 'Tiếng đàn Nhật Bản', 'instrument'],
  ['nt-20', 'Handpan tĩnh tâm', 'instrument'],
];

/** Nhãn thể loại hiển thị của 20 bài nhạc thiền. */
export const NHAC_THIEN_CAT = {
  bowl: 'Bát thiền',
  bell: 'Chuông',
  drone: 'Tông nền',
  nature: 'Âm cảnh chùa',
  instrument: 'Nhạc cụ',
};

const NT_GAIN = { bowl: 0.8, bell: 0.75, drone: 0.55, nature: 0.85, instrument: 0.8 };
NHAC_THIEN.forEach(([id, , cat]) => {
  AMBIENCE_FILES[id] = { file: `${id}.mp3`, gain: NT_GAIN[cat] };
});

/** Mỗi mục = một phiên thiền có âm nền và thời lượng sẵn (10 bài: 4 tổng hợp + 6 file CC0).
 *  v2.7.0: 20 bài nhạc thiền KHÔNG thuộc thư viện này nữa — chúng ở màn Nhạc thiền riêng. */
export const SOUND_LIBRARY = [
  { id: 'zen', title: 'Thiền Tĩnh Tâm Ban Mai', minutes: 15, subject: 'lotus', featured: true },
  { id: 'bell', title: 'Tiếng chuông chánh niệm', minutes: 12, subject: 'bell' },
  { id: 'stream', title: 'Suối chảy thanh tịnh', minutes: 20, subject: 'lotus' },
  { id: 'rain', title: 'Mưa nhẹ an nhiên', minutes: 25, subject: 'scroll' },
  { id: 'bat-thien', title: 'Bát thiền sâu lắng', minutes: 15, subject: 'bell' },
  { id: 'bat-tay-tang', title: 'Bát Tây Tạng', minutes: 12, subject: 'bell' },
  { id: 'tan-am', title: 'Tánh âm 432Hz', minutes: 20, subject: 'lotus' },
  { id: 'song-bien', title: 'Sóng êm bờ vắng', minutes: 20, subject: 'lotus' },
  { id: 'truong-am', title: 'Trường âm tĩnh lặng', minutes: 25, subject: 'lotus' },
  { id: 'chieu-som', title: 'Chim ca buổi sớm', minutes: 10, subject: 'lotus' },
];

// Bài phát từ file: id trùng SOUND_LIBRARY → tên file trong public/audio + âm lượng nền.
AMBIENCE_FILES['bat-thien'] = { file: 'nhac-bat-thien.mp3', gain: 0.85 };
AMBIENCE_FILES['bat-tay-tang'] = { file: 'nhac-bat-tay-tang.mp3', gain: 0.8 };
AMBIENCE_FILES['tan-am'] = { file: 'nhac-tan-am.mp3', gain: 0.55 };
AMBIENCE_FILES['song-bien'] = { file: 'nhac-song-bien.mp3', gain: 0.8 };
AMBIENCE_FILES['truong-am'] = { file: 'nhac-truong-am.mp3', gain: 0.6 };
AMBIENCE_FILES['chieu-som'] = { file: 'nhac-chieu-som.mp3', gain: 0.85 };

export const soundById = (id) => SOUND_LIBRARY.find((x) => x.id === id) || SOUND_LIBRARY[0];

/** Mở màn Thiền định với phiên đã chọn (âm nền + thời lượng) và bắt đầu luôn. */
export function startSoundSession(id) {
  const item = soundById(id);
  sessionStorage.setItem('tlbd.thien.autostart', JSON.stringify({ minutes: item.minutes, sounds: [item.id] }));
  window.location.hash = '#/thien';
}

export { dateKey };

// ── Kinh sách ──────────────────────────────────────────────────────────────
import SUTRAS from '../data/sutras';

/** Nhãn thể loại + dòng ghi chú ngắn của từng bài (hiển thị trong danh sách kinh). */
const CAT = {
  'tam-tinh': ['Tâm kinh', 'Điều nghĩa thâm sâu'],
  'chu-dai-bi': ['Thần chú', 'Thiên thủ thiên nhãn'],
  'kinh-a-di-da': ['Tịnh độ', 'Vãng sinh Cực Lạc'],
  'ke-hoi-huong': ['Kệ', 'Hồi hướng công đức'],
  'pho-mon': ['Phổ Môn', 'Đại bi cứu khổ'],
  'chu-vang-sinh': ['Thần chú', 'Bạt nghiệp vãng sinh'],
  'chu-tieu-tai': ['Thần chú', 'Tiêu tai giải não'],
  'chu-bat-nha': ['Thần chú', 'Trí tuệ Bát nhã'],
  'chu-duoc-su': ['Thần chú', 'Tiêu tai diên thọ'],
  'chu-chuan-de': ['Thần chú', 'Phật mẫu Chuẩn Đề'],
  // ── 8 bài sưu tầm thêm (v2.4.0 — src/data/sutras-more.js) ──
  'bat-dai-nhan-giac': ['Kinh điển', 'Tám điều giác ngộ'],
  'kinh-di-giao': ['Kinh điển', 'Lời dạy cuối của Phật'],
  'kinh-kim-cang-trich': ['Kinh điển', 'Kim cang trích tụng'],
  'ke-luc-to': ['Kệ', 'Hai bài kệ tranh pháp'],
  'ke-that-phat': ['Kệ', 'Lời kết của chư Phật'],
  'kinh-vo-luong-tho-trich': ['Tịnh độ', '48 đại nguyện (trích)'],
  'kinh-phap-cu-trich': ['Kinh điển', 'Kệ chọn diễn nghĩa'],
  'kinh-thien-sinh-trich': ['Kinh điển', 'Sáu hướng người tại gia'],
  // ── 8 bài sưu tầm đợt 2 (v2.9.0 — src/data/sutras-more2.js) ──
  'kinh-vu-lan': ['Kinh điển', 'Đại báo hiếu — mùa Vu Lan'],
  'kinh-chuyen-phap-luan': ['Kinh nguyên thủy', 'Bài giảng đầu tiên của Phật'],
  'kinh-tu-thap-nhi-chuong': ['Kinh điển', 'Trích 12 chương giáo nghĩa'],
  'luc-to-dan-kinh-trich': ['Kinh điển', 'Kệ Lục Tổ Huệ Năng'],
  'kinh-dia-tang-trich': ['Kinh điển', 'Bổn nguyện Địa Tạng'],
  'kinh-duoc-su-trich': ['Kinh điển', '12 đại nguyện Dược Sư'],
  'kinh-vien-giac-trich': ['Kinh điển', 'Chương Văn Thù'],
  'kinh-phap-hoa-trich': ['Kinh điển', 'Trích phẩm Phương Tiện'],
};
/** Hàng chip lọc của màn Kinh sách. */
export const SUTRA_TABS = [
  { id: 'all', label: 'Tất cả' },
  { id: 'Tâm kinh', label: 'Tâm kinh' },
  { id: 'Tịnh độ', label: 'Tịnh độ' },
  { id: 'Phổ Môn', label: 'Phổ Môn' },
  { id: 'Kinh điển', label: 'Kinh điển' },
  { id: 'Kinh nguyên thủy', label: 'Nguyên thủy' },
  { id: 'Thần chú', label: 'Thần chú' },
  { id: 'Kệ', label: 'Kệ' },
];

const norm = (s) =>
  String(s || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/đ/g, 'd');

/** Danh sách bài kinh đã lọc theo chip `tab` và từ khoá `q`: [{ id, title, subtitle, description, cat, note, reads, blocks }]. */
export function useSutras(tab = 'all', q = '') {
  const reads = useStore((s) => s.sutra.reads);
  return useMemo(
    () =>
      SUTRAS.filter((s) => tab === 'all' || CAT[s.id]?.[0] === tab)
        .filter((s) => !q || norm(`${s.title} ${s.subtitle} ${s.description}`).includes(norm(q)))
        .map((s) => ({ ...s, cat: CAT[s.id]?.[0] || 'Kinh', note: CAT[s.id]?.[1] || '', reads: reads[s.id] || 0, sections: sectionsOf(s).length })),
    [reads, tab, q]
  );
}
export const sutraById = (id) => SUTRAS.find((s) => s.id === id) || SUTRAS[0];

/**
 * Chia bài kinh thành các "chương" theo các tiêu đề nhỏ (heading) trong bài.
 * Phần mở đầu không có tiêu đề (lời khai kinh…) gộp vào chương đầu tiên.
 */
export function sectionsOf(sutra) {
  const out = [];
  let cur = { title: '', blocks: [] };
  for (const b of sutra.blocks) {
    if (b.type === 'heading') {
      if (cur.title || cur.blocks.length) out.push(cur);
      cur = { title: b.text, blocks: [] };
    } else cur.blocks.push(b);
  }
  if (cur.title || cur.blocks.length) out.push(cur);
  if (out.length > 1 && !out[0].title) {
    const pre = out.shift();
    out[0] = { title: out[0].title, blocks: [...pre.blocks, ...out[0].blocks] };
  }
  return out;
}

/** Mở một bài kinh để đọc: ghi bài đọc gần nhất, đếm lượt đọc trong ngày, hoàn thành nhiệm vụ "Xem kinh sách". */
export function openSutra(id) {
  store.update('sutra', (x) => ({ ...x, last: id, readTotal: (x.readTotal || 0) + 1 }));
  store.set((x) => ({ ...x, today: { ...x.today, sutras: (x.today.sutras || 0) + 1 } }));
  completeQuest('q_xemkinh');
  window.location.hash = `#/kinh/${id}`;
}

/** Lưu vị trí đọc dở của một bài (để mở lại đúng chỗ). */
export const saveReadPos = (id, pos) => store.update('sutra', (x) => ({ ...x, pos: { ...x.pos, [id]: pos } }));
export const readPos = (id) => store.get().sutra.pos?.[id] || 0;
