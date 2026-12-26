// Ngày tốt xấu theo truyền thống lịch Việt (v2.8.0) — thu thập + đối chiếu nhiều nguồn:
//   - 12 trực (Kiến Trừ Mãn Bình Định Chấp Phá Nguy Thành Thu Khai Bế) với bảng Nên/Kỵ
//     theo phongthuytuongminh.com "12 Trực chọn ngày giờ theo Thông Thư".
//   - 12 thần Hoàng Đạo / Hắc Đạo (Thanh Long, Minh Đường, Thiên Hình, Chu Tước, Kim Quỹ,
//     Bảo Quang, Bạch Hổ, Ngọc Đường, Thiên Lao, Huyền Vũ, Tư Mệnh, Câu Trần): bảng chi
//     tháng 1 (phongthuytuongminh.com bài 21), MỖI THÁNG dịch +2 chi — khớp cặp tháng i & i+6
//     ("tháng 1&7: Tý Sửu Thìn Tỵ Mùi Tuất hoàng đạo") và là tập cha của bảng Thọ Mai
//     Gia Lễ (vanhoaxahoi.com, lichngaytot.com: "tháng 1&7: Tý Sửu Tỵ Mùi").
//   - Giờ hoàng đạo theo ngày: bảng 6 cặp (invinhphat.com) — 2 dòng đã đối chiếu khớp
//     tuyệt đối với bài thơ lục bát tra giờ trên Wikipedia "Giờ hoàng đạo"
//     (Dần/Thân: "Đi Đứng Bình Yên Đến Đâu Cũng Được Người Quen Đón Chào" — giờ Đ = hoàng đạo).
// Chỉ mang tính tham khảo truyền thống, không thay thế lịch vạn niên chuyên dụng.
import { CHI } from './lunar.js';

/** 12 trực theo đúng thứ tự; index = (chi ngày − chi tháng + 12) % 12 (tháng 1 = Dần). */
const TRUC = [
  {
    name: 'Kiến', level: 'Ngày tốt (thứ cát)', meaning: 'Vạn vật sinh sôi, tráng kiện — ngày dựng xây sự nghiệp.',
    nen: ['Khởi sự, kiến tạo', 'Nhậm chức, thăng chức', 'Kết hôn', 'Nhập học, khảo thí', 'Xuất hành, cầu tài'],
    ky: ['Động thổ đại tu', 'Mở kho, đào giếng', 'Hạ thủy thuyền mới'],
  },
  {
    name: 'Trừ', level: 'Ngày tốt (thứ cát)', meaning: 'Tẩy trừ ác sát — tống cựu nghênh tân, bỏ điều cũ đón điều mới.',
    nen: ['Cầu phúc, tế phúc', 'Chữa bệnh, cầu thầy thuốc', 'Dọn dẹp, trừ bỏ điều cũ', 'Bán hàng, giao dịch', 'Mở bếp mới'],
    ky: ['Kết hôn', 'Đi xa, xuất hành', 'Ký thoả ước', 'Nhậm chức'],
  },
  {
    name: 'Mãn', level: 'Ngày tốt (thứ cát)', meaning: 'Đầy đủ, mỹ mãn, đầy kho.',
    nen: ['Kết hôn (giá thú)', 'Khai thị, giao dịch', 'Cầu tài, lập khế ước', 'Tế tự', 'Chăn nuôi'],
    ky: ['An táng (tạo táng)', 'Nhậm chức', 'Cầu thầy thuốc'],
  },
  {
    name: 'Bình', level: 'Ngày bình thường', meaning: 'Bình thường — làm việc ổn định, không khởi sự lớn.',
    nen: ['Tu tạo, sửa sang', 'Sửa đường, đổ mái', 'Kết hôn', 'Chăn nuôi', 'An sàng'],
    ky: ['Cầu phúc, tế phúc', 'Nhậm chức, khai thị', 'An táng'],
  },
  {
    name: 'Định', level: 'Ngày bình thường', meaning: 'Ổn định — việc gì đến cũng nên "định" cho vững.',
    nen: ['Tế tự', 'Kết hôn', 'Tạo ốc, sửa sang', 'Nhập học', 'Mở bếp mới', 'Lập khế ước'],
    ky: ['Tranh tụng, kiện cáo', 'Xuất hành xa', 'Giao thiệp lý lẽ'],
  },
  {
    name: 'Chấp', level: 'Ngày kém (tiểu hao)', meaning: 'Giữ gìn, thu nạp — hơi kém, nên làm việc nhỏ.',
    nen: ['Tạo ốc, tu tạo', 'Thu mua, lập khế ước', 'Tế tự', 'Kết hôn'],
    ky: ['Khai thị', 'Cầu tài', 'Xuất hành', 'Dời nhà'],
  },
  {
    name: 'Phá', level: 'Ngày xấu (đại hao)', meaning: 'Xung giữa ngày và tháng — đại sự không nên.',
    nen: ['Đập dỡ, phá thổ', 'Chữa bệnh, cầu y'],
    ky: ['Kết hôn', 'Ký kết, giao thiệp', 'Xuất hành', 'Dời nhà', 'Khởi công việc lớn'],
  },
  {
    name: 'Nguy', level: 'Ngày xấu (nguy kịch)', meaning: 'Nguy hiểm, kịch liệt — mọi việc lớn đều không nên.',
    nen: ['Tế tự', 'An sàng', 'Lấp chỗ hở'],
    ky: ['Leo núi, đi thuyền', 'Xuất hành', 'Kết hôn', 'An táng, dời nhà'],
  },
  {
    name: 'Thành', level: 'Ngày rất tốt (thượng cát)', meaning: 'Thành tựu — mọi việc khởi sự đều dễ thành công.',
    nen: ['Kết hôn', 'Khai trương, giao dịch', 'Động thổ, tu tạo', 'An sàng, dời nhà', 'Cầu tài, xuất hành', 'Dựng cột, thượng lương'],
    ky: ['Tố tụng, kiện cáo', 'Lừa dối, lung lay niềm tin'],
  },
  {
    name: 'Thu', level: 'Ngày rất tốt (thượng cát)', meaning: 'Thu hoạch — gặt hái thành quả.',
    nen: ['Tế phúc, cầu tự', 'Nhậm chức', 'Kết hôn, an sàng', 'Cầu học, nhập học', 'Giao dịch, mua bán', 'Lập kế ước'],
    ky: ['Cho vay', 'Hạ thủy thuyền mới, chạy xe mới', 'Phá thổ, an táng'],
  },
  {
    name: 'Khai', level: 'Ngày rất tốt (thượng cát)', meaning: 'Khai mở — mở đầu thuận lợi, thông suốt.',
    nen: ['Tế tự, cầu phúc', 'Khai trương, khai thị', 'Nhậm chức, nhập học', 'Tu tạo, động thổ', 'Xuất hành, dựng cột'],
    ky: ['Cho vay', 'Tố tụng'],
  },
  {
    name: 'Bế', level: 'Ngày xấu (bế tắc)', meaning: 'Âm dương bế tắc — ngày cuối của chu kỳ, nên lấp vá, tu bổ.',
    nen: ['Lấp lỗ, đào ao, tu ốc', 'Tế phúc', 'An táng'],
    ky: ['Khai thị, khai trương', 'Xuất hành', 'Cầu thầy thuốc, giải phẫu', 'Kết hôn'],
  },
];

/** 12 thần theo chi NGÀY của tháng 1 (Dần); mỗi tháng sau dịch +2 chi.
 *  good = sao Hoàng Đạo (cát), !good = sao Hắc Đạo (hung). */
const GODS = [
  { name: 'Thanh Long', good: true },
  { name: 'Minh Đường', good: true },
  { name: 'Thiên Hình', good: false },
  { name: 'Chu Tước', good: false },
  { name: 'Kim Quỹ', good: true },
  { name: 'Bảo Quang', good: true },
  { name: 'Bạch Hổ', good: false },
  { name: 'Ngọc Đường', good: true },
  { name: 'Thiên Lao', good: false },
  { name: 'Huyền Vũ', good: false },
  { name: 'Tư Mệnh', good: true },
  { name: 'Câu Trần', good: false },
];

/** Giờ hoàng đạo theo cặp chi ngày (Tý-Ngọ, Sửu-Mùi, …) — index = chi ngày % 6. */
const GOOD_HOUR_SETS = [
  [0, 1, 3, 6, 8, 9], // Tý, Ngọ
  [2, 3, 5, 8, 10, 11], // Sửu, Mùi
  [0, 1, 4, 5, 7, 10], // Dần, Thân
  [0, 2, 3, 6, 7, 9], // Mão, Dậu
  [2, 4, 5, 8, 9, 11], // Thìn, Tuất
  [1, 4, 6, 7, 10, 11], // Tỵ, Hợi
];

/** Khoảng giờ theo chi (Tý 23–1 … Hợi 21–23). */
export const HOUR_RANGES = ['23–1', '1–3', '3–5', '5–7', '7–9', '9–11', '11–13', '13–15', '15–17', '17–19', '19–21', '21–23'];

/**
 * Tổng hợp chất lượng một ngày ÂL.
 * @param {{day:number, month:number, leap?:boolean, jd:number}} l — kết quả toLunar()
 * @returns {{truc:object, god:{name:string,good:boolean}, goodHours:number[], badHours:number[]}|null}
 */
export function dayQuality(l) {
  if (!l || !l.jd) return null;
  const dayBranch = ((l.jd + 1) % 12 + 12) % 12; // trùng công thức canChiDay trong lunar.js
  const monthBranch = (l.month + 1) % 12; // tháng 1 = Dần
  const trucIdx = (dayBranch - monthBranch + 12) % 12;
  const base = (2 * (l.month - 1)) % 12; // 12 thần dịch +2 chi mỗi tháng
  const god = GODS[(dayBranch - base + 24) % 12];
  const goodHours = GOOD_HOUR_SETS[dayBranch % 6];
  const badHours = Array.from({ length: 12 }, (_, i) => i).filter((i) => !goodHours.includes(i));
  return { truc: TRUC[trucIdx], god, goodHours, badHours };
}
