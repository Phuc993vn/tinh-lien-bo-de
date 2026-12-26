// Lời hay theo ngày (ca dao – tục ngữ – lời Phật dạy) và ảnh Phật luân chuyển theo ngày –
// lấy từ dữ liệu app gốc Om Mani (trong project N2, assets/data/lich_content.json); sinh lại bằng scripts/import-n2-data.mjs.
export const DAILY_WISDOM = [{"id":1,"text":"Công cha như núi ngất trời\nNghĩa mẹ như nước biển Đông dâng cao.","source":"Ca dao Việt Nam"},{"id":2,"text":"Muốn sang thì bắc cầu Kiều\nMuốn con hay chữ thì yêu lấy thầy.","source":"Ca dao Việt Nam"},{"id":3,"text":"Một giọt máu đào hơn ao nước lã.","source":"Tục ngữ Việt Nam"},{"id":4,"text":"Lá lành đùm lá rách.","source":"Tục ngữ Việt Nam"},{"id":5,"text":"Một cây làm chẳng nên non\nBa cây chụm lại nên hòn núi cao.","source":"Ca dao Việt Nam"},{"id":6,"text":"Núi cao còn có núi cao hơn.","source":"Tục ngữ Việt Nam"},{"id":7,"text":"Chim khôn kêu tiếng ra ràng\nNgười khôn nói tiếng dịu dàng dễ nghe.","source":"Ca dao Việt Nam"},{"id":8,"text":"Lời nói chẳng mất tiền mua\nLựa lời mà nói cho vừa lòng nhau.","source":"Ca dao Việt Nam"},{"id":9,"text":"Ơn trời mưa móng thấm thía\nTrông trời trông đất, trông nắng trông mưa.","source":"Ca dao Việt Nam"},{"id":10,"text":"Uống nước nhớ nguồn, ăn quả nhớ kẻ trồng cây.","source":"Tục ngữ Việt Nam"},{"id":11,"text":"Nhà sạch thì mát, bát sạch ngon cơm.","source":"Tục ngữ Việt Nam"},{"id":12,"text":"Ăn trông núi, trông non\nĂn ngồi trông hướng, đặt bàn trông trời.","source":"Tục ngữ Việt Nam"},{"id":13,"text":"Kiến tha lâu cũng đầy tổ.","source":"Tục ngữ Việt Nam"},{"id":14,"text":"Có công mài sắt, có ngày nên kim.","source":"Tục ngữ Việt Nam"},{"id":15,"text":"Sông có khúc, người có lúc.","source":"Tục ngữ Việt Nam"},{"id":16,"text":"Trong cái rủi có cái may.","source":"Tục ngữ Việt Nam"},{"id":17,"text":"Một con ngựa đau, cả tàu bỏ cỏ.","source":"Tục ngữ Việt Nam"},{"id":18,"text":"Giận quá mất khôn.","source":"Tục ngữ Việt Nam"},{"id":19,"text":"Học ăn, học nói, học gói, học mở.","source":"Tục ngữ Việt Nam"},{"id":20,"text":"Biết thì thưa thốt, không biết thì dựa cột mà nghe.","source":"Tục ngữ Việt Nam"},{"id":21,"text":"Nước chảy đá mòn.","source":"Tục ngữ Việt Nam"},{"id":22,"text":"Đầu năm mua muối, cuối năm mua than.","source":"Tục ngữ Việt Nam"},{"id":23,"text":"Ngày 23 tháng Chạp, ông Công ông Táo về trời.","source":"Phong tục Việt Nam"},{"id":24,"text":"Non xanh nước biếc như tranh họa đồ.","source":"Truyện Kiều — Nguyễn Du"},{"id":25,"text":"Tâm là chủ, tâm là dẫn đầu của các pháp.","source":"Kinh Pháp Cú, câu 1"},{"id":26,"text":"Hận thù chẳng bao giờ được thỏa bằng hận thù; bỏ hận thù đi, hận thù mới tan.","source":"Kinh Pháp Cú, câu 5"},{"id":27,"text":"Chăm chỉ là con đường bất tử, lười biếng là con đường chết.","source":"Kinh Pháp Cú, câu 27"},{"id":28,"text":"Không có lửa nào bằng tham ái, không có tội nào bằng sân hận; không có hạnh phúc nào vượt trên an bình.","source":"Kinh Pháp Cú, câu 251"},{"id":29,"text":"Sức khỏe là lợi lạc tối thượng, biết đủ là của cải tối thượng.","source":"Kinh Pháp Cú, câu 204"},{"id":30,"text":"Hãy tự nương tựa vào chính mình, lấy chính mình làm hòn đảo cho chính mình.","source":"Lời Phật dạy (Kinh Đại Bát Niết)"}];

/** Ảnh cảnh Phật giáo trong ngày (đường dẫn trong public/), luân chuyển theo ngày trong năm.
 *  v2.9.1 (theo yêu cầu): TOÀN BỘ thay ảnh tượng Phật bằng 20 ảnh cảnh chùa / rừng trúc /
 *  nơi thanh tịnh — tạo bằng Gemini (tài khoản người dùng cho phép, đã xoá watermark
 *  sparkle tự động), nguồn + lời nhắc: assets/gemini/canh-daily-prompt.txt;
 *  ảnh gốc: assets/gemini/canh-daily/. Ảnh tượng cũ lưu ở assets/daily-buddha/. */
export const DAILY_IMAGES = [
  "n2/daily/canh_aosen.webp","n2/daily/canh_rungruc.webp",
  "n2/daily/canh_chuatre.webp","n2/daily/canh_trucsua.webp",
  "n2/daily/canh_bode.webp","n2/daily/canh_chuachieu.webp",
  "n2/daily/canh_tamquan.webp","n2/daily/canh_thienduong.webp",
  "n2/daily/canh_thapchuong.webp","n2/daily/canh_hanhlang.webp",
  "n2/daily/canh_bantho.webp","n2/daily/canh_denlong.webp",
  "n2/daily/canh_tranghat.webp","n2/daily/canh_thac.webp",
  "n2/daily/canh_duongda.webp","n2/daily/canh_cauda.webp",
  "n2/daily/canh_nuichua.webp","n2/daily/canh_baothap.webp",
  "n2/daily/canh_vuonchua.webp","n2/daily/canh_vuonthien.webp",
];
