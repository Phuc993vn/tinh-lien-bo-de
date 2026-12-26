// Chuyển đổi Dương lịch ↔ Âm lịch Việt Nam (giờ UTC+7), kèm Can – Chi và ngày Trai.
import { LUNAR_DATA, LUNAR_START_YEAR } from '../data/lunarData.js';

const LUNAR_END_YEAR = LUNAR_START_YEAR + LUNAR_DATA.length - 1;

export const CAN = ['Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý'];
export const CHI = ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi'];
export const CONGIAP = ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi'];
export const WEEKDAYS = ['Chủ nhật', 'Thứ hai', 'Thứ ba', 'Thứ tư', 'Thứ năm', 'Thứ sáu', 'Thứ bảy'];

/** Mười ngày Trai (Thập trai nhật) theo ngày âm lịch. */
export const THAP_TRAI = [1, 8, 14, 15, 18, 23, 24, 28, 29, 30];

/** Số ngày Julius của một ngày Dương lịch (thuật toán Fliegel – Van Flandern). */
export function jdn(y, m, d) {
  const a = Math.floor((14 - m) / 12);
  const yy = y + 4800 - a;
  const mm = m + 12 * a - 3;
  return d + Math.floor((153 * mm + 2) / 5) + 365 * yy + Math.floor(yy / 4) - Math.floor(yy / 100) + Math.floor(yy / 400) - 32045;
}

export function fromJdn(j) {
  const a = j + 32044;
  const b = Math.floor((4 * a + 3) / 146097);
  const c = a - Math.floor((146097 * b) / 4);
  const d = Math.floor((4 * c + 3) / 1461);
  const e = c - Math.floor((1461 * d) / 4);
  const m = Math.floor((5 * e + 2) / 153);
  const day = e - Math.floor((153 * m + 2) / 5) + 1;
  const month = m + 3 - 12 * Math.floor(m / 10);
  const year = 100 * b + d - 4800 + Math.floor(m / 10);
  return { year, month, day };
}

const inRange = (y) => y >= LUNAR_START_YEAR && y <= LUNAR_END_YEAR;

/** Ngày Julius của mùng 1 tháng 1 (Tết) của một năm âm lịch. */
export function tetJdn(lunarYear) {
  return jdn(lunarYear, 1, 1) + (LUNAR_DATA[lunarYear - LUNAR_START_YEAR] >>> 17);
}

/** Danh sách các tháng của một năm âm lịch (tháng nhuận nằm ngay sau tháng thường cùng số). */
export function lunarMonths(lunarYear) {
  const code = LUNAR_DATA[lunarYear - LUNAR_START_YEAR];
  const leap = code & 0xf;
  const leapLen = (code >> 16) & 1 ? 30 : 29;
  const months = [];
  let jd = tetJdn(lunarYear);
  for (let m = 1; m <= 12; m++) {
    const len = (code >> (16 - m)) & 1 ? 30 : 29;
    months.push({ year: lunarYear, month: m, leap: false, jd, len });
    jd += len;
    if (leap === m) {
      months.push({ year: lunarYear, month: m, leap: true, jd, len: leapLen });
      jd += leapLen;
    }
  }
  return months;
}

function guessLunarYear(j) {
  const y = fromJdn(j).year;
  let ly = inRange(y) ? y : LUNAR_START_YEAR;
  while (inRange(ly - 1) && j < tetJdn(ly)) ly--;
  while (inRange(ly + 1) && j >= tetJdn(ly + 1)) ly++;
  return ly;
}

/**
 * Dương lịch → Âm lịch.
 * @returns {{day:number, month:number, year:number, leap:boolean, jd:number}|null}
 */
export function toLunar(year, month, day) {
  const j = jdn(year, month, day);
  if (!inRange(year)) return null;
  const ly = guessLunarYear(j);
  const m = [...lunarMonths(ly)].reverse().find((x) => x.jd <= j);
  if (!m || j - m.jd + 1 > m.len) return null;
  return { day: j - m.jd + 1, month: m.month, year: ly, leap: m.leap, jd: j };
}

/** Âm lịch → Dương lịch. Trả về null nếu ngày không tồn tại. */
export function toSolar(year, month, day, leap = false) {
  if (!inRange(year)) return null;
  const m = lunarMonths(year).find((x) => x.month === month && x.leap === leap);
  if (!m || day < 1 || day > m.len) return null;
  return fromJdn(m.jd + day - 1);
}

export const canChiYear = (lunarYear) => `${CAN[((lunarYear - 4) % 10 + 10) % 10]} ${CHI[((lunarYear - 4) % 12 + 12) % 12]}`;
export const canChiDay = (j) => `${CAN[((j + 9) % 10 + 10) % 10]} ${CHI[((j + 1) % 12 + 12) % 12]}`;

/**
 * Can – Chi của một tháng âm lịch. Tháng 1 (Dần) mang Can theo Can của năm:
 * Giáp/Kỷ → Bính, Ất/Canh → Mậu, Bính/Tân → Canh, Đinh/Nhâm → Nhâm, Mậu/Quý → Giáp.
 */
export const canChiMonth = (lunarYear, month) => {
  const yearCan = ((lunarYear - 4) % 10 + 10) % 10;
  const firstCan = [2, 4, 6, 8, 0][yearCan % 5];
  return `${CAN[(firstCan + (month - 1)) % 10]} ${CHI[(month + 1) % 12]}`;
};

const pad = (n) => String(n).padStart(2, '0');

/** "13/11", kèm " (nhuận)" nếu là tháng nhuận. */
export function lunarShort(l) {
  return `${l.day}/${l.month}${l.leap ? ' (nhuận)' : ''}`;
}

/** Tên gọi riêng trong tháng âm: Mùng 1, Rằm, hoặc số ngày. */
export function lunarDayLabel(l) {
  if (!l) return '';
  if (l.day === 1) return 'Mùng 1';
  if (l.day === 15) return 'Rằm';
  return String(l.day);
}

/** Thông tin ngày lễ trai: sóc, vọng, thập trai. */
export function traiInfo(l) {
  if (!l) return { soc: false, vong: false, trai: false };
  return { soc: l.day === 1, vong: l.day === 15, trai: THAP_TRAI.includes(l.day) };
}

/** Nhãn gọn để hiển thị trên ô lịch. */
export function traiLabel(l) {
  const t = traiInfo(l);
  if (t.soc) return 'Sóc';
  if (t.vong) return 'Vọng';
  if (t.trai) return 'Trai';
  return '';
}

/** Giờ công phu hằng ngày ở tự viện. */
export const PRACTICE_TIMES = [
  { time: '05:00', title: 'Tọa thiền sáng', note: '30 phút' },
  { time: '05:30', title: 'Tụng kinh sớm', note: 'Tâm Kinh · Chú Đại Bi' },
  { time: '11:00', title: 'Cúng ngọ, dụng cơ trai', note: '' },
  { time: '17:30', title: 'Niệm Phật tối', note: '10 vòng tràng hạt' },
  { time: '19:00', title: 'Tọa thiền tối · Hồi hướng', note: '20 phút' },
];

/** Định dạng "Thứ hai, 21/12/2026". */
export function solarLong(d) {
  const wd = WEEKDAYS[new Date(d.year, d.month - 1, d.day).getDay()];
  return `${wd}, ${d.day}/${pad(d.month)}/${d.year}`;
}
