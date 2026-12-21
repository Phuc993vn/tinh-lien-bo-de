// Dữ liệu mẫu: 10 câu lời Phật dạy, danh hiệu niệm Phật, kệ hồi hướng, mức độ quét lá.

/** Mỗi ngày tự động đổi một câu (theo thứ tự ngày trong năm). */
export const DAILY_QUOTES = [
  { text: 'Giữ tâm thanh tịnh,\nvạn sự an nhiên.', source: 'Lời dạy thiền môn' },
  { text: 'Tâm đi trước tất cả.\nTâm tạo tác mọi việc.', source: 'Kinh Pháp Cú, kệ 1' },
  { text: 'Hận thù không dập được hận thù,\nchỉ có tình thương mới làm được.', source: 'Kinh Pháp Cú, kệ 5' },
  { text: 'Không làm các điều ác,\nchuyên làm các điều lành.', source: 'Kinh Pháp Cú, kệ 183' },
  { text: 'Ngàn lời vô ích chẳng bằng\nmột lời làm tâm an ổn.', source: 'Kinh Pháp Cú, kệ 100' },
  { text: 'Tự thắng mình\nhơn thắng vạn quân.', source: 'Kinh Pháp Cú, kệ 103' },
  { text: 'Trăm năm không thấy vô thường,\nkhông bằng một ngày được thấy.', source: 'Kinh Pháp Cú, kệ 148' },
  { text: 'Như mẹ che chở đứa con một,\nhãy rộng tâm từ đến muôn loài.', source: 'Kinh Từ Bi (Metta Sutta)' },
  { text: 'Đừng xem nhẹ việc lành,\ngiọt nước nhỏ mãi cũng đầy bình.', source: 'Kinh Pháp Cú, kệ 122' },
  { text: 'Không lửa nào bằng tham ái,\nkhông khổ nào bằng ngũ uẩn.', source: 'Kinh Pháp Cú, kệ 202' },
  { text: 'Khỏe mạnh là lợi ích lớn nhất,\ntri túc là của cải lớn nhất.', source: 'Kinh Pháp Cú, kệ 204' },
  { text: 'Hãy tự mình thắp đuốc lên,\nnương tựa Chánh pháp mà sống.', source: 'Kinh Đại Bát Niết-bàn' },
  { text: 'Không tham tiếc quá khứ,\nkhông mong cầu tương lai.', source: 'Kinh Trung Bộ 131' },
  { text: 'Ai thấy được duyên khởi,\nngười ấy thấy được Pháp.', source: 'Kinh Trung Bộ 28' },
  { text: 'Chúng sinh ai cũng có Phật tánh,\nđều có thể thành Phật.', source: 'Kinh Pháp Hoa' },
];

/** Đổi ngẫu nhiên một câu mỗi lần tải lại ứng dụng. */
export function quoteOfDay() {
  return DAILY_QUOTES[QUOTE_INDEX];
}
const QUOTE_INDEX = Math.floor(Math.random() * DAILY_QUOTES.length);

/** Bài kệ hồi hướng công đức (lời tụng + lời giải nghĩa). */
export const HOI_HUONG_KE = [
  { han: 'Nguyện đem công đức này,', vi: 'Con xin dâng hết công đức vừa tạo được,' },
  { han: 'Hướng về khắp tất cả,', vi: 'Hướng về khắp mọi loài chúng sinh,' },
  { han: 'Đệ tử và chúng sanh,', vi: 'Cho đệ tử và muôn loài,' },
  { han: 'Đều trọn thành Phật đạo.', vi: 'Đều viên mãn con đường thành Phật.' },
];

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



/** Mức độ quét lá: số lá mỗi phiên và nhịp nhạc thiền (ms mỗi hợp âm). */
export const SWEEP_LEVELS = [
  { id: 'Chậm rãi', leaves: 50, period: 11000 },
  { id: 'Vừa', leaves: 80, period: 7500 },
];
