// Tịnh Liên Bồ Đề — Kinh sách sưu tầm thêm (v2.4.0, yêu cầu "tổng hợp nhiều loại kinh từ
// các nguồn khác nhau"): 8 bài kinh/kệ mở rộng nhiều dòng — kinh điển căn bản (Bát Đại Nhân
// Giác, Di Giáo, Kim Cang trích), Tịnh độ (Vô Lượng Thọ trích 48 đại nguyện), kệ tổ sư
// (Lục Tổ, Thất Phật), nguyên thủy (Pháp Cú trích), kinh tại gia (Thiện Sinh lục phương).
//
// Chuẩn văn tự: chữ tụng Hán-Việt là bản Việt âm của kinh điển cổ (phạm vi công cộng),
// đối chiếu các nguồn tiếng Việt đáng tin cậy:
//   - Kinh Bát Đại Nhân Giác: chuatulam.net (bản Chùa Vân Pháp — đủ 8 giác ngộ),
//     hoavouu.com, langmai.org (bản Hán tạng, An Thế Cao dịch Hán).
//   - Kinh Di Giáo: quangduc.com (Trí Nguyệt dịch từ Hán văn), thuvienhoasen.com
//     (HT. Thích Trí Quang), hoavouu.com (Thích Tâm Châu); Đại Chánh Tạng 389,
//     Cưu Ma La Thập dịch Hán — phần diễn nghĩa viết lại bằng văn giản dị.
//   - Kinh Kim Cang (trích): các câu kinh văn quen thuộc, bản Cưu Ma La Thập,
//     đối chiếu quangduc.com, hoavouu.com.
//   - Kệ Lục Tổ, Kệ Thất Phật: Lục Tổ Đàn Kinh & Kinh Nhật Tụng (bản kệ lưu hành).
//   - Kinh Vô Lượng Thọ (trích): bản Khang Tăng Khải dịch Hán — trích các đại nguyện
//     then chốt 18, 19, 20; diễn nghĩa giản dị.
//   - Kinh Pháp Cú (trích): Kinh Pháp Cú Nam truyền — diễn nghĩa lại bằng văn giản dị
//     theo các kệ nổi tiếng, không chép nguyên văn một dịch giả.
//   - Kinh Thiện Sinh (trích lục phương): Trường A Hàm — diễn nghĩa giản dị.
// Dòng `vi` là lời diễn đạt lại bằng văn giản dị để người đọc hiểu nghĩa, không chép
// nguyên văn bản dịch của một dịch giả.

const SUTRAS_EXTRA = [
  // ─────────────────────────────────────────────────────────────────────────────
  // BÁT ĐẠI NHÂN GIÁC KINH
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 'bat-dai-nhan-giac',
    title: 'Kinh Bát Đại Nhân Giác',
    subtitle: 'Tám điều giác ngộ của bậc đại nhân — Hán dịch: An Thế Cao',
    categories: ['kinhdien'],
    description:
      'Tám điều giác ngộ mà chư Phật, chư Bồ Tát đắc nhập trước nhất: vô thường, thiểu dục, tri túc, tinh tấn, đa văn, bố thí, xuất trần, đại tâm. Kinh ngắn gọn, thường tụng trong khóa sáng.',
    blocks: [
      { type: 'text', text: 'Vi Phật đệ tử, thường ư trú dạ, chí tâm tụng niệm, Bát đại nhân giác.' },
      { type: 'heading', text: 'Đệ nhất giác ngộ' },
      {
        type: 'verse',
        han: 'Thế gian vô thường, quốc độ nguy thúy, tứ đại khổ không, ngũ ấm vô ngã. Sanh diệt biến dị, hư ngụy vô chủ, tâm thị ác nguyên, hình vi tội tẩu. Như thị quán sát, tiệm ly sanh tử.',
        vi: 'Thế gian vô thường, đất nước mong manh sụp đổ; tứ đại là khổ, không; năm ấm không có ngã. Sanh diệt thay đổi, hư giả không chủ, tâm là nguồn ác, thân là sẵn tội. Quán sát như vậy, dần xa khỏi sanh tử.',
      },
      { type: 'heading', text: 'Đệ nhị giác tri' },
      {
        type: 'verse',
        han: 'Đa dục vi khổ, sanh tử bì lao, tùng tham dục khởi. Thiểu dục vô vi, thân tâm tự tại.',
        vi: 'Nhiều dục là khổ; sanh tử mỏi mệt, đều từ tham dục mà nổi lên. Ít dục, vô vi, thân tâm mới tự tại.',
      },
      { type: 'heading', text: 'Đệ tam giác tri' },
      {
        type: 'verse',
        han: 'Tâm vô yểm túc, duy đắc đa cầu, tăng trưởng tội ác. Bồ Tát bất nhĩ, thường niệm tri túc, an bần thủ đạo, duy tuệ thị nghiệp.',
        vi: 'Tâm không biết đủ, chỉ mong cầu nhiều, càng tăng tội ác. Bồ Tát không vậy, thường nhớ tri túc, an bần giữ đạo, chỉ lấy trí tuệ làm sự nghiệp.',
      },
      { type: 'heading', text: 'Đệ tứ giác tri' },
      {
        type: 'verse',
        han: 'Giải đãi đọa lạc, thường hành tinh tấn, phá phiền não ác, tồi phục tứ ma, xuất ấm giới ngục.',
        vi: 'Biếng nhác thì sa đọa; thường hành tinh tấn, phá phiền não ác, hàng phục bốn ma, ra khỏi ngục năm ấm.',
      },
      { type: 'heading', text: 'Đệ ngũ giác ngộ' },
      {
        type: 'verse',
        han: 'Ngu si sinh tử, Bồ Tát thường niệm, quảng học đa văn, tăng trưởng trí tuệ, thành tựu biện tài, giáo hóa nhất thiết, tất dĩ đại lạc.',
        vi: 'Ngu si là nhân sanh tử; Bồ Tát thường nhớ rộng học đa văn, tăng trưởng trí tuệ, thành tựu biện tài, giáo hóa tất cả, đều được an vui lớn.',
      },
      { type: 'heading', text: 'Đệ lục giác tri' },
      {
        type: 'verse',
        han: 'Bần khổ đa oán, hoạnh kết ác duyên. Bồ Tát bố thí, đẳng niệm oán thân, bất niệm cựu ác, bất tắng ác nhân.',
        vi: 'Nghèo khổ sanh nhiều oán, bừa kết ác duyên. Bồ Tát hành bố thí, xem oán với thân bẳng nhau, không nhớ lỗi cũ, không ghét người ác.',
      },
      { type: 'heading', text: 'Đệ thất giác ngộ' },
      {
        type: 'verse',
        han: 'Ngũ dục quá hoạn, tuy vi tục nhân, bất nhiễm thế lạc. Thường niệm tam y, ngõa bát pháp khí, chí nguyện xuất gia, thủ đạo thanh bạch, phạm hạnh cao viễn, từ bi nhất thiết.',
        vi: 'Năm dục là quá hoạn; dù là người tại gia cũng không nhiễm thế lạc. Thường nhớ ba lớp y, ngõa bát pháp khí, chí nguyện xuất gia, giữ đạo trong sạch, phạm hạnh cao xa, từ bi tất cả.',
      },
      { type: 'heading', text: 'Đệ bát giác tri' },
      {
        type: 'verse',
        han: 'Sanh tử xí nhiên, khổ não vô lượng. Phát đại thừa tâm, phổ tế nhất thiết, nguyện đại chúng sanh, thọ vô lượng khổ, linh chư chúng sanh, tất cánh đại lạc.',
        vi: 'Sanh tử cháy lan, khổ não vô lượng. Phát tâm đại thừa, cứu độ tất cả; nguyện thay chúng sinh chịu vô lượng khổ, để cho chúng sinh được an vui rốt ráo.',
      },
      { type: 'text', text: 'Như thị tám điều, chư Phật Bồ Tát đều giác ngộ trước rồi tinh tấn tu tập, mở rộng đạo tâm cho muôn loài. Nguyện người tụng niệm thấy rõ, tiến thẳng đến bờ giác.' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // KINH DI GIÁO
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 'kinh-di-giao',
    title: 'Kinh Di Giáo',
    subtitle: 'Phật Thuyết Di Giáo Kinh — lời dạy cuối của đức Phật trước khi nhập diệt',
    categories: ['kinhdien'],
    description:
      'Bản di chúc của đức Thích Ca Mâu Ni: giữ giới làm thầy, chế ngự sáu căn, thiểu dục tri túc, tinh tấn, chánh niệm, thiền định và trí tuệ. Mỗi mục là một chương sinh hoạt tu tập hằng ngày.',
    blocks: [
      { type: 'text', text: 'Nam mô Bổn Sư Thích Ca Mâu Ni Phật. (3 lần)' },
      {
        type: 'verse',
        han: 'Thích Ca Mâu Ni Phật, sơ chuyển pháp luân, độ A Nhã Kiều Trần Như; tối hậu thuyết pháp, độ Tu Bạt Đà La.',
        vi: 'Đức Thích Ca Mâu Ni khi mới chuyển pháp luân đã độ ngài Kiều Trần Như; lần cuối thuyết pháp, độ ngài Tu Bạt Đà La.',
      },
      { type: 'heading', text: 'Giới luật là thầy' },
      {
        type: 'text',
        text: 'Sau khi Như Lai diệt độ, hãy quý trọng giới luật như người đi trong đêm quý ngọn đuốc sáng, như kẻ nghèo được của báu. Giới luật chính là bậc thầy sáng suốt ở lại; dù Phật còn tại thế cũng không khác hơn thế.',
      },
      { type: 'heading', text: 'Kiểm soát các giác quan' },
      {
        type: 'text',
        text: 'Đã giữ giới rồi thì phải giữ các căn: mắt, tai, mũi, lưỡi, thân đừng buông theo năm món dục. Kẻ buông lung các căn như ngựa hoang không dây cương, bị năm dục cuốn vào hố sâu. Giặc ngoài cướp chỉ hại một đời; buông lung căn dục thì tai họa lan trọn ngàn kiếp.',
      },
      { type: 'heading', text: 'Chế ngự tâm' },
      {
        type: 'text',
        text: 'Tâm là chủ tể của các căn; tâm này đáng sợ hơn rắn độc, cọp dữ. Người chế tâm như bưng bát nước đầy đi đường xa: vừa giữ bát vừa nhìn đường. Buông thả tâm thì muôn việc lành tan biến; chế ngự được tâm thì mọi công đức mới vẹn đầy.',
      },
      { type: 'heading', text: 'Thọ dụng tứ vật' },
      {
        type: 'text',
        text: 'Ăn uống, y phục, chỗ ở, thuốc men chỉ là phương tiện trị bệnh — như ong lấy mật, không tổn hại sắc hương hoa. Thọ dụng đồ cúng dường của tín thâm mà tham cầu quá mức thì làm thương tổn đạo tâm của người thí chủ.',
      },
      { type: 'heading', text: 'Tinh tấn, đừng say ngủ' },
      {
        type: 'text',
        text: 'Ngày đêm chuyên cần tu tập, đừng để giờ phút trôi qua vô ích. Thân này đang bị già suy bào mòn từng phút — ôm phiền não mà ham ngủ nghỉ chẳng khác nào ôm nổ đi vào lửa. Muốn đoạn trừ ác pháp, phải giữ tâm hổ thẹn: biết hổ thẹn thì các pháp lành sinh khởi.',
      },
      { type: 'heading', text: 'Nhẫn nhục' },
      {
        type: 'text',
        text: 'Nếu có kẻ ác đâm chém, hãy giữ tâm nhu hòa, không nổi sân, không thốt lời ác. Lửa sân đốt cháy rừng công đức; nhẫn nhục là sức mạnh bậc nhất của người tu. Cư sĩ giận còn có thể tha thứ; người học đạo mà ôm thù hận thì không còn là đệ tử của Như Lai.',
      },
      { type: 'heading', text: 'Khiêm cung, xa lìa dua nịnh' },
      {
        type: 'text',
        text: 'Đã cạo đầu mặc ba y, ôm bát khất thực để tự hạ mình cầu giải thoát, thì đừng để tâm kiêu mạn khởi lên. Người tu phải lấy ngay thẳng làm gốc: dua nịnh là dạng lừa dối, trái với đạo giải thoát.',
      },
      { type: 'heading', text: 'Thiểu dục, tri túc' },
      {
        type: 'text',
        text: 'Đa dục là khổ, thiểu dục mới có an lạc và công đức. Tri túc là pháp giàu có: người tri túc nằm đất cũng an vui; kẻ bất mãn ở lầu gác vẫn khắc khổ. Ham muốn là kẻ làm ta làm nô lệ suốt đời.',
      },
      { type: 'heading', text: 'Yên tĩnh tu hành' },
      {
        type: 'text',
        text: 'Muốn tâm tịch tịnh thì lìa chỗ náo nhiệt, ở nơi vắng vẻ. Như cây to giữa đồng trống thì chim chóc kéo về làm tổ, ngày kia gãy nhánh khô thân; dính líu thế gian thì bị phiền não dìm xuống, như voi sa lầy khó tự lên.',
      },
      { type: 'heading', text: 'Siêng năng như nước chảy' },
      {
        type: 'text',
        text: 'Tinh tấn thì không phiền não nào không đoạn, không quả vị nào không chứng. Như dòng nước luôn chảy xuyên được tảng đá; nếu nóng được một lúc lại nghỉ, như người lấy củi khô mài lửa mà chưa cháy đã buông, việc tu khó thành tựu.',
      },
      { type: 'heading', text: 'Chánh niệm' },
      {
        type: 'text',
        text: 'Bạn lành bên ngoài dù quý cũng không bằng tự mình giữ chánh niệm. Có chánh niệm thì phiền não không sinh; mất chánh niệm thì mất hết công đức. Giữ chánh niệm vững như chiến sĩ mặc giáp giữa trận, tên độc không xuyên nổi.',
      },
      { type: 'heading', text: 'Thiền định' },
      {
        type: 'text',
        text: 'Chánh niệm vững thì tâm an trú trong thiền định, thấy rõ sinh diệt của muôn pháp. Tu thiền như đắp đê giữ nước; đê thiền vững thì nước trí tuệ không tràn mất.',
      },
      { type: 'heading', text: 'Trí tuệ' },
      {
        type: 'text',
        text: 'Trí tuệ là thuyền qua biển sanh tử, là đèn phá màn tối, là thuốc trị mọi bệnh, là búa chặt cây nghiệp. Người có trí tuệ soi chiếu, tuy mắt thường mà thấy suốt bốn phép Văn, Tư, Tu.',
      },
      { type: 'heading', text: 'Lời dạy cuối cùng' },
      {
        type: 'text',
        text: 'Các ngươi đừng ôm lòng sầu não: họp rồi phải tan, có sống ắt có đi — đó là lẽ thế gian. Chư Phật xuất hiện hay nhập diệt, pháp tính vẫn thường còn. Hãy chuyên cần tu tập sớm cầu giải thoát, dùng ánh sáng trí tuệ diệt mọi mờ ám. Xác thân là khối duyên tan hợp, bỏ nó như trừ bệnh dữ.',
      },
      {
        type: 'verse',
        han: 'Nhữ đẳng tỳ kheo, thường đương nhất tâm, cần cầu xuất đạo. Nhất thiết thế gian động bất động pháp, giai thị bại hoái bất an chi tướng.',
        vi: 'Này các tỳ kheo! Hãy luôn một dạ, siêng cầu con đường giải thoát. Mọi pháp thế gian, động hay bất động, đều là tướng bại hoại, không bền yên.',
      },
      { type: 'text', text: 'Thôi, đừng nói nữa — thời khắc đã đến. Đó là những lời dạy cuối cùng của Như Lai.' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // KINH KIM CANG (TRÍCH)
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 'kinh-kim-cang-trich',
    title: 'Kinh Kim Cang (trích)',
    subtitle: 'Kim Cang Bát Nhã Ba La Mật Kinh — các câu kinh văn thường trích tụng',
    categories: ['kinhdien'],
    description:
      'Bốn câu kinh văn nổi tiếng nhất của bộ kinh Kim Cang cùng bài kệ kết: dạy thấy qua các tướng, an trụ nơi tâm không vướng bận, và quán thế gian như mộng, huyễn, bào, ảnh.',
    blocks: [
      { type: 'text', text: 'Nam mô Bổn Sư Thích Ca Mâu Ni Phật. (3 lần)' },
      { type: 'heading', text: 'Phàm sở hữu tướng' },
      {
        type: 'verse',
        han: 'Phàm sở hữu tướng, giai thị hư vọng. Nhược kiến chư tướng phi tướng, tức kiến Như Lai.',
        vi: 'Phàm những gì có tướng đều là hư vọng. Nếu thấy các tướng mà không chấp vào tướng, tức thấy được Như Lai.',
      },
      { type: 'heading', text: 'Ưng vô sở trụ' },
      {
        type: 'verse',
        han: 'Ưng vô sở trụ nhi sinh kỳ tâm.',
        vi: 'Nên không trụ vào đâu cả mà khởi lên tâm ấy — tâm bác ái vô biên, không vướng mắc một chỗ nào.',
      },
      { type: 'heading', text: 'Dĩ sắc kiến ngã' },
      {
        type: 'verse',
        han: 'Nhược dĩ sắc kiến ngã, dĩ âm thanh cầu ngã, thị nhơn hành tà đạo, bất năng kiến Như Lai.',
        vi: 'Nếu lấy sắc tướng mà thấy Ta, lấy âm thanh mà cầu Ta, người ấy đi đường tà, không thể thấy Như Lai.',
      },
      { type: 'heading', text: 'Bài kệ kết kinh' },
      {
        type: 'verse',
        han: 'Nhất thiết hữu vi pháp, như mộng huyễn bào ảnh. Như lộ diệc như điện, ưng tác như thị quán.',
        vi: 'Mọi pháp hữu vi như giấc mộng, như huyễn thuật, như bọt nước, như bóng hình; như sương móc, như chớp báu — hãy quán thế gian như vậy.',
      },
      { type: 'text', text: 'Trích theo bản Kim Cang Bát Nhã Ba La Mật Kinh do ngài Cưu Ma La Thập dịch Hán; bản đầy đủ gồm 32 phẩm.' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // KỆ LỤC TỔ
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 'ke-luc-to',
    title: 'Kệ Lục Tổ',
    subtitle: 'Hai bài kệ tranh pháp trong Lục Tổ Đàn Kinh',
    categories: ['ke'],
    description:
      'Bài kệ thiền nổi tiếng bậc nhất: Thần Tú dạy lau tâm như lau gương; Huệ Năng chỉ thẳng tâm vốn không phải một cái đài để dính bụi — bản lai vô nhất vật. Đọc để thấy hai tầng hiểu về tánh không.',
    blocks: [
      { type: 'heading', text: 'Hoàn cảnh' },
      { type: 'text', text: 'Đời Đường, Ngũ Tổ Hoằng Nhân truyền y bát bằng cách sai các đệ tử trình kệ trình kiến giải. Thượng tọa Thần Tú đề kệ trước phòng; Lục Tổ Huệ Năng — khi ấy còn là người xay gạo — đọc kệ rồi đề thêm một bài đối đáp, từ đó được truyền tâm ấn.' },
      { type: 'heading', text: 'Kệ của Thần Tú' },
      {
        type: 'verse',
        han: 'Thân thị Bồ đề thụ, tâm như minh cảnh đài. Thời thời cần phất sẩy, vật sử nhiễm trần ai.',
        vi: 'Thân là cây Bồ đề, tâm như đài gương sáng. Luôn luôn siêng lau rửa, chớ để bụi trần níu bám.',
      },
      { type: 'heading', text: 'Kệ của Huệ Năng' },
      {
        type: 'verse',
        han: 'Bồ đề bản vô thụ, minh cảnh diệc phi đài. Bản lai vô nhất vật, hà xứ nhã trần ai.',
        vi: 'Bồ đề vốn không có cây, gương sáng cũng chẳng phải đài. Xưa nay không có một vật, chỗ nào dính bụi trần này!',
      },
      { type: 'heading', text: 'Lời bàn giản dị' },
      { type: 'text', text: 'Kệ Thần Tú dạy phép "suốt ngày siêng lau tâm" — công phu nơi hữu vi, còn có việc để làm; kệ Huệ Năng chỉ thẳng bản tánh vốn sạch không dính một vật — công phu nơi vô vi, không còn một chút bụi để lau. Hai bài kệ cùng soi: bậc sơ cơ lau mỗi ngày, kẻ kiến tánh thấy ngay bản lai vô nhất vật.' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // KỆ THẤT PHẬT (LỜI KẾT DẠY CHUNG)
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 'ke-that-phat',
    title: 'Kệ Thất Phật',
    subtitle: 'Lời kết dạy chung của bảy đức Phật quá khứ',
    categories: ['ke'],
    description:
      'Bốn câu mà hầu như Phật tử nào cũng từng nghe: tránh mọi điều ác, làm mọi điều lành, giữ tâm trong sạch — đó là lời dạy của chư Phật. Gọi là Kệ Thất Phật vì là chung kết giáo huấn của bảy đức Phật quá khứ.',
    blocks: [
      { type: 'heading', text: 'Kệ kết giáo' },
      {
        type: 'verse',
        han: 'Chư ác mạc tác, chúng thiện phụng hành. Tự tịnh kỳ ý, thị chư Phật giáo.',
        vi: 'Các điều ác đừng làm, các điều lành hãy vâng làm. Tự làm cho ý mình trong sạch — đó là lời dạy của chư Phật.',
      },
      { type: 'heading', text: 'Ba tầng nghĩa' },
      {
        type: 'text',
        text: 'Tránh ác là giới; làm lành là hạnh; tịnh ý là định và tuệ. Bốn câu gói trọn tam vô lậu học — giới, định, huệ — nên được gọi là lời tổng kết của cả một đời Phật. Người tại gia giữ năm giới, người xuất gia giữ cụ túc giới, cũng không ra ngoài bốn câu này.',
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // KINH VÔ LƯỢNG THỌ (TRÍCH 48 ĐẠI NGUYỆN)
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 'kinh-vo-luong-tho-trich',
    title: 'Kinh Vô Lượng Thọ (trích)',
    subtitle: 'Trích các đại nguyện then chốt trong bốn mươi tám đại nguyện của Phật A Di Đà',
    categories: ['tinhdo'],
    description:
      'Khi còn là Tỳ kheo Pháp Tạng, đức A Di Đà phát bốn mươi tám đại nguyện dựng cõi Cực Lạc và thề tiếp dẫn mọi người niệm Phật vãng sinh. Trích ba nguyện cốt lõi 18, 19, 20 — xương sống của pháp môn Tịnh độ.',
    blocks: [
      { type: 'text', text: 'Nam mô A Di Đà Phật. (3 lần)' },
      { type: 'heading', text: 'Bối cảnh' },
      { type: 'text', text: 'Tỳ kheo Pháp Tạng trước đức Thế Tự Tại Vương Như Lai phát nguyện lập một cõi nước trang nghiêm hơn hết thảy, nơi chúng sinh không chịu khổ mà chỉ hưởng vui tu đạo, rồi nguyện: nếu nguyện nào không thành, ngài thề không chứng Chánh Giác. Sau vô lượng kiếp tu hành, nguyện tròn đầy — ngài thành Phật A Di Đà, cõi nước là Cực Lạc.' },
      { type: 'heading', text: 'Đại nguyện thứ 18 — Thập niệm tất sinh' },
      {
        type: 'verse',
        han: 'Thiết ngã đắc Phật, thập phương chúng sinh, chí tâm tín nhả, dục sinh ngã quốc, nãi chí thập niệm, nhược bất sinh giả, bất thủ Chánh Giác.',
        vi: 'Nếu con thành Phật, chúng sinh mười phương tin sâu ưa muốn sinh về cõi con, chí tâm xưng danh hiệu, dù chỉ mười niệm mà không được vãng sinh, thì con thề không chứng Chánh Giác.',
      },
      { type: 'text', text: 'Đây là nguyện nổi tiếng nhất, gọi là "nguyện vua": chỉ cần mười niệm tin sâu muốn sinh về, Phật đều tiếp dẫn.' },
      { type: 'heading', text: 'Đại nguyện thứ 19 — Lâm chung hiện tiền' },
      {
        type: 'text',
        text: 'Nguyện rằng: chúng sinh mười phương phát Bồ đề tâm, tu các công đức, chí tâm hồi hướng về cõi Cực Lạc — đến lúc lâm chung, Phật cùng thánh chúng sẽ hiện thân trước mắt mà tiếp dẫn.',
      },
      { type: 'heading', text: 'Đại nguyện thứ 20 — Sự tu tất đắc' },
      {
        type: 'text',
        text: 'Nguyện rằng: chúng sinh mười phương nghe danh hiệu Phật, hệ lòng tưởng nhớ cõi nước Ngài, trồng các thiện căn rồi hồi hướng muốn sinh về — dù tu nhiều hay ít, nguyện nào cũng không uổng, ắt được thành tựu.',
      },
      { type: 'heading', text: 'Ghi chú' },
      { type: 'text', text: 'Trích ba trong bốn mươi tám đại nguyện theo kinh Vô Lượng Thọ (bản Khang Tăng Khải dịch Hán); diễn nghĩa bằng văn giản dị. Bản kinh đầy đủ gồm hai quyển.' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // KINH PHÁP CÚ (TRÍCH CHỌN)
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 'kinh-phap-cu-trich',
    title: 'Kinh Pháp Cú (trích chọn)',
    subtitle: 'Dhammapada — những bài kệ lưu truyền nhất, diễn nghĩa giản dị',
    categories: ['kinhdien'],
    description:
      'Kinh Pháp Cú là tập kệ ngắn nhất mà nhiều nhất lời Phật: tâm dẫn đầu các pháp, thắng mình hơn thắng thiên hạ, tham sân là lửa, Như Lai chỉ đường còn ta phải tự đi. Bản trích năm kệ diễn nghĩa theo Pháp Cú Nam truyền.',
    blocks: [
      { type: 'heading', text: 'Tâm làm chủ (kệ 1–2)' },
      {
        type: 'verse',
        han: 'Các pháp lấy tâm làm trước; tâm là chủ, tâm tạo ra. Với tâm ô nhiễm, lời nói việc làm theo tâm, khổ theo như bánh xe theo chân con vật kéo xe. Với tâm trong sạch, lời nói việc làm theo tâm, an lạc theo như bóng theo hình.',
        vi: 'Mọi hiện tượng đều do tâm dẫn đầu: tâm làm chủ tể, tâm tạo tác. Tâm nhiễm ô thì khổ theo như bánh xe lăn theo chân con vật; tâm thanh tịnh thì phước theo như bóng không rời hình.',
      },
      { type: 'heading', text: 'Tự thắng mình (kệ 103)' },
      {
        type: 'verse',
        han: 'Dẫu thắng trên sa trường muôn quân, không bằng tự thắng lấy mình — chiến công ấy tối thượng nhất.',
        vi: 'Chiến thắng ngàn quân ngoài kia chưa quý bằng chiến thắng chính mình; tự thắng mình là chiến công hiển hách hơn cả.',
      },
      { type: 'heading', text: 'Lửa tham, tội sân (kệ 202)' },
      {
        type: 'verse',
        han: 'Không có lửa nào bằng lửa tham; không có tội nào bằng tội sân; không có khổ nào bằng khổ của ngũ uẩn; không có an lạc nào bằng an lạc của sự tịch tĩnh.',
        vi: 'Lửa nào cũng không nóng bằng lửa tham; tội nào cũng không nặng bằng tội sân; khổ nào cũng không bằng thân tâm khổ; vui nào cũng không bằng niềm vui lặng lẽ tịch tĩnh.',
      },
      { type: 'heading', text: 'Hãy tự nỗ lực (kệ 276)' },
      {
        type: 'verse',
        han: 'Các ngươi hãy tự nỗ lực tinh cần; Như Lai chỉ là người chỉ đường.',
        vi: 'Chính mình phải nỗ lực tu tập; chư Phật và các bậc thầy chỉ vẽ ra con đường mà thôi.',
      },
      { type: 'heading', text: 'Đáp oán bằng từ (kệ 5)' },
      {
        type: 'verse',
        han: 'Oán thù trong đời không bao giờ dứt bằng oán thù; chỉ có từ tâm mới dập tắt được oán thù — đó là định luật ngàn đời.',
        vi: 'Đáp oán bằng oán thì oán không bao giờ dứt; chỉ có tâm từ nhẫn nại mới dập tắt được thù hận — đó là lẽ muôn đời không đổi.',
      },
      { type: 'text', text: 'Trích chọn theo Kinh Pháp Cú Nam truyền (Dhammapada, tạng Pali); lời kệ diễn đạt lại bằng văn giản dị, không chép nguyên văn một dịch giả.' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // KINH THIỆN SINH — LỤC PHƯƠNG (DIỄN NGHĨA)
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 'kinh-thien-sinh-trich',
    title: 'Kinh Thiện Sinh (trích lục phương)',
    subtitle: 'Sáu hướng ứng xử cho người Phật tử tại gia — diễn nghĩa theo Trường A Hàm',
    categories: ['kinhdien'],
    description:
      'Đức Phật dạy người cư sĩ Thiện Sinh lễ sáu hướng: cha mẹ, thầy dạy, vợ chồng, bạn bè, người trên, người dưới — mỗi hướng là hai chiều trách nhiệm. Bài kinh "đời sống gia đình" cho người tu tại gia.',
    blocks: [
      { type: 'text', text: 'Nam mô Bổn Sư Thích Ca Mâu Ni Phật. (3 lần)' },
      { type: 'heading', text: 'Hoàn cảnh' },
      { type: 'text', text: 'Người thanh niên Thiện Sinh theo tập quán sáng sớm quay về lễ Đông, Tây, Nam, Bắc, Trên, Dưới mà không hiểu nghĩa. Đức Phật dạy: trong đạo của bậc thánh, sáu hướng chính là sáu cặp quan hệ quanh mình — lễ là biết đối xử đúng trách nhiệm.' },
      { type: 'heading', text: 'Phương Đông — cha mẹ và con' },
      { type: 'text', text: 'Con phụng dưỡng cha mẹ: nuôi dưỡng khi già, giữ gìn gia phong, làm rạng dòng họ, của cải cha để lại biết dùng đúng chỗ, tế tự không dứt. Cha mẹ thương con: giữ con khỏi điều ác, dạy điều lành, cho học nghề, dựng vợ gả chồng đúng lúc.' },
      { type: 'heading', text: 'Phương Nam — thầy và trò' },
      { type: 'text', text: 'Học trò tôn kính thầy: đứng dậy chào đón, chăm nghe, học thuộc lòng, phục vụ, giữ gìn môn phái. Thầy thương trò: dạy tận tình không giấu, truyền nghề vững vàng, nói tốt về trò với mọi người, giữ cho trò được an toàn.' },
      { type: 'heading', text: 'Phương Tây — vợ và chồng' },
      { type: 'text', text: 'Chồng đối với vợ: tôn trọng, chung thủy, lo liệu nhà cửa, tặng quà lòng thành. Vợ đối với chồng: dậy sớm lo việc nhà, hiếu thảo với cha mẹ hai bên, trung thành, giữ của chồng làm ăn, khéo mọi việc.' },
      { type: 'heading', text: 'Phương Bắc — bạn và mình' },
      { type: 'text', text: 'Với bạn: che chở khi nguy, không bỏ lúc cùng quẫn, tôn trọng gia đình bạn, chia của khi bạn thiếu, nói dè giữ lời hứa. Bạn tốt là bạn: ngăn ta làm ác, đưa ta đến điều lành, nghe ta tâm sự, than phiền cũng thương.' },
      { type: 'heading', text: 'Phương Trên — bậc trên và kẻ dưới' },
      { type: 'text', text: 'Người dưới với bậc trên: đứng dậy tiếp đón, chắp tay cung kính, vâng lời, hết lòng làm việc. Bậc trên thương kẻ dưới: giao việc hợp sức, trả công đủ, chăm sóc khi bệnh, chia phần ngon lành.' },
      { type: 'heading', text: 'Phương Dưới — tôi tớ và chủ' },
      { type: 'text', text: 'Người làm việc: dậy trước, ngủ sau, chỉ làm điều được giao, giữ trọn danh tiếng cho chủ, khen việc chủ làm tốt. Chủ đối với người dưới: giao việc đúng người, đủ cơm no lương đủ, khi ốm cho nghỉ ngơi chữa trị, có tiệc nhớ chia phần.' },
      { type: 'heading', text: 'Kết' },
      { type: 'text', text: 'Giữ tròn sáu hướng là đời sống tại gia vững vàng — như người giữ tròn thành trì. Trích diễn nghĩa theo Kinh Thiện Sinh (Trường A Hàm); lời văn giản dị dễ áp dụng mỗi ngày.' },
    ],
  },
];

export default SUTRAS_EXTRA;
