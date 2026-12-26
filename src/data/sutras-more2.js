// Tịnh Liên Bồ Đề — Kinh sách sưu tầm thêm (đợt 2): 8 bài kinh/kệ mới, không trùng
// 18 bài đang có trong src/data/sutras.js và src/data/sutras-more.js. Chuẩn văn tự
// giống các file trước:
//   - Dòng `han` là bản Hán-Việt (Việt âm) của kinh văn cổ — phạm vi công cộng,
//     chép theo nguồn đã mở; các câu trích dài được đối chiếu thêm với văn gốc
//     chữ Hán (bản Đại Chánh tạng) trên zh.wikisource.org.
//   - Dòng `vi` và các block `text` là lời diễn đạt lại bằng văn giản dị,
//     không chép nguyên văn bản dịch của một dịch giả.
//
// Nguồn từng bài (đều đã mở và đối chiếu):
//   1. Kinh Vu Lan: quangduc.com/a7027 — kinh văn Hán-Việt trọn bộ Phật Thuyết
//      Vu Lan Bồn Kinh (Trúc Pháp Hộ dịch Hán, Tây Tấn; Đại Chánh tạng 685)
//      kèm bản dịch của HT. Thích Huyền Tôn; phần diễn nghĩa viết lại giản dị.
//   2. Kinh Chuyển Pháp Luân: vi.wikisource.org — bản Phật Thuyết Chuyển Pháp
//      Luân Kinh (An Thế Cao dịch Hán, Đại Chánh tạng 109); đối chiếu bản dịch
//      Pali (Tương Ưng 56.11) qua thuvienhoasen.org/a26929 (trang bị Cloudflare
//      chặn công cụ, đối chiếu qua trích dẫn tìm kiếm). Kinh thuộc Nam tạng,
//      không có bản Hán-Việt cổ, nên dòng `han` ghi lời kinh theo bản chuyển ngữ
//      truyền thống quen thuộc — cùng cách app đã dùng cho Kinh Pháp Cú (trích).
//   3. Kinh Tứ Thập Nhị Chương (trích 12 chương): vi.wikisource.org (bản số 784
//      Đại Chánh tạng, đủ 42 chương) + văn gốc chữ Hán bản Thủ Toại (Phật Tổ
//      tam kinh — bản lưu hành ở Việt Nam) trên zh.wikisource.org; tham khảo
//      phatgiao.org.vn/kinh-tu-thap-nhi-chuong-d78802.html (khảo luận truyền bản).
//   4. Lục Tổ Đàn Kinh (trích): thuongchieu.net — phẩm Hành Do (HT. Thích Thanh
//      Từ dịch và giảng); hai câu "tiên lập vô niệm vi tông..." và "chư Phật
//      diệu lý, phi quan văn tự" đối chiếu qua rongmotamhon.net (pdfbook/95,
//      bản kinh trọn bộ) trong kết quả tìm kiếm.
//   5. Kinh Địa Tạng Bổn Nguyện (trích): bachhac.net — phẩm 1 và phẩm 4 (bản HT.
//      Thích Trí Tịnh; Hán dịch Thiệt Xà Nan Đà, Đại Chánh tạng 412); câu nguyện
//      Quang Mục và đoạn hai vị vua đối chiếu văn gốc chữ Hán trên zh.wikisource.org.
//   6. Kinh Dược Sư (trích 12 đại nguyện): quangduc.com/a31777 — trọn kinh Dược
//      Sư Lưu Ly Quang Như Lai Bổn Nguyện Công Đức (Hán dịch Huyền Trang; bản
//      HT. Thích Trung Quán); nguyện 1–2 đối chiếu văn gốc chữ Hán trên
//      zh.wikisource.org (Đại Chánh tạng 450).
//   7. Kinh Viên Giác (trích chương Văn Thù): langnghiem.com/vi/chuong-van-thu
//      (kinh văn Hán-Việt + dịch + giảng); toàn bộ câu trích đối chiếu văn gốc
//      chữ Hán trên zh.wikisource.org (Hán dịch Phật Đà Đà La, đầu Đường).
//   8. Kinh Pháp Hoa (trích phẩm Phương Tiện): langnghiem.com/vi/kinh-phap-hoa-
//      pham-phuong-tien (kinh văn Hán-Việt + kệ); các câu trích đối chiếu văn gốc
//      chữ Hán trên zh.wikisource.org (Cưu Ma La Thập dịch Hán, phẩm 2).
//
// Phân bổ category theo yêu cầu: Vu Lan, Tứ Thập Nhị Chương, Đàn Kinh, Địa Tạng,
// Dược Sư, Viên Giác, Pháp Hoa → 'kinhdien'; Chuyển Pháp Luân → 'nguyenthuy';
// Đàn Kinh chọn 'kinhdien' vì là trích kinh (bản kệ Lục Tổ riêng đã nằm ở 'ke').
// LƯU Ý KHI NHẬP: 'nguyenthuy' là giá trị MỚI, chưa từng có trong dữ liệu app
// (src/data/sutras*.js chỉ dùng kinhdien/tinhdo/ke/thanchu/phothong) — cần thêm
// nhãn 'Kinh nguyên thủy' vào bảng CAT và hàng chip SUTRA_TABS (src/n2/data.js).

const SUTRAS_EXTRA2 = [
  // ─────────────────────────────────────────────────────────────────────────────
  // 1. KINH VU LAN (PHẬT THUYẾT VU LAN BỒN KINH)
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 'kinh-vu-lan',
    title: 'Kinh Vu Lan',
    subtitle: 'Phật Thuyết Vu Lan Bồn Kinh — kinh đại báo hiếu, Hán dịch: Trúc Pháp Hộ',
    categories: ['kinhdien'],
    description:
      'Bài kinh của mùa Vu Lan: Tôn giả Mục Kiền Liên dùng thần thông tìm mẹ, thấy mẹ đọa loài ngạ quỷ, bèn hỏi Phật cách cứu. Phật dạy phép cúng dường mười phương chúng tăng ngày rằm tháng bảy để bảy đời cha mẹ cùng được giải thoát.',
    blocks: [
      { type: 'text', text: 'Nam mô Đại Hiếu Mục Kiền Liên Bồ Tát Ma Ha Tát. (3 lần)' },
      { type: 'heading', text: 'Kinh văn' },
      {
        type: 'verse',
        han: 'Văn như thị: Nhứt thời Phật tại Xá Vệ Quốc, Kỳ Thọ Cấp Cô Độc Viên. Đại Mục Kiền Liên thỉ đắc lục thông, dục độ phụ mẫu, báo nhủ bộ chi ân. Tức dĩ đạo nhãn quán thị thế gian, kiến kỳ vong mẫu sanh ngạ quỷ trung, bất kiến ẩm thực. Mục Liên bi ai, tức dĩ bát thạnh phạn vãn hướng kỳ mẫu.',
        vi: 'Như vầy tôi nghe: Một thuở Phật ở nước Xá Vệ, trong vườn Kỳ Thọ Cấp Cô Độc. Bấy giờ ngài Đại Mục Kiền Liên vừa chứng được sáu phép thần thông, muốn cứu cha mẹ để đền ơn bú mớm nuôi nấng. Ngài dùng mắt đạo quán khắp thế gian, thấy mẹ đã khuất sanh vào loài ngạ quỷ, không được gì ăn uống. Mục Liên xót thương, bưng bát cơm đầy mang đến ngay chỗ mẹ.',
      },
      {
        type: 'verse',
        han: 'Mẫu đắc bát phạn, tiện dĩ tả thủ chướng bát, thạch thủ đoàn thực. Thực vị nhập khẩu, hóa thành hỏa thán, tiện bất đắc thực. Mục Liên đại khiếu, bi hào thế khấp, trì hoàn bạch Phật, cụ trần như thử.',
        vi: 'Mẹ nhận bát cơm, liền lấy tay trái che bát lại, tay phải bốc cơm. Cơm chưa kịp đưa vào miệng đã hóa thành than lửa, không sao ăn được. Mục Liên kêu khóc vang trời, đau đớn đưa bát trở về bạch Phật, kể lại đầu đuôi sự tình.',
      },
      {
        type: 'verse',
        han: 'Phật ngôn: Nhữ mẫu tội căn thâm kết, phi nhứt nhân lực sở nại hà. Nhữ tuy hiếu thuận, thanh động thiên địa, thiên thần địa kỳ, tà ma ngoại đạo, đạo sĩ, tứ thiên vương thần diệc bất năng nại hà. Đương tu thập phương chúng tăng oai thần chi lực, nãi đắc giải thoát.',
        vi: 'Phật dạy: Tội căn của mẹ ông kết quá sâu, không phải sức một mình ông gánh nổi. Ông dù hiếu thuận, tiếng kêu có vang động đất trời đi nữa, chư vị thiên thần, địa kỳ, tà ma ngoại đạo, đạo sĩ cho đến các vị tứ thiên vương hợp lại cũng chẳng lay chuyển được. Phải nhờ oai thần của mười phương chúng tăng, mẹ ông mới được giải thoát.',
      },
      { type: 'heading', text: 'Phép cứu tế Vu Lan bồn' },
      {
        type: 'verse',
        han: 'Phật cáo Mục Liên: Thập phương chúng tăng, thất nguyệt thập ngũ nhật, tăng tự tứ thời, đương vi thất thế phụ mẫu cập hiện tại phụ mẫu, ách nan trung giả, cụ phạn bá vị, ngũ quả, cấp quán bồn khí, hương du, đăng chúc, sàng phu, ngọa cụ, tận thế cam mỹ, dĩ trước bồn trung, cúng dường thập phương đại đức chúng tăng.',
        vi: 'Phật bảo Mục Liên: Đến ngày rằm tháng bảy, ngày chúng tăng mười phương tự tứ, ông hãy vì cha mẹ bảy đời và cha mẹ hiện tại còn đang trong ách nạn mà sắm đủ trăm món cơm canh thơm ngon, năm thứ quả ngọt, cùng đèn dầu, nệm mùng, hết thảy thứ gì tinh sạch quý tốt, đặt vào bồn Vu Lan, thành kính dâng cúng mười phương đại đức chúng tăng.',
      },
      {
        type: 'verse',
        han: 'Đương thử chi nhựt, nhứt thiết thánh chúng, hoặc tại sơn giang thiền định, hoặc đắc tứ đạo quả, hoặc tại thọ hạ kinh hành, hoặc lục thông tự tại, giáo hóa thinh văn, duyên giác, hoặc thập địa Bồ Tát đại nhân, quyền hiện Tỳ kheo, tại đại chúng trung giai đồng nhứt tâm, thọ bát hòa la phạn. Cụ thanh tịnh giới, thánh chúng chi đạo, kỳ đức uông dương.',
        vi: 'Ngày ấy, thánh chúng mười phương — kẻ đang thiền định nơi non nước, kẻ đã chứng bốn thánh quả, kẻ kinh hành dưới cội cây, kẻ được lục thông tự tại giáo hóa hàng thinh văn duyên giác, hoặc bậc thập địa Bồ Tát thị hiện làm Tỳ kheo — trong đại chúng đều cùng một lòng thọ bát cơm hòa la. Đạo hạnh của hàng thánh chúng đủ giới đức thanh tịnh, công đức mênh mông như biển.',
      },
      {
        type: 'verse',
        han: 'Kỳ hữu cúng dường thử đẳng tự tứ tăng giả, hiện thế phụ mẫu, lục thân quyến thuộc, đắc xuất tam đồ chi khổ, ưng thời giải thoát, y thực tự nhiên. Nhược phụ mẫu hiện tại giả, phước lạc bá niên. Nhược thất thế phụ mẫu, sanh thiên tự tại hóa sinh, nhập thiên hoa quang.',
        vi: 'Ai cúng dường được các vị tăng tự tứ ấy, thì cha mẹ sáu thân quyến thuộc hiện đời đều thoát khỏi khổ ba đường ác, đúng thời được giải thoát, cơm áo tự nhiên đầy đủ. Cha mẹ còn tại thế thì được phước vui trăm năm. Cha mẹ bảy đời về trước thì sanh lên cõi trời, tự tại hóa sinh, nhập vào cảnh ánh sáng trời hoa.',
      },
      { type: 'heading', text: 'Lời dặn chung cho người còn hiếu' },
      {
        type: 'verse',
        han: 'Phật ngôn: Đại thiện khoái vấn! Thiện nam tử, nhược Tỳ kheo, Tỳ kheo ni, quốc vương, thái tử, đại thần, tể tướng, tam công, bá quan, vạn dân thứ nhân, hành từ hiếu giả, giai ưng tiên vi sở sanh hiện tại phụ mẫu, quá khứ thất thế phụ mẫu, ư thất nguyệt thập ngũ nhật, Phật hoan hỷ nhật, tăng tự tứ nhật, dĩ bá vị phạn thực an Vu Lan bồn trung, thí thập phương tự tứ tăng.',
        vi: 'Phật dạy: Hỏi như thế thật là điều lành! Này thiện nam tử, tỳ kheo, tỳ kheo ni, vua chúa, thái tử, đại thần, tể tướng, tam công, bá quan cho đến muôn dân, ai muốn làm hạnh từ hiếu, đều nên trước hết vì đấng sinh thành hiện tại và cha mẹ bảy đời quá khứ, nhân ngày rằm tháng bảy — ngày Phật hoan hỷ, ngày chúng tăng tự tứ — sắm trăm món cơm thức ăn đặt vào bồn Vu Lan, dâng thí cho mười phương tăng tự tứ.',
      },
      {
        type: 'verse',
        han: 'Nguyện sử hiện tại phụ mẫu, thọ mạng bá niên vô bệnh, vô nhứt thiết khổ não chi hoạn; nãi chí thất thế phụ mẫu, ly ngạ quỷ khổ, sanh nhân thiên trung, phước lạc vô cực.',
        vi: 'Nguyện cho cha mẹ hiện tại sống trăm năm không bệnh tật, không một nỗi khổ não nào bức bách; đến cả cha mẹ bảy đời cũng lìa khỏi khổ ngạ quỷ, sanh về cõi người cõi trời, hưởng phước vui không cùng.',
      },
      {
        type: 'verse',
        han: 'Thị Phật đệ tử tu hiếu thuận giả, ưng niệm niệm trung thường ức phụ mẫu, nãi chí thất thế phụ mẫu. Niên niên thất nguyệt thập ngũ nhật, thường dĩ hiếu từ ức sở sanh phụ mẫu, vi tác Vu Lan bồn, thí Phật cập tăng, dĩ báo phụ mẫu trưởng dưỡng từ ái chi ân. Nhứt thiết Phật đệ tử ưng đương phụng trì thị pháp.',
        vi: 'Làm đệ tử Phật mà tu hạnh hiếu thuận, thì trong từng niệm phải luôn nhớ cha mẹ, cho đến cha mẹ bảy đời. Mỗi năm đến ngày rằm tháng bảy, lấy lòng hiếu từ nhớ đến đấng sinh thành mà làm lễ Vu Lan bồn, cúng dường Phật và Tăng, để báo đền ơn nuôi dưỡng từ ái. Tất cả đệ tử Phật đều nên phụng trì pháp này.',
      },
      { type: 'text', text: 'Trọn kinh kết: ngài Mục Kiền Liên và tứ chúng đệ tử đều hoan hỷ phụng hành; mẹ ngài nhờ công đức của Tam Bảo và oai thần chúng tăng, ngay trong ngày ấy thoát khỏi kiếp ngạ quỷ. Bát cơm trăm món là cái bát của lòng con; ngày rằm tháng bảy từ đó thành ngày Vu Lan báo hiếu — nhắc người còn cha còn mẹ mau giữ trọn chữ hiếu, kẻ mất cha mất mẹ tinh cần làm lành hồi hướng cho đấng sinh thành.' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // 2. KINH CHUYỂN PHÁP LUÂN
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 'kinh-chuyen-phap-luan',
    title: 'Kinh Chuyển Pháp Luân',
    subtitle: 'Bốn Chân Lý Cao Quý — bài thuyết pháp đầu tiên của Đức Phật tại vườn Lộc Uyển',
    categories: ['nguyenthuy'],
    description:
      'Sau khi thành đạo, Đức Phật đến vườn Lộc Uyển giảng bài pháp đầu tiên cho năm anh em Kiều Trần Như: tránh hai cực đoan, quay về Trung đạo, và lần đầu tiên chỉ rõ bốn chân lý về khổ và sự diệt khổ. Bánh xe pháp từ đó bắt đầu chuyển.',
    blocks: [
      { type: 'text', text: 'Sau bốn mươi chín ngày dưới cội bồ đề, Đức Phật nghĩ đến năm anh em Kiều Trần Như đang tu khổ hạnh ở vườn Lộc Uyển gần thành Ba La Nại, bèn đến thăm và giảng bài pháp đầu tiên. Bài giảng ấy gọi là "Chuyển Pháp Luân" — bánh xe pháp khởi chuyển, cũng là lúc Tam Bảo thành hình.' },
      { type: 'heading', text: 'Hai cực đoan và Trung đạo' },
      {
        type: 'verse',
        han: 'Hai việc cực đoan mà người xuất gia không nên theo: một là đắm chìm trong tham dục không có chí hướng thanh tịnh; hai là khổ hạnh tự hành hạ thân mình, không thể tinh tấn. Như Lai lìa khỏi hai cực đoan ấy mà giác ngộ Trung đạo.',
        vi: 'Này các tỳ kheo, có hai lối cực đoan người xuất gia không nên đi: một là đắm mình trong ngũ dục, buông thả theo tham lòng; hai là tự hành hạ thân xác theo lối khổ hạnh, ép mình đến kiệt sức. Cả hai lối ấy đều không đưa đến giác ngộ. Bỏ hai cực đoan đó, Như Lai chứng ngộ được con đường ở giữa.',
      },
      {
        type: 'verse',
        han: 'Trung đạo chính là Bát Chánh Đạo: chánh kiến, chánh tư duy, chánh ngữ, chánh nghiệp, chánh mệnh, chánh tinh tấn, chánh niệm, chánh định.',
        vi: 'Con đường ở giữa chính là tám bước chân chánh: thấy đúng, suy nghĩ đúng, nói đúng, làm đúng, sống đúng, nỗ lực đúng, ghi nhớ đúng và định tâm đúng.',
      },
      { type: 'heading', text: 'Đây là khổ — thánh đế' },
      {
        type: 'verse',
        han: 'Đây là khổ thánh đế: sinh là khổ, già là khổ, bệnh là khổ, chết là khổ; oán ghét mà phải gặp nhau là khổ, yêu thương mà phải xa lìa là khổ, cầu mong không được là khổ; tóm lại, năm uẩn chấp thủ là khổ.',
        vi: 'Đây là chân lý thánh về khổ: sinh là khổ, già là khổ, bệnh là khổ, chết là khổ; phải sống chung với người mình không thương là khổ, phải xa lìa người mình thương là khổ, mong cầu mà không toại là khổ; tóm gọn lại, ôm lấy thân tâm ngũ uẩn này chính là khổ.',
      },
      { type: 'heading', text: 'Đây là khổ tập — thánh đế' },
      {
        type: 'verse',
        han: 'Đây là khổ tập thánh đế: lòng ái dục theo duyên mà sinh ra ham thích, níu kéo theo duyên, không chịu buông; ấy là nguyên nhân làm nên khổ.',
        vi: 'Đây là chân lý thánh về nguồn khổ: tham ái sinh ra, cứ theo duyên mà ham muốn hết thứ này đến thứ kia, níu kéo không chịu dừng — chính lòng ái ấy là chỗ khổ tích tụ lại.',
      },
      { type: 'heading', text: 'Đây là khổ diệt — thánh đế' },
      {
        type: 'verse',
        han: 'Đây là khổ diệt thánh đế: tham ái kia đoạn tận, buông bỏ, xa lìa, giải thoát, không còn níu chấp — ấy là sự khổ hết.',
        vi: 'Đây là chân lý thánh về sự khổ hết: tham ái ấy được đoạn tận, buông xuống, dứt hẳn, không còn níu kéo — lúc đó khổ cũng theo đó mà tắt lịm.',
      },
      { type: 'heading', text: 'Đây là khổ diệt đạo — thánh đế' },
      {
        type: 'verse',
        han: 'Đây là khổ diệt đạo thánh đế: con đường tám bước chánh đưa đến sự diệt tận khổ, nên tu tập, nên làm cho thành.',
        vi: 'Đây là chân lý thánh về con đường diệt khổ: tám bước chân chánh ấy chính là con đường đưa đến chỗ khổ hết, cần siêng tu, cần làm cho thành tựu.',
      },
      { type: 'heading', text: 'Ba lần chuyển pháp luân' },
      {
        type: 'verse',
        han: 'Bốn chân đế được ba lần chuyển, mười hai lần hành: đây là khổ — ta đã biết; đây là tập — ta đã đoạn; đây là diệt — ta đã chứng; đây là đạo — ta đã tu.',
        vi: 'Bốn chân lý được chuyển ba lượt, thành mười hai phần: với mỗi chân lý, Phật nêu rõ, khuyên tu, rồi tự chứng là mình đã làm tròn. Chân lý nào chưa tự thân chứng ngộ, Phật không tuyên bố là bậc giác ngộ.',
      },
      { type: 'text', text: 'Phật giảng vừa dứt, tôn giả Kiều Trần Như liền khởi lên con mắt thấy pháp trong sạch: "Phàm điều gì có tính chất sinh khởi, tất cả đều có tính chất diệt đi." Phật khen: "Lành thay, Kiều Trần Như đã hiểu rồi!" — từ đó ngài còn mang tên A Nhã Kiều Trần Như (Kiều Trần Như đã biết). Năm vị tỳ kheo lần lượt đắc quả, chúng tăng đầu tiên của Phật thành hình: Tam Bảo tròn đủ.' },
      { type: 'text', text: 'Trích theo kinh Chuyển Pháp Luân (Tương Ưng Bộ 56.11, tạng Pa-li) đối chiếu bản Phật Thuyết Chuyển Pháp Luân Kinh do ngài An Thế Cao dịch Hán (Đại Chánh tạng 109); phần diễn nghĩa viết lại bằng văn giản dị.' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // 3. KINH TỨ THẬP NHỊ CHƯƠNG (TRÍCH)
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 'kinh-tu-thap-nhi-chuong',
    title: 'Kinh Tứ Thập Nhị Chương (trích)',
    subtitle: 'Bộ kinh đầu tiên dịch sang chữ Hán — trích mười hai chương quen thuộc nhất',
    categories: ['kinhdien'],
    description:
      'Tứ thập nhị chương là bộ kinh được xem là bản kinh đầu tiên đặt chân sang Trung Hoa, do hai ngài Ca Diếp Ma Đằng và Trúc Pháp Lan dịch thời Hậu Hán. Bốn mươi hai chương ngắn gọn như bốn mươi hai viên pháp — bản trích chọn mười hai chương lưu truyền nhất.',
    blocks: [
      { type: 'text', text: 'Thuở Hán Minh Đế mộng thấy người vàng, phái đoàn sang Tây Vực cầu pháp; hai ngài Ca Diếp Ma Đằng và Trúc Pháp Lan mang kinh về, dịch tại chùa Bạch Mã. Bộ kinh bốn mươi hai chương từ đó đi vào nhà Thiền Việt Nam, được tụng trong nhiều thời khóa. Đây là trích mười hai chương nổi tiếng nhất.' },
      { type: 'heading', text: 'Xuất gia làm Sa môn' },
      {
        type: 'verse',
        han: 'Phật ngôn: Từ thân xuất gia, thức tâm đạt bổn, giải vô vi pháp, danh viết sa môn. Thường hành nhị bá ngũ thập giới, tấn thoái thanh tịnh, vi tứ chân đạo hạnh, thành A la hán.',
        vi: 'Phật dạy: Từ biệt thân quyến mà xuất gia, hiểu rõ nguồn tâm, đạt tới gốc tánh, hiểu thấu pháp vô vi — gọi là Sa môn. Thường giữ hai trăm năm mươi giới, tiến thoái đều thanh tịnh, tu bốn đạo hành chân thật, được thành A la hán.',
      },
      {
        type: 'verse',
        han: 'Phật ngôn: Xuất gia sa môn giả, đoạn dục khứ ái, thức tự tâm nguyên, đạt Phật thâm lý, ngộ vô vi pháp. Nội vô sở đắc, ngoại vô sở cầu; tâm bất hệ đạo, diệc bất kết nghiệp; vô niệm vô tác, phi tu phi chứng; bất lịch chư vị, nhi tự tùng tối, danh chi vi đạo.',
        vi: 'Phật dạy: Người xuất gia làm Sa môn thì dứt dục bỏ ái, biết rõ nguồn tâm mình, thông suốt lý sâu của Phật, ngộ nhập pháp vô vi. Trong không có gì được, ngoài không có gì cầu; tâm không buộc vào đạo, cũng không kết nghiệp; không niệm không làm, không tu không chứng; không trải từng vị mà tự lên chỗ cao nhất — đó gọi là Đạo.',
      },
      {
        type: 'verse',
        han: 'Phật ngôn: Thát trừ tu phát nhi vi sa môn, thọ đạo pháp giả, khứ thế tư tài, khất cầu thủ túc. Nhật trung nhất thực, thụ hạ nhứt túc, thận vật tái hĩ. Sử nhân ngu tế giả, ái dữ dục dã.',
        vi: 'Phật dạy: Cạo râu tóc mà làm Sa môn, thọ đạo pháp thì bỏ của cải thế gian, đi khất thực vừa đủ dùng. Ngày ăn một bữa, đêm ngủ dưới gốc cây, đừng thêm lần thứ hai. Cái làm người ngu muội che lấp chính là ái và dục.',
      },
      { type: 'heading', text: 'Ác tự trở về mình' },
      {
        type: 'verse',
        han: 'Tử dĩ lễ tòng nhân, kỳ nhân bất nạp, lễ quy tử hồ? — Kim tử mạ ngã, ngã kim bất nạp, tử tự trì họa, quy cập tử thân hĩ. Do hưởng ứng thanh, ảnh chi tùy hình, chung vô miễn ly, thận vật vi ác.',
        vi: 'Người đem lễ vật tặng người khác, nếu người kia không nhận, thì lễ vật có về lại với mình chăng? Nay ông mắng Ta, Ta không nhận — ông tự mang họa về thân mình vậy. Như tiếng vang theo tiếng, như bóng theo hình, không sao tránh khỏi — hãy thận trọng, đừng làm điều ác.',
      },
      {
        type: 'verse',
        han: 'Ác nhân hại hiền giả, do ngưỡng thiên nhi thoả: thoả bất chí thiên, hoàn tùng kỷ đọa. Nghịch phong dương trần, trần bất chí bỉ, hoàn bản kỷ thân. Hiền bất khả vũ, họa tất diệt kỷ.',
        vi: 'Kẻ ác hại người hiền khác nào ngửa mặt lên trời mà nhổ nước bọt: nước bọt không tới trời, rơi xuống ôm lấy chính mình. Cũng như nghịch gió mà tung bụi: bụi không tới người kia, lại làm bẩn thân mình. Người hiền không thể hủy hoại; họa tất quay về diệt kẻ ác.',
      },
      { type: 'heading', text: 'Những điều khó' },
      {
        type: 'verse',
        han: 'Phật ngôn: Nhân hữu nhị thập nan: Bần cùng bố thí nan, hào quý học đạo nan, khí mạng tất tử nan, đắc đổ Phật kinh nan, sinh trị Phật thế nan.',
        vi: 'Phật dạy: Người đời có hai mươi điều khó: nghèo mà bố thí là khó; sang giàu mà học đạo là khó; bỏ thân mạng chấp nhận cái chết là khó; được xem kinh Phật là khó; sanh gặp thời có Phật ở đời là khó.',
      },
      { type: 'heading', text: 'Ánh sáng và vô ngã' },
      {
        type: 'verse',
        han: 'Phật ngôn: Phù kiến đạo giả, thí như trì cự, nhập minh thất trung, kỳ minh tức diệt, nhi minh độc tồn. Học đạo kiến đế, vô minh tức diệt, nhi minh thường tồn hĩ.',
        vi: 'Phật dạy: Kẻ thấy đạo ví như cầm đuốc bước vào phòng tối: bóng tối liền tan, ánh sáng còn lại. Học đạo mà thấy được chân lý thì vô minh tan mất, ánh sáng trí tuệ thường còn.',
      },
      {
        type: 'verse',
        han: 'Phật ngôn: Đương niệm thân trung tứ đại, các tự hữu danh, đô vô ngã giả. Ngã ký đô vô, kỳ như huyễn nhĩ.',
        vi: 'Phật dạy: Hãy quán trong thân này chỉ có bốn đại đất nước gió lửa, mỗi thứ có tên riêng, nào có cái ta. Cái ta đã không có, thì thân này cũng như ảo thuật hiện ra mà thôi.',
      },
      { type: 'heading', text: 'Khúc gỗ trôi ra biển' },
      {
        type: 'verse',
        han: 'Phật ngôn: Phù vi đạo giả, do mộc tại thủy, tuần lưu nhi hành, bất xúc lưỡng ngạn, bất vi nhân thủ, bất vi quỷ thần sở che, bất vi hồi lưu sở trụ, diệc bất hủ bại; ngô bảo thử mộc quyết định nhập hải. Học đạo chi nhân, bất vi tình dục sở hoặc, bất vi chúng tà sở nhiễu, tinh tấn vô vi, ngô bảo thử nhân tất đắc đạo hĩ.',
        vi: 'Phật dạy: Người tu đạo như khúc gỗ giữa dòng nước, xuôi theo nước mà trôi, không đụng hai bờ, không bị người vớt, không bị quỷ thần cản, không bị xoáy nước giữ, cũng không mục nát — Ta bảo đảm khúc gỗ ấy tất ra tới biển. Người học đạo không bị tình dục làm mê mờ, không bị các tà làm nhiễu loạn, tinh tấn tu pháp vô vi — Ta bảo đảm người ấy tất đạt đạo.',
      },
      {
        type: 'verse',
        han: 'Phật ngôn: Nhân tùng ái dục sinh ưu, tùng ưu sinh bố; nhược ly ư ái, hà ưu hà bố?',
        vi: 'Phật dạy: Người ta vì ái dục mà sinh lo, vì lo mà sinh sợ. Lìa được ái dục rồi, còn lo gì nữa, còn sợ gì nữa?',
      },
      { type: 'heading', text: 'Mạng người và thế gian' },
      {
        type: 'verse',
        han: 'Phật vấn sa môn: Nhân mạng tại kỷ gian? Đối viết: Sổ nhật gian. Phật ngôn: Tử vị tri đạo. Phục vấn nhứt sa môn: Đối viết: Phạn thực gian. Phật ngôn: Tử vị tri đạo. Phục vấn nhứt sa môn: Đối viết: Hô hấp gian. Phật ngôn: Thiện tai! Tử tri đạo hĩ.',
        vi: 'Phật hỏi một Sa môn: Mạng người dài bao lâu? Đáp: Độ vài ngày. Phật bảo: Ông chưa hiểu đạo. Hỏi Sa môn khác: Đáp: Chừng một bữa cơm. Phật bảo: Ông cũng chưa hiểu đạo. Hỏi Sa môn thứ ba: Đáp: Chỉ trong một hơi thở. Phật khen: Lành thay! Ông thật đã hiểu đạo.',
      },
      {
        type: 'verse',
        han: 'Phật ngôn: Ngô thị vương hầu chi vị, như quá tịch trần; thị kim ngọc chi bảo, như ngõa lịch; thị hoàn tố chi phục, như tệ bạch; thị đại thiên giới, như nhứt ha tử.',
        vi: 'Phật dạy: Ta nhìn ngôi vương hầu như hạt bụi bay qua khe cửa; nhìn vàng ngọc châu báu như ngói sỏi; nhìn áo gấm lụa là như tấm vải rách; nhìn cả cõi đại thiên như một hạt ha-lê-lặc nhỏ bé.',
      },
      { type: 'text', text: 'Bộ kinh đầy đủ gồm bốn mươi hai chương. Trích theo bản lưu hành ở Việt Nam (bản chú giải của ngài Thủ Toại trong bộ Phật Tổ tam kinh), đối chiếu bản kinh số 784 Đại Chánh tạng; phần diễn nghĩa viết lại bằng văn giản dị.' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // 4. LỤC TỔ ĐÀN KINH (TRÍCH)
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 'luc-to-dan-kinh-trich',
    title: 'Lục Tổ Đàn Kinh (trích)',
    subtitle: 'Kinh Pháp Bảo Đàn — những đoạn nổi tiếng trong duyên khởi đạo và lời dạy của Lục Tổ Huệ Năng',
    categories: ['kinhdien'],
    description:
      'Cuộc đời và lời dạy của Thiền sư Huệ Năng: người bán củi nghe kinh Kim Cang liền ngộ, một kệ "bổn lai vô nhất vật" nhận được y bát, và những chỉ dạy "vô niệm, vô tướng, vô trụ" làm nên tinh thần Thiền tông. Kinh do đệ tử ghi lại, là văn bản Thiền duy nhất được xem như kinh.',
    blocks: [
      { type: 'text', text: 'Đời Đường, Huệ Năng quê Tân Châu, mồ côi cha, đi bán củi nuôi mẹ. Một hôm nghe khách tụng kinh Kim Cang, tâm liền khai ngộ, được người giúp bạc nuôi mẹ rồi đến chùa Đông Thiền ở Huỳnh Mai yết kiến Ngũ Tổ Hoằng Nhẫn. Toàn bộ sự tích và lời dạy sau này được đệ tử ghi lại thành Kinh Pháp Bảo Đàn.' },
      { type: 'heading', text: 'Chỉ cầu làm Phật' },
      {
        type: 'verse',
        han: 'Tổ vấn: Nhữ dục cầu hà vật? Huệ Năng đối viết: Đệ tử thị Lãnh Nam Tân Châu bách tính, vi kỳ lễ Phật, bất cầu dư vật, duy cầu tác Phật. Nhân tuy hữu nam bắc, Phật tánh bản vô nam bắc; liêu liêu thân dữ hòa thượng bất đồng, Phật tánh hà hữu sai biệt?',
        vi: 'Ngũ Tổ hỏi: Ngươi từ phương nào đến, cầu chuyện gì? Huệ Năng đáp: Đệ tử là dân Tân Châu đất Lãnh Nam, từ xa đến lễ Thầy; chẳng cầu gì khác, chỉ cầu làm Phật. Ngũ Tổ trêu: Người Lãnh Nam lại là kẻ quê mùa, sao kham làm Phật? Huệ Năng đáp: Người tuy có nam bắc, Phật tánh vốn không có nam bắc; thân kẻ quê mùa này cùng Hòa thượng chẳng đồng, Phật tánh đâu có sai khác.',
      },
      { type: 'heading', text: 'Hai bài kệ' },
      {
        type: 'verse',
        han: 'Thân thị Bồ đề thụ, tâm như minh cảnh đài. Thời thời cần phất sẩy, vật sử nhiễm trần ai.',
        vi: 'Kệ của Thần Tú: Thân là cây Bồ đề, tâm như đài gương sáng; suốt ngày phải lau chùi, chớ để bụi trần bám vào. Kệ dạy công phu siêng năng của người sơ cơ.',
      },
      {
        type: 'verse',
        han: 'Bồ đề bản vô thụ, minh cảnh diệc phi đài. Bản lai vô nhất vật, hà xứ nhã trần ai?',
        vi: 'Kệ của Huệ Năng đối lại: Bồ đề vốn không có cây, gương sáng cũng chẳng phải đài; xưa nay không có một vật, chỗ nào dính bụi trần này? Kệ chỉ thẳng bản tánh vốn sạch, chẳng có gì để lau.',
      },
      { type: 'heading', text: 'Đêm truyền y bát' },
      {
        type: 'verse',
        han: 'Ngũ Tổ dĩ cà sa che vi, bất linh nhân kiến, vị thuyết Kim Cang kinh; chí ưng vô sở trụ nhi sinh kỳ tâm, Huệ Năng ngôn hạ đại ngộ, nhứt thiết vạn pháp bất ly tự tánh: Hà kỳ tự tánh bổn tự thanh tịnh! Hà kỳ tự tánh bổn bất sinh diệt! Hà kỳ tự tánh bổn tự cụ túc! Hà kỳ tự tánh bổn vô động dao! Hà kỳ tự tánh năng sinh vạn pháp!',
        vi: 'Canh ba, Ngũ Tổ lấy cà sa che kín quanh, vì Huệ Năng giảng kinh Kim Cang. Đến câu "Ưng vô sở trụ nhi sinh kỳ tâm", Huệ Năng ngay lời ấy đại ngộ, thưa: Đâu ngờ tự tánh vốn tự thanh tịnh! Đâu ngờ tự tánh vốn không sinh diệt! Đâu ngờ tự tánh vốn tự đầy đủ! Đâu ngờ tự tánh vốn không dao động! Đâu ngờ tự tánh hay sinh muôn pháp!',
      },
      {
        type: 'verse',
        han: 'Bất thức tự bổn tâm, học pháp vô ích; nhược thức tự bổn tâm, kiến tự bổn tánh, tức danh đại phu, thiên nhân sư, Phật.',
        vi: 'Ngũ Tổ ấn chứng: Chưa nhận ra bản tâm mình, học pháp vô ích; nếu nhận ra bản tâm, thấy được bản tánh, tức là bậc trượng phu, thầy của trời người, là Phật.',
      },
      { type: 'heading', text: 'Huệ Minh hỏi đạo' },
      {
        type: 'verse',
        han: 'Bất tư thiện, bất tư ác, chính dữ ma thời, na cá thị Minh thượng tọa bổn lai diện mục?',
        vi: 'Sau khi nhận y bát, Huệ Năng bị Huệ Minh đuổi kịp xin pháp. Huệ Năng bảo: Không nghĩ thiện, không nghĩ ác — ngay lúc ấy, cái gì là bộ mặt thật xưa nay của thượng tọa Minh? Huệ Minh nghe câu ấy liền đại ngộ.',
      },
      { type: 'heading', text: 'Gió động, phướn động' },
      {
        type: 'verse',
        han: 'Thử phi phong động, phi phan động, nhân giả tâm động.',
        vi: 'Mười lăm năm ẩn trong đám thợ săn, Huệ Năng ra hoằng pháp. Nghe hai vị tăng cãi nhau vì gió động hay phướn động, Huệ Năng nói: Không phải gió động, không phải phướn động, tâm các ngươi động.',
      },
      { type: 'heading', text: 'Vô niệm — vô tướng — vô trụ' },
      {
        type: 'verse',
        han: 'Ngô thử pháp môn, tùng thượng dĩ lai, tiên lập vô niệm vi tông, vô tướng vi thể, vô trụ vi bổn.',
        vi: 'Pháp môn này từ các vị Tổ trước truyền lại, đặt nền trước nhất: vô niệm làm tông chỉ, vô tướng làm thể tánh, vô trụ làm gốc.',
      },
      { type: 'text', text: 'Vô niệm không phải là ngừng hết nghĩ tưởng, mà là niệm khởi lên mà không dính mắc, không để lòng chạy theo cảnh. Vô tướng là ngoài cảnh không chấp vào tướng. Vô trụ là tâm đi đến đâu cũng chẳng nán lại bám một chỗ nào. Nơi khác trong kinh, Lục Tổ còn tóm gọn: ngoài lìa mọi tướng là thiền, trong không loạn là định.' },
      { type: 'heading', text: 'Chư Phật diệu lý' },
      {
        type: 'verse',
        han: 'Chư Phật diệu lý, phi quan văn tự.',
        vi: 'Cái đạo mầu nhiệm của chư Phật không liên quan gì đến chữ nghĩa.',
      },
      { type: 'text', text: 'Ni sư Vô Tận Tạng từng cầm kinh Niết Bàn đến hỏi; Huệ Năng bảo: Chữ tôi không biết, nghĩa xin đem nói. Ni sư hỏi: Chữ còn không biết, lấy gì hiểu nghĩa? Ngài đáp: Nghĩ của chư Phật chẳng ở trong văn tự — người mê lầm mới đi tìm ở chữ; người ngộ thì xoay về tâm mình. Câu "phi quan văn tự" từ đó thành cửa ngõ cho cả một dòng Thiền.' },
      { type: 'text', text: 'Trích phẩm Hành Do và các lời dạy trong Kinh Pháp Bảo Đàn (bản HT. Thích Thanh Từ dịch và giảng, Thiền viện Thường Chiếu); bản kệ riêng đã có trong bài Kệ Lục Tổ; diễn nghĩa bằng văn giản dị.' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // 5. KINH ĐỊA TẠNG BỔN NGUYỆN (TRÍCH)
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 'kinh-dia-tang-trich',
    title: 'Kinh Địa Tạng Bổn Nguyện (trích)',
    subtitle: 'Đại nguyện độ sinh và hiếu đạo cứu mẹ — Hán dịch: Thiệt Xà Nan Đà',
    categories: ['kinhdien'],
    description:
      'Kinh của vị Bồ Tát nguyện lớn bậc nhất: trong vô lượng kiếp, vì cứu mẹ và vì độ hết chúng sinh tội khổ mà tự nguyện chậm thành Phật. Trích các đoạn bổn nguyện nổi tiếng: trưởng giả tử, thánh nữ cứu mẹ, hai vị vua và Quang Mục nữ.',
    blocks: [
      { type: 'text', text: 'Đức Phật lên cung trời Đao Lợi vì mẹ mà thuyết pháp; chư Phật mười phương cùng đến khen công hạnh của Bồ Tát Địa Tạng — vị đã độ, đang độ và sẽ độ vô lượng chúng sinh. Ngài Văn Thù hỏi: Nhân duyên gì mà oai thần thệ nguyện của Ngài sâu rộng đến thế? Phật kể lại bốn kiếp bổn nguyện.' },
      { type: 'heading', text: 'Lời nguyện lớn' },
      {
        type: 'verse',
        han: 'Địa ngục vị không, thệ bất thành Phật; chúng sinh độ tận, phương chứng Bồ đề.',
        vi: 'Địa ngục còn chưa trống, thề chưa thành Phật; chúng sinh độ hết rồi, mới chứng Bồ đề. Bốn câu tán này được xướng lên trước mỗi thời kinh Địa Tạng, là lời trọn vẹn nhất về bản nguyện của Ngài.',
      },
      { type: 'heading', text: 'Bốn kiếp bổn nguyện' },
      { type: 'text', text: 'Kiếp thứ nhất, Ngài làm con trai một vị trưởng giả, thấy đức Sư Tử Phấn Tấn Cụ Túc Vạn Hạnh Như Lai tướng tốt trang nghiêm, bèn hỏi Phật tu hạnh gì mà được như thế. Phật dạy: Muốn được thân tướng ấy, phải lâu xa độ thoát hết thảy chúng sinh đang khổ. Người con trai liền phát nguyện: Từ nay đến tột số kiếp vị lai, con vì chúng sinh tội khổ mà bày đặt phương tiện, làm cho họ đều được giải thoát cả rồi, con mới thành Phật đạo.' },
      { type: 'text', text: 'Kiếp thứ hai, Ngài làm con gái dòng Bà La Môn, mẹ mất vì tin tà khinh Tam Bảo, đọa vào ngục Vô Gián. Người con gái bán hết nhà đất, sắm hương hoa cúng dường đức Giác Hoa Định Tự Tại Vương Như Lai, rồi ngồi ngay thẳng niệm danh Phật suốt ngày đêm. Nhờ sức niệm Phật, thần thức của người con gái đến tận bờ biển nghiệp, được quỷ vương Vô Độc chỉ rõ; mẹ đã được sanh về cõi trời nhờ phước con làm. Người con gái đối trước Phật phát thệ: Từ nay nhẫn đến đời vị lai, chúng sinh nào mắc tội khổ, con nguyện bày phương tiện cho họ đều được giải thoát.' },
      {
        type: 'verse',
        han: 'Nhất vương phát nguyện tảo thành Phật giả, tức Nhất Thiết Trí Thành Tựu Như Lai thị; nhất vương phát nguyện, nhược bất tiên độ tội khổ, linh thị an lạc, đắc chí Bồ đề, ngã chung vị nguyện thành Phật giả, tức Địa Tạng Bồ Tát thị.',
        vi: 'Kiếp thứ ba, Ngài làm vua một nước nhỏ, kết bạn với vua nước láng giềng; hai vua cùng hành mười điều lành lợi dân. Dân chúng phần nhiều làm ác, hai vua bàn cách cứu. Một vua nguyện: Tôi nguyện sớm thành Phật, rồi độ hết dân chúng ấy cho đều được giải thoát. Một vua nguyện: Nếu tôi chưa độ hết kẻ tội khổ, chưa cho họ được an vui chứng Bồ đề, thì tôi thề chưa chịu thành Phật. Vua nguyện sớm thành Phật là đức Nhất Thiết Trí Thành Tựu Như Lai; vua nguyện sau cùng chính là Địa Tạng Bồ Tát.',
      },
      { type: 'heading', text: 'Quang Mục nữ cứu mẹ' },
      { type: 'text', text: 'Kiếp thứ tư, Ngài làm thiếu nữ Quang Mục. Mẹ quá quen miệng, chỉ ưa ăn cá con tôm con, tính ra hơn nghìn muôn mạng, nên khi mất bị đọa vào đại địa ngục. Một vị La Hán đi giáo hóa nhận lễ cúng của nàng, nhập định quán sát rồi thương xót chỉ cách: Hãy lấy lòng chí thành niệm danh đức Thanh Tịnh Liên Hoa Mục Như Lai, lại vẽ đắp tượng Phật mà thờ. Quang Mục làm y như lời; đêm mộng thấy Phật thân vàng sáng như núi Tu Di phóng quang bảo rằng: Mẹ ngươi sẽ sanh vào nhà ngươi, vừa biết đói lạnh là biết nói. Quả nhiên con gái tì trong nhà sanh một đứa trẻ, chưa đầy ba ngày đã biết nói, khóc mà thưa: Con là mẹ của nàng, kiếp này đọa làm kẻ hạ tiện, năm mười ba tuổi lại phải đọa vào ngục; nàng có cách gì cứu mẹ? Quang Mục nghe biết ngay là mẹ, nghẹn ngào khóc lóc, đối trước tượng Phật mà phát nguyện lớn:' },
      {
        type: 'verse',
        han: 'Nguyện ngã tự kim nhật hậu, đối Thanh Tịnh Liên Hoa Mục Như Lai tượng tiền, khước hậu bách thiên vạn ức kiếp trung, ưng hữu thế giới, sở hữu địa ngục cập tam ác đạo chư tội khổ chúng sinh, thệ nguyện cứu bạt, linh ly địa ngục ác thú, súc sinh, ngạ quỉ đẳng; như thị tội báo đẳng nhân, tận thành Phật cánh, ngã nhiên hậu phương thành Chánh Giác.',
        vi: 'Từ ngày hôm nay, trước tượng đức Thanh Tịnh Liên Hoa Mục Như Lai, con nguyện rằng: suốt trăm nghìn muôn ức kiếp về sau, ở bất cứ thế giới nào, tất cả chúng sinh tội khổ trong địa ngục và ba đường ác, con thề cứu vớt cho họ thoát khỏi địa ngục, súc sinh, ngạ quỷ; những kẻ mang tội báo ấy phải thành Phật cả rồi, sau đó con mới thành Chánh Giác.',
      },
      { type: 'text', text: 'Đức Phật trong mộng khen: Lòng từ mẫn của ngươi thật là sâu! Nhờ nguyện ấy, mẹ ngươi mãn mười ba tuổi sẽ sanh làm Phạm chí sống trăm tuổi, sau được sanh về cõi Vô Ưu thọ mạng không thể kể, rốt ráo thành Phật độ vô lượng người. Vị La Hán thuở ấy nay là Bồ Tát Vô Tận Ý; mẹ Quang Mục là Bồ Tát Giải Thoát; còn Quang Mục chính là Địa Tạng Bồ Tát.' },
      { type: 'heading', text: 'Gặp Địa Tạng là gặp cơ hội' },
      { type: 'text', text: 'Phật dạy: Chúng sinh đời sau dù không làm lành, chỉ ham tạo ác, chẳng tin nhân quả, phỉ báng đại thừa — những kẻ ấy ắt đọa ác đạo. Nhưng nếu gặp thiện tri thức khuyên quy y Địa Tạng Bồ Tát, dù chỉ trong khoảng khảy một móng tay, cũng đủ thoát khỏi khổ ba đường ác. Người quy kính chiêm ngưỡng, xưng danh cúng dường thì trăm nghìn muôn ức kiếp thường hưởng phước trời; phước hết sanh về nhân gian vẫn thường làm vua, còn nhớ nhân quả nhiều đời.' },
      { type: 'heading', text: 'Hiếu đạo là cửa ngõ' },
      { type: 'text', text: 'Bốn kiếp bổn nguyện đều khởi từ chữ hiếu: vì mẹ đọa khổ mà phát tâm, vì mẹ mà nguyện cứu hết chúng sinh. Vì thế kinh Địa Tạng và mùa Vu Lan cùng nằm trên một dòng báo hiếu — tụng kinh là tự nhắc lòng mình: còn cha còn mẹ thì mau đem đạo an ủi; mất cha mất mẹ thì tinh tấn làm lành hồi hướng. Kinh trọn bộ có mười ba phẩm, thường được tụng trọn tháng bảy.' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // 6. KINH DƯỢC SƯ (TRÍCH 12 ĐẠI NGUYỆN)
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 'kinh-duoc-su-trich',
    title: 'Kinh Dược Sư (trích)',
    subtitle: 'Dược Sư Lưu Ly Quang Như Lai Bổn Nguyện Công Đức — mười hai đại nguyện, Hán dịch: Huyền Trang',
    categories: ['kinhdien'],
    description:
      'Mười hai lời nguyện của đức Phật Dược Sư khi còn hành đạo Bồ Tát: hào quang soi khắp, thân như lưu ly, cho kẻ thiếu thốn đủ dùng, kẻ bệnh tật được lành, kẻ giam cầm được thoát. Là bài kinh cứu khổ cứu bệnh của pháp môn Dược Sư, khác với bài Chú Dược Sư đã có.',
    blocks: [
      { type: 'text', text: 'Một thuở đức Bạt Già Phạm du hóa đến thành Quảng Nghiêm, ngụ dưới cây Âm Nhạc. Bồ Tát Văn Thù vì thương chúng sinh đời sau nghiệp chướng nặng, thỉnh Phật nói danh hiệu và bổn nguyện của chư Phật để người nghe được tiêu nghiệp. Phật khen và chỉ về phương đông: có thế giới Tịnh Lưu Ly, nơi đức Dược Sư Lưu Ly Quang Như Lai khi hành đạo Bồ Tát đã phát mười hai đại nguyện.' },
      { type: 'heading', text: 'Nguyện thứ nhất — Hào quang chiếu khắp' },
      {
        type: 'verse',
        han: 'Đệ nhứt đại nguyện: Nguyện ngã lai thế đắc A nậu đa la tam miệu tam Bồ đề thời, tự thân quang minh xí nhiên, chiếu diệu vô lượng vô số vô biên thế giới, dĩ tam thập nhị đại nhân tướng, bát thập tùy hảo trang nghiêm kỳ thân, linh nhứt thiết hữu tình như ngã vô dị.',
        vi: 'Nguyện lớn thứ nhất: Khi con thành Phật, ánh sáng thân con rực rỡ chiếu khắp vô lượng vô số vô biên thế giới, thân đủ ba mươi hai tướng tốt, tám mươi vẻ đẹp trang nghiêm; và khiến tất cả chúng sinh hữu tình đều được như con, chẳng khác gì.',
      },
      { type: 'heading', text: 'Nguyện thứ hai — Thân như lưu ly' },
      {
        type: 'verse',
        han: 'Đệ nhị đại nguyện: Nguyện ngã lai thế đắc Bồ đề thời, thân như lưu ly, nội ngoại minh triệt, tịnh vô hà uế; quang minh quảng đại, công đức nguy nguy, thân thiện an trụ, diệm võng trang nghiêm quá ư nhật nguyệt; u minh chúng sinh tất mông khai hiểu, tùy ý sở thú, tác chư sự nghiệp.',
        vi: 'Nguyện lớn thứ hai: Khi con thành Phật, thân con như ngọc lưu ly, trong ngoài sáng suốt, sạch không một vết nhơ; ánh sáng rộng lớn, công đức cao vòi vọi, lưới sáng trang nghiêm hơn cả mặt trời mặt trăng; chúng sinh nơi chốn tối tăm đều nhờ ánh sáng ấy mà mở mắt, tùy ý làm nên các sự nghiệp.',
      },
      { type: 'heading', text: 'Các nguyện về pháp và giới' },
      { type: 'text', text: 'Nguyện thứ ba: Dùng vô lượng vô biên trí tuệ phương tiện, cho tất cả chúng sinh được vô tận của cải vật dụng, chẳng để ai thiếu thốn.' },
      { type: 'text', text: 'Nguyện thứ tư: Đưa kẻ lầm theo đạo tà trở vào đạo Bồ đề; kẻ hành Thanh Văn, Độc Giác được an lập nơi đại thừa.' },
      { type: 'text', text: 'Nguyện thứ năm: Ai tu phạm hạnh trong giáo pháp con mà lỡ vi phạm giới luật, nghe danh hiệu con rồi liền được thanh tịnh trở lại, chẳng đọa vào đường ác.' },
      { type: 'text', text: 'Nguyện thứ sáu: Chúng sinh nào thân hình tàn khuyết, xấu xí, mù điếc, câm ngọng, co quắp, điên dại, nhiều thứ bệnh khổ — được nghe danh con, thảy đều thân hình đầy đủ, thông minh sáng suốt, mọi bệnh tiêu tan.' },
      { type: 'heading', text: 'Các nguyện cứu khổ' },
      { type: 'text', text: 'Nguyện thứ bảy: Kẻ bị bệnh tật bức bách, không thầy không thuốc, không người thân thích, nghèo cùng khốn khổ — danh hiệu con lọt vào tai họ là mọi thứ bệnh tiêu trừ, thân tâm an lạc, gia quyến đủ dùng, cho đến chứng được đạo vô thượng Bồ đề.' },
      { type: 'text', text: 'Nguyện thứ tám: Người nữ nào chán thân nữ nhiều điều trói buộc, nghe danh hiệu con rồi thì được chuyển thân nữ thành thân nam, đủ tướng trượng phu.' },
      { type: 'text', text: 'Nguyện thứ chín: Kẻ bị lưới ma ràng buộc, bị tà kiến ngoại đạo kéo sa vào rừng ác kiến — con đều dẫn dắt đặt vào chánh kiến, dần cho họ tu tập hạnh Bồ Tát.' },
      { type: 'text', text: 'Nguyện thứ mười: Kẻ mắc phạm pháp luật nhà vua, bị trói đánh, giam trong lao ngục, hoặc bị tử hình, vô lượng tai nạn nhục nhã đốt thân đốt tâm — được nghe danh con thì nhờ oai đức của con mà thoát hết mọi ưu sầu.' },
      { type: 'text', text: 'Nguyện thứ mười một: Kẻ đói khát bức bách, vì miếng ăn mà tạo nghiệp ác — được nghe danh con, chuyên tâm thọ trì, thì trước được no đủ món ăn ngon, sau được an trụ trong niềm vui pháp vị. Nguyện thứ mười hai: Kẻ nghèo không quần áo, muỗi mòng ngày đêm hành hạ — được nghe danh con mà chuyên tâm thọ trì, thì được y phục đẹp đẽ như ý muốn, cùng mọi thứ tràng hoa hương thơm trang nghiêm.' },
      { type: 'heading', text: 'Cõi Tịnh Lưu Ly' },
      { type: 'text', text: 'Phật kể: Cõi nước của đức Dược Sư thuần một màu thanh tịnh, đất bằng ngọc lưu ly, đường ranh bằng vàng, không có người nữ, không có đường ác, không một tiếng khổ; công đức trang nghiêm giống như cõi Cực Lạc phương tây. Trong cõi có hai vị Bồ Tát Nhật Quang Biến Chiếu và Nguyệt Quang Biến Chiếu dẫn đầu vô lượng chúng Bồ Tát. Người thiện nam thiện nữ có lòng tin nên phát nguyện sanh về thế giới ấy.' },
      { type: 'heading', text: 'Công đức trì danh' },
      { type: 'text', text: 'Kinh dạy: người nghe danh hiệu đức Dược Sư mà chí tâm trì tụng thì khỏi nạn chết oan, tiêu trừ bệnh khổ, giải oán kết; đến lúc lâm chung có tám vị đại Bồ Tát chỉ đường cho được về cõi lành. Mười hai vị đại tướng Dược Xoa cùng quyến thuộc lại thề hộ trì người tụng kinh, trì danh, khiến cầu gì cũng được như ý. Pháp môn này gọi là Kinh Dược Sư Lưu Ly Quang Như Lai Bổn Nguyện Công Đức, cũng gọi là Kinh Bạt Trừ Nhứt Thiết Nghiệp Chướng.' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // 7. KINH VIÊN GIÁC (TRÍCH CHƯƠNG VĂN THÙ)
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 'kinh-vien-giac-trich',
    title: 'Kinh Viên Giác (trích)',
    subtitle: 'Viên Giác tu-đa-la liễu-nghĩa kinh — trích chương Văn Thù, Hán dịch: Phật Đà Đà La',
    categories: ['kinhdien'],
    description:
      'Phật nhập định Đại Quang Minh Tạng, Bồ Tát Văn Thù hỏi nhân địa phát tâm của Như Lai. Phật trả lời bằng một định nghĩa vô minh rõ nhất trong mọi kinh: nhận tứ đại làm thân, nhận bóng sáu trần làm tâm — như mắt bệnh thấy hoa giữa trời. Trích chương đầu tiên, gốc của cả bộ kinh.',
    blocks: [
      { type: 'text', text: 'Kinh mở đầu lạ thường: không ghi nơi chốn thuyết pháp, chỉ nói đức Phật nhập định Thần Thông Đại Quang Minh Tạng — nơi chư Phật an trụ và cũng là giác địa vốn trong sạch của mọi chúng sinh. Mười vạn Bồ Tát đồng dự hội; Văn Thù Sư Lợi đứng lên hỏi hai điều: Như Lai nhân địa phát tâm theo pháp nào, và Bồ Tát tu làm sao khỏi mắc bệnh.' },
      { type: 'heading', text: 'Môn đại đà la ni tên Viên Giác' },
      {
        type: 'verse',
        han: 'Vô thượng pháp vương hữu đại đà la ni môn, danh vi Viên Giác, lưu xuất nhứt thiết thanh tịnh chân như, Bồ đề, Niết bàn cập Ba la mật, giáo thọ Bồ Tát, nhứt thiết Như Lai bản khởi nhân địa, giai y viên chiếu thanh tịnh giác tướng, vĩnh đoạn vô minh, phương thành Phật đạo.',
        vi: 'Đấng Vô thượng pháp vương có một môn đại đà la ni tên là Viên Giác. Từ đó chảy ra tất cả pháp thanh tịnh: chân như, Bồ đề, Niết bàn và các ba la mật, để dạy các Bồ Tát. Nhân địa phát tâm của tất cả Như Lai đều nương theo giác tướng trong sạch ấy mà chiếu soi tròn đầy, dứt hẳn vô minh, mới thành Phật đạo.',
      },
      { type: 'heading', text: 'Vô minh là gì' },
      {
        type: 'verse',
        han: 'Vân hà vô minh? Thiện nam tử, nhứt thiết chúng sinh tùng vô thủy lai, chủng chủng điên đảo, do như mê nhân tứ phương dịch xứ, vọng nhận tứ đại vi tự thân tướng, lục trần duyên ảnh vi tự tâm tướng, thí bỉ bệnh mục kiến không trung hoa cập đệ nhị nguyệt.',
        vi: 'Thế nào là vô minh? Này thiện nam tử, chúng sinh từ vô thủy đến nay đủ thứ điên đảo, như kẻ lạc đường nhận lầm bốn phương: nhận bốn đại làm thân thật của mình, nhận bóng duyên theo sáu trần làm tâm thật của mình; ví như kẻ mắt bệnh thấy hoa đốm giữa hư không và thấy thêm một mặt trăng thứ hai.',
      },
      {
        type: 'verse',
        han: 'Không trung thật vô hoa, bệnh giả vọng chấp, do vọng chấp cố, phi duy hoặc thử hư không tự tánh, diệc phục mê bỉ thật hoa sanh xứ, do thử vọng hữu luân chuyển sinh tử, cố danh vô minh.',
        vi: 'Hư không vốn không có hoa; kẻ mắt bệnh vọng chấp cho là có. Vì vọng chấp ấy, chẳng những hoặc mất tự tánh của hư không, lại còn tưởng chỗ hoa sanh ra là thật. Từ cái vọng ấy mà có luân chuyển sinh tử — nên gọi là vô minh.',
      },
      {
        type: 'verse',
        han: 'Thử vô minh giả, phi thật hữu thể, như mộng trung nhân, mộng thời phi vô, cập chí ư tỉnh, liễu vô sở đắc.',
        vi: 'Vô minh này chẳng có thật thể, như người trong giấc mộng: lúc nằm mộng thì không phải không có, đến khi tỉnh dậy thì được gì đâu.',
      },
      {
        type: 'verse',
        han: 'Thí như động mục năng dao trạm thủy, hựu như định nhãn do hồi chuyển hỏa, vân sử nguyệt vận, chu hành ngạn di, diệc phục như thị.',
        vi: 'Lại như mắt lay mà tưởng nước lặng động, mắt nhìn lửa xoay mà thấy vòng lửa quay; mây chạy thì tưởng trăng chạy, thuyền đi thì tưởng bờ đi — vô minh đánh lừa chúng sinh cũng như thế.',
      },
      { type: 'heading', text: 'Con đường tu của Như Lai' },
      {
        type: 'verse',
        han: 'Như Lai nhân địa tu Viên Giác giả, tri thị không hoa, tức vô luân chuyển, diệc vô thân tâm thọ bỉ sinh tử, phi tác cố vô, bản tánh vô cố.',
        vi: 'Như Lai thuở nhân địa tu Viên Giác, biết thân tâm thế giới chỉ như hoa đốm trên hư không, nên không còn luân chuyển, không còn thân tâm chịu sinh tử; chẳng phải dụng công làm cho không, mà bản tánh vốn không.',
      },
      {
        type: 'verse',
        han: 'Hà dĩ cố? Hư không tánh cố, thường bất động cố, Như Lai tạng trung vô khởi diệt cố, vô tri kiến cố, như pháp giới tánh, cứu cánh viên mãn biến thập phương cố, thị tắc danh vi nhân địa pháp hạnh.',
        vi: 'Vì sao? Vì tánh hư không thường trụ chẳng động; trong Như Lai tạng vốn không có khởi diệt, không có tri kiến; như tánh pháp giới rốt ráo viên mãn đầy khắp mười phương — ấy mới gọi là nhân địa pháp hạnh.',
      },
      { type: 'heading', text: 'Bài kệ kết chương' },
      {
        type: 'verse',
        han: 'Văn Thù nhữ đương tri: nhứt thiết chư Như Lai, tùng ư bản nhân địa, giai dĩ trí tuệ giác; liễu đạt ư vô minh, tri bỉ như không hoa, tức năng miễn lưu chuyển; hựu như mộng trung nhân, tỉnh thời bất khả đắc.',
        vi: 'Văn Thù, ngươi nên biết: tất cả các Như Lai, từ nơi bản nhân địa, đều nhờ trí tuệ giác mà thông đạt cội vô minh; biết vô minh chỉ như hoa đốm, thì liền khỏi bị luân chuyển; lại như người trong giấc mộng, tỉnh dậy thì nào còn tìm được gì.',
      },
      {
        type: 'verse',
        han: 'Giác giả như hư không, bình đẳng bất động chuyển, giác biến thập phương giới, tức đắc thành Phật đạo; chúng huyễn diệt vô xứ, thành đạo diệc vô đắc, bản tánh viên mãn cố.',
        vi: 'Ngộ rồi như hư không, bình đẳng chẳng lay động; giác ngộ khắp mười phương, liền được thành Phật đạo. Các huyễn diệt mà không có chỗ diệt, thành đạo cũng không có gì đắc — vì bản tánh vốn đã viên mãn.',
      },
      { type: 'text', text: 'Kinh Viên Giác có mười hai chương, mỗi chương một vị Bồ Tát thỉnh pháp; chương Văn Thù là chương đầu, đặt nền cho cả bộ: muốn tu đúng con đường Như Lai thì trước hết hiểu rõ vô minh — vì nó không thật, nên chỉ cần thức tỉnh là nó tự tan. Kinh được Thiền tông suy tôn như tấm gương tổng quan của tông môn.' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // 8. KINH PHÁP HOA (TRÍCH PHẨM PHƯƠNG TIỆN)
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 'kinh-phap-hoa-trich',
    title: 'Kinh Pháp Hoa (trích)',
    subtitle: 'Diệu Pháp Liên Hoa — trích phẩm Phương Tiện, Hán dịch: Cưu Ma La Thập',
    categories: ['kinhdien'],
    description:
      'Phẩm Phương Tiện là trái tim của kinh Pháp Hoa: chư Phật ra đời chỉ vì một đại sự nhân duyên — khai mở, chỉ bày, làm cho chúng sinh ngộ nhập tri kiến Phật; mọi pháp môn đều là phương tiện, cứu kính chỉ có một Phật thừa.',
    blocks: [
      { type: 'text', text: 'Sau khi giảng kinh Vô Lượng Nghĩa, đức Thế Tôn ngồi nhập định; trời mưa hoa báu, đất sáu cách chấn động. Xuất định, Phật khen trí tuệ của chư Phật sâu xa không thể lường. Tôn giả Xá Lợi Phất thỉnh pháp ba lần, năm ngàn kẻ tăng thượng mạn lễ Phật rồi lui đi; Phật im lặng không ngăn — đại chúng còn lại toàn người thuần thành, Ngài mới mở bày chương pháp mầu nhất.' },
      { type: 'heading', text: 'Trí tuệ của chư Phật' },
      {
        type: 'verse',
        han: 'Nhĩ thời Thế Tôn tùng tam muội an tường nhi khởi, cáo Xá Lợi Phất: Chư Phật trí tuệ thậm thâm vô lượng, kỳ trí tuệ môn nan giải nan nhập, nhứt thiết Thanh văn, Bích Chi Phật sở bất năng tri.',
        vi: 'Bấy giờ đức Thế Tôn từ trong tam muội an tường đứng dậy, bảo Xá Lợi Phất: Trí tuệ của chư Phật sâu xa vô lượng; cửa trí tuệ ấy khó hiểu khó vào, tất cả Thanh văn và Bích Chi Phật đều không thể biết nổi.',
      },
      {
        type: 'verse',
        han: 'Duy Phật dữ Phật nãi năng cứu tận chư pháp thật tướng: sở vị chư pháp như thị tướng, như thị tánh, như thị thể, như thị lực, như thị tác, như thị nhân, như thị duyên, như thị quả, như thị báo, như thị bản mạt cứu cánh đẳng.',
        vi: 'Chỉ có Phật với Phật mới thấu tột thật tướng của các pháp: các pháp có tướng như thế, tánh như thế, thể như thế, lực như thế, tác dụng như thế, nhân như thế, duyên như thế, quả như thế, báo như thế, rốt ráo bình đẳng từ gốc đến ngọn.',
      },
      { type: 'heading', text: 'Một đại sự nhân duyên' },
      {
        type: 'verse',
        han: 'Chư Phật Thế Tôn duy dĩ nhứt đại sự nhân duyên cố, xuất hiện ư thế: dục lệnh chúng sinh khai Phật tri kiến, sử đắc thanh tịnh cố, xuất hiện ư thế; dục thị chúng sinh Phật chi tri kiến cố, xuất hiện ư thế; dục lệnh chúng sinh ngộ Phật tri kiến cố, xuất hiện ư thế; dục lệnh chúng sinh nhập Phật tri kiến đạo cố, xuất hiện ư thế.',
        vi: 'Chư Phật Thế Tôn chỉ vì một đại sự nhân duyên mà xuất hiện ở đời: muốn khai mở tri kiến Phật cho chúng sinh, để họ được thanh tịnh; muốn chỉ bày tri kiến Phật cho chúng sinh; muốn khiến chúng sinh ngộ tri kiến Phật; muốn đưa chúng sinh vào con đường tri kiến Phật.',
      },
      { type: 'heading', text: 'Khai — Thị — Ngộ — Nhập' },
      { type: 'text', text: 'Bốn chữ này là tôn chỉ của cả bộ kinh: Khai là mở cái nắp che kín, như mở nắp hộp báu; Thị là chỉ cho thấy của báu vốn sẵn có; Ngộ là chính mình nhận ra; Nhập là bước vào, sống trọn cái tri kiến Phật ấy. Tri kiến Phật không phải của riêng Phật ban — nó sẵn trong mỗi chúng sinh, Phật chỉ đến mở, chỉ, cho ngộ và dắt vào.' },
      { type: 'heading', text: 'Chỉ có một Phật thừa' },
      {
        type: 'verse',
        han: 'Xá Lợi Phất, Như Lai đãn dĩ nhứt Phật thừa cố, vị chúng sinh thuyết pháp, vô hữu dư thừa, nhược nhị, nhược tam. Thập phương thế giới trung, thượng vô nhị thừa, hà huống hữu tam.',
        vi: 'Này Xá Lợi Phất, Như Lai chỉ lấy một Phật thừa mà vì chúng sinh thuyết pháp, không có thừa nào khác, không hai, không ba. Trong thế giới mười phương còn chẳng có nhị thừa, huống là có tam thừa.',
      },
      {
        type: 'verse',
        han: 'Thập phương quốc độ trung, duy hữu nhứt thừa pháp, vô nhị diệc vô tam, trừ Phật phương tiện thuyết.',
        vi: 'Trong cõi nước mười phương chỉ có một thừa pháp, không hai cũng không ba — trừ khi Phật dùng phương tiện mà nói.',
      },
      {
        type: 'verse',
        han: 'Duy thử nhứt sự thật, dư nhị tức phi chân.',
        vi: 'Chỉ một việc này là thật; ngoài ra đều không phải chơn.',
      },
      { type: 'heading', text: 'Hoa Ưu Đàm và một tiếng niệm Phật' },
      { type: 'text', text: 'Phật ví diệu pháp này như hoa ưu đàm: nghìn năm mới nở đúng thời một lần, trời người đều mong gặp. Nghe kinh mà hoan hỷ khen ngợi, dù chỉ nói một lời, là đã cúng dường chư Phật ba đời — kẻ ấy quý hơn cả hoa ưu đàm. Bởi lẽ một niệm thiện nhỏ cũng là hạt giống Phật đạo.' },
      {
        type: 'verse',
        han: 'Nhược nhân tán loạn tâm, nhập ư tháp miếu trung, nhứt xưng Nam mô Phật, giai dĩ thành Phật đạo.',
        vi: 'Dẫu ai tâm còn tán loạn, bước vào tháp miếu mà xưng một tiếng Nam mô Phật, thì cũng đã gieo nhân thành Phật đạo.',
      },
      { type: 'text', text: 'Trọn kinh Diệu Pháp Liên Hoa có hai mươi tám phẩm; phẩm Phương Tiện mở màn khai quyền hiển thật: ba thừa chỉ là bậc thang phương tiện dẫn lên một Phật thừa — vì thương căn cơ khác nhau, Phật tạm chia đường, nhưng điểm đến của mọi con đường là một. Trích theo bản Cưu Ma La Thập dịch Hán; diễn nghĩa bằng văn giản dị.' },
    ],
  },
];

export default SUTRAS_EXTRA2;
