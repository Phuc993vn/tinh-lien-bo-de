// Dữ liệu mẫu: 10 câu lời Phật dạy, danh hiệu niệm Phật, kệ hồi hướng, mức độ quét lá.

/** Mỗi ngày tự động đổi một câu (theo thứ tự ngày trong năm). */
export const DAILY_QUOTES = [
  { text: 'Giữ tâm thanh tịnh,\nvạn sự an nhiên.', source: 'Lời dạy thiền môn' },
  {
    text: 'Tâm đi trước tất cả.\nTâm tạo tác mọi việc.',
    source: 'Kinh Pháp Cú, kệ 1',
  },
  {
    text: 'Hận thù không thể dập tắt hận thù,\nchỉ có tình thương\nmới dập tắt được hận thù.',
    source: 'Kinh Pháp Cú, kệ 5',
  },
  {
    text: 'Không lửa nào bằng tham ái,\nkhông khổ nào bằng ngũ uẩn.',
    source: 'Kinh Pháp Cú, kệ 202',
  },
  {
    text: 'Thắng vạn quân\nkhông bằng tự thắng mình,\nđó là thắng lợi tối thượng.',
    source: 'Kinh Pháp Cú, kệ 103',
  },
  {
    text: 'Sống trăm năm chẳng thấy vô thường,\nkhông bằng một ngày thấy vô thường.',
    source: 'Kinh Pháp Cú, kệ 148',
  },
  {
    text: 'Như mẹ che chở đứa con một,\nhãy rộng tâm từ đến mọi chúng sinh.',
    source: 'Kinh Từ Bi (Metta Sutta)',
  },
  {
    text: 'Đừng xem nhẹ việc lành,\nnghĩ “rồi sẽ tự đến”.\nGiọt nước nhỏ mãi cũng đầy bình.',
    source: 'Kinh Pháp Cú, kệ 122',
  },
  {
    text: 'Hãy tự mình thắp đuốc lên,\nnương tựa Chánh pháp mà sống.',
    source: 'Kinh Đại Bát Niết-bàn',
  },
  {
    text: 'Tất cả chúng sinh đều có Phật tánh,\nđều có thể thành Phật.',
    source: 'Kinh Pháp Hoa',
  },
];

/** Câu nói của ngày hiện tại (đổi lúc 0h). */
export function quoteOfDay(date = new Date()) {
  const start = new Date(date.getFullYear(), 0, 0);
  const dayOfYear = Math.floor((date - start) / 86400000);
  return DAILY_QUOTES[dayOfYear % DAILY_QUOTES.length];
}

/** Danh hiệu niệm Phật có thể chọn. */
export const BUDDHA_NAMES = [
  'Nam Mô A Di Đà Phật',
  'Nam Mô Quán Thế Âm Bồ Tát',
  'Nam Mô Đại Thế Chí Bồ Tát',
  'Nam Mô Bổn Sư Thích Ca Mâu Ni Phật',
  'Nam Mô Dược Sư Lưu Ly Quang Vương Phật',
  'Nam Mô Địa Tạng Vương Bồ Tát',
  'Nam Mô Di Lặc Tôn Phật',
  'Nam Mô Văn Thù Sư Lợi Bồ Tát',
  'Nam Mô Phổ Hiền Bồ Tát',
];

/** Mục tiêu số câu niệm thường dùng. */
export const GOAL_PRESETS = [108, 324, 540, 1080, 2160, 3240, 5400];

/** Bài kệ hồi hướng công đức (Hán-Việt kèm nghĩa Việt). */
export const HOI_HUONG_KE = [
  { han: 'Nguyện dĩ thử công đức,', vi: 'Nguyện đem công đức này,' },
  { han: 'Trang nghiêm Phật Tịnh độ.', vi: 'Trang nghiêm cõi Phật thanh tịnh.' },
  { han: 'Thượng báo tứ trọng ân,', vi: 'Trên đền đáp bốn ơn nặng,' },
  { han: 'Hạ tế tam đồ khổ.', vi: 'Dưới cứu khổ ở ba đường.' },
  { han: 'Nhược hữu kiến văn giả,', vi: 'Nếu ai được thấy, được nghe,' },
  { han: 'Tất phát Bồ-đề tâm.', vi: 'Đều phát tâm Bồ-đề.' },
  { han: 'Tận thử nhất báo thân,', vi: 'Hết đời báo thân này,' },
  { han: 'Đồng sinh Cực lạc quốc.', vi: 'Cùng sinh về nước Cực lạc.' },
];

/** Mức độ quét lá: số lá mỗi phiên và nhịp nhạc thiền (ms mỗi hợp âm). */
export const SWEEP_LEVELS = [
  { id: 'Chậm rãi', leaves: 50, period: 11000 },
  { id: 'Vừa', leaves: 80, period: 7500 },
];
