// Tịnh Liên Bồ Đề — Dữ liệu kinh văn cho màn hình đọc kinh.
//
// Chữ tụng chính là bản Hán-Việt (Việt âm) của kinh điển cổ (phạm vi công cộng),
// đã đối chiếu với các nguồn tiếng Việt đáng tin cậy:
//   - Chú Đại Bi: chudaibi.vn (so với Đại Chánh Tạng 1060), gocnha.com.vn (bản 84 câu),
//     daotranglienhoa.com, Kinh Nhật Tụng (HT. Thích Minh Thời, NXB Tôn giáo 2002).
//   - Kinh A Di Đà: duongvecuclac.com (kèm chữ Hán), loiphatday.org, tuvienquangduc.com.au.
//   - Kinh Phổ Môn: chuatulam.net, chuatutam.net, rongmotamhon.net (bản Cưu Ma La Thập).
//   - Thần chú & kệ hồi hướng: Kinh Nhật Tụng (HT. Thích Minh Thời), tuvienquangduc.com.au,
//     loiphatday.org, phatgiao.org.vn, chuduocsu.vn, tapchinghiencuuphathoc.vn.
// Dòng `vi` là lời diễn đạt lại bằng văn giản dị để người đọc hiểu nghĩa, không chép
// nguyên văn bản dịch của một dịch giả. Đà-la-ni chỉ ghi phiên âm.
//
// v2.4.0: mở rộng 8 bài kinh/kệ sưu tầm từ nhiều dòng — xem nguồn từng bài trong
// `src/data/sutras-more.js` (Bát Đại Nhân Giác, Di Giáo, Kim Cang trích, kệ Lục Tổ,
// kệ Thất Phật, Vô Lượng Thọ trích, Pháp Cú trích, Thiện Sinh lục phương).
//
// Cấu trúc block:
//   { type: 'heading', text }        — tiêu đề nhỏ trong bài
//   { type: 'verse', han, vi }       — một câu/đoạn Hán-Việt + nghĩa Việt
//   { type: 'text', text }           — đoạn dẫn (lời khai kinh, lời hiệu chú...)
//   { type: 'mantra', text, no }     — một câu chú, `no` đánh số từ 1

import SUTRAS_EXTRA from './sutras-more.js';
import SUTRAS_EXTRA2 from './sutras-more2.js';

const BASE_SUTRAS = [
  // ─────────────────────────────────────────────────────────────────────────────
  // 1. BÁT NHÃ TÂM KINH
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 'tam-tinh',
    title: 'Bát Nhã Tâm Kinh',
    subtitle: 'Ma-ha Bát-nhã-ba-la-mật-đa tâm kinh',
    categories: ['phothong', 'kinhdien'],
    description:
      'Bài kinh ngắn nhất mà tóm trọn tinh thần tạng Bát Nhã: thấy rỗng năm uẩn để qua hết mọi khổ ách. Được tụng hằng ngày ở hầu hết các chùa.',
    blocks: [
      { type: 'text', text: 'Nam mô Bổn Sư Thích Ca Mâu Ni Phật. (3 lần)' },
      { type: 'heading', text: 'Ma-ha Bát-nhã-ba-la-mật-đa tâm kinh' },
      {
        type: 'verse',
        han: 'Quán Tự Tại Bồ Tát, hành thâm Bát-nhã-ba-la-mật-đa thời, chiếu kiến ngũ uẩn giai không, độ nhất thiết khổ ách.',
        vi: 'Bồ Tát Quán Tự Tại, khi hành sâu phép Bát-nhã-ba-la-mật-đa, thấy rõ năm uẩn đều là rỗng không, nên vượt qua hết mọi khổ đau tai ách.',
      },
      {
        type: 'verse',
        han: 'Xá Lợi Tử! Sắc bất dị không, không bất dị sắc; sắc tức thị không, không tức thị sắc; thọ, tưởng, hành, thức, diệc phục như thị.',
        vi: 'Này ông Xá Lợi Tử! Sắc không khác không, không không khác sắc; sắc chính là không, không chính là sắc. Thọ, tưởng, hành, thức cũng lại như vậy.',
      },
      {
        type: 'verse',
        han: 'Xá Lợi Tử! Thị chư pháp không tướng: bất sinh, bất diệt, bất cấu, bất tịnh, bất tăng, bất giảm.',
        vi: 'Này ông Xá Lợi Tử! Tướng không của muôn pháp là: không sinh, không diệt, không nhơ, không sạch, không thêm, không bớt.',
      },
      {
        type: 'verse',
        han: 'Thị cố không trung vô sắc, vô thọ, tưởng, hành, thức; vô nhãn, nhĩ, tỷ, thiệt, thân, ý; vô sắc, thanh, hương, vị, xúc, pháp; vô nhãn giới, nãi chí vô ý thức giới.',
        vi: 'Cho nên trong chân không không có sắc, không có thọ, tưởng, hành, thức; không có mắt, tai, mũi, lưỡi, thân, ý; không có sắc, thanh, hương, vị, xúc, pháp; từ nhãn giới cho đến ý thức giới đều không có.',
      },
      {
        type: 'verse',
        han: 'Vô vô minh, diệc vô vô minh tận; nãi chí vô lão tử, diệc vô lão tử tận; vô khổ, tập, diệt, đạo; vô trí, diệc vô đắc.',
        vi: 'Không có vô minh, cũng không có cái hết vô minh; cho đến không có già chết, cũng không có cái hết già chết; không có khổ, tập, diệt, đạo; không có trí, cũng không có chỗ đắc.',
      },
      {
        type: 'verse',
        han: 'Dĩ vô sở đắc cố, Bồ đề Tát đỏa y Bát-nhã-ba-la-mật-đa cố, tâm vô quái ngại; vô quái ngại cố, vô hữu khủng bố;',
        vi: 'Vì không có chỗ đắc, Bồ Tát nương theo Bát-nhã-ba-la-mật-đa nên tâm không vướng mắc; vì không vướng mắc nên không có kinh sợ;',
      },
      {
        type: 'verse',
        han: 'Viễn ly điên đảo mộng tưởng, cứu cánh Niết bàn.',
        vi: 'Lìa hẳn mọi điên đảo mộng tưởng, đạt đến Niết bàn rốt ráo.',
      },
      {
        type: 'verse',
        han: 'Tam thế chư Phật y Bát-nhã-ba-la-mật-đa cố, đắc A nậu đa la tam miệu tam Bồ đề.',
        vi: 'Chư Phật ba đời đều nương theo Bát-nhã-ba-la-mật-đa mà chứng quả Vô thượng chánh đẳng chánh giác.',
      },
      {
        type: 'verse',
        han: 'Cố tri Bát-nhã-ba-la-mật-đa, thị đại thần chú, thị đại minh chú, thị vô thượng chú, thị vô đẳng đẳng chú, năng trừ nhất thiết khổ, chân thiệt bất hư.',
        vi: 'Nên biết Bát-nhã-ba-la-mật-đa là đại thần chú, là đại minh chú, là vô thượng chú, là vô đẳng đẳng chú, có thể trừ hết mọi khổ, chân thật không hư dối.',
      },
      {
        type: 'verse',
        han: 'Cố thuyết Bát-nhã-ba-la-mật-đa chú, tức thuyết chú viết:',
        vi: 'Vậy nói chú Bát-nhã-ba-la-mật-đa, tức liền nói chú rằng:',
      },
      { type: 'mantra', text: 'Yết đế yết đế, ba-la-yết-đế, ba-la-tăng-yết-đế, bồ-đề ta-bà-ha.', no: 1 },
      { type: 'text', text: 'Ma-ha Bát-nhã-ba-la-mật-đa tâm kinh. (3 lần)' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // 2. CHÚ ĐẠI BI (84 câu)
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 'chu-dai-bi',
    title: 'Chú Đại Bi',
    subtitle: 'Thiên thủ thiên nhãn vô ngại đại bi tâm đà la ni',
    categories: ['phothong', 'thanchu'],
    description:
      'Thần chú 84 câu của Bồ Tát Quán Thế Âm, lòng từ bi vô ngại cứu khổ chúng sinh. Bài chú phổ thông nhất, trì tụng hằng ngày ở mọi chùa.',
    blocks: [
      { type: 'text', text: 'Nam mô Đại Bi Hội Thượng Phật Bồ Tát. (3 lần)' },
      { type: 'heading', text: 'Thiên thủ thiên nhãn vô ngại đại bi tâm đà la ni' },
      { type: 'mantra', text: 'Nam mô hắc ra đát na đa ra dạ da', no: 1 },
      { type: 'mantra', text: 'Nam mô a rị da', no: 2 },
      { type: 'mantra', text: 'Bà lô yết đế thước bát ra da', no: 3 },
      { type: 'mantra', text: 'Bồ đề tát đỏa bà da', no: 4 },
      { type: 'mantra', text: 'Ma ha tát đỏa bà da', no: 5 },
      { type: 'mantra', text: 'Ma ha ca lô ni ca da', no: 6 },
      { type: 'mantra', text: 'Án', no: 7 },
      { type: 'mantra', text: 'Tát bàn ra phạt duệ', no: 8 },
      { type: 'mantra', text: 'Số đát na đát tỏa', no: 9 },
      { type: 'mantra', text: 'Nam mô tất kiết lật đỏa y mông a rị da', no: 10 },
      { type: 'mantra', text: 'Bà lô kiết đế thất Phật ra lăng đà bà', no: 11 },
      { type: 'mantra', text: 'Nam mô na ra cẩn trì', no: 12 },
      { type: 'mantra', text: 'Hê rị ma ha bàn đa sa mế', no: 13 },
      { type: 'mantra', text: 'Tát bà a tha đậu du bằng', no: 14 },
      { type: 'mantra', text: 'A thệ dựng', no: 15 },
      { type: 'mantra', text: 'Tát bà tát đa na ma bà tát đa na ma bà già', no: 16 },
      { type: 'mantra', text: 'Ma phạt đạt đậu', no: 17 },
      { type: 'mantra', text: 'Đát điệt tha', no: 18 },
      { type: 'mantra', text: 'Án, a bà lô hê', no: 19 },
      { type: 'mantra', text: 'Lô ca đế', no: 20 },
      { type: 'mantra', text: 'Ca ra đế', no: 21 },
      { type: 'mantra', text: 'Di hê rị', no: 22 },
      { type: 'mantra', text: 'Ma ha bồ đề tát đỏa', no: 23 },
      { type: 'mantra', text: 'Tát bà tát bà', no: 24 },
      { type: 'mantra', text: 'Ma ra ma ra', no: 25 },
      { type: 'mantra', text: 'Ma hê ma hê rị đà dựng', no: 26 },
      { type: 'mantra', text: 'Cu lô cu lô yết mông', no: 27 },
      { type: 'mantra', text: 'Độ lô độ lô phạt xà da đế', no: 28 },
      { type: 'mantra', text: 'Ma ha phạt xà da đế', no: 29 },
      { type: 'mantra', text: 'Đà ra đà ra', no: 30 },
      { type: 'mantra', text: 'Địa rị ni', no: 31 },
      { type: 'mantra', text: 'Thất Phật ra da', no: 32 },
      { type: 'mantra', text: 'Giá ra giá ra', no: 33 },
      { type: 'mantra', text: 'Mạ mạ phạt ma ra', no: 34 },
      { type: 'mantra', text: 'Mục đế lệ', no: 35 },
      { type: 'mantra', text: 'Y hê di hê', no: 36 },
      { type: 'mantra', text: 'Thất na thất na', no: 37 },
      { type: 'mantra', text: 'A ra sâm Phật ra xá lợi', no: 38 },
      { type: 'mantra', text: 'Phạt sa phạt sâm', no: 39 },
      { type: 'mantra', text: 'Phật ra xá da', no: 40 },
      { type: 'mantra', text: 'Hô lô hô lô ma ra', no: 41 },
      { type: 'mantra', text: 'Hô lô hô lô hê rị', no: 42 },
      { type: 'mantra', text: 'Ta ra ta ra', no: 43 },
      { type: 'mantra', text: 'Tất rị tất rị', no: 44 },
      { type: 'mantra', text: 'Tô rô tô rô', no: 45 },
      { type: 'mantra', text: 'Bồ đề dạ bồ đề dạ', no: 46 },
      { type: 'mantra', text: 'Bồ đà dạ bồ đà dạ', no: 47 },
      { type: 'mantra', text: 'Di đế rị dạ', no: 48 },
      { type: 'mantra', text: 'Na ra cẩn trì', no: 49 },
      { type: 'mantra', text: 'Địa rị sắc ni na', no: 50 },
      { type: 'mantra', text: 'Ba dạ ma na', no: 51 },
      { type: 'mantra', text: 'Ta bà ha', no: 52 },
      { type: 'mantra', text: 'Tất đà dạ', no: 53 },
      { type: 'mantra', text: 'Ta bà ha', no: 54 },
      { type: 'mantra', text: 'Ma ha tất đà dạ', no: 55 },
      { type: 'mantra', text: 'Ta bà ha', no: 56 },
      { type: 'mantra', text: 'Tất đà du nghệ', no: 57 },
      { type: 'mantra', text: 'Thất bàn ra dạ', no: 58 },
      { type: 'mantra', text: 'Ta bà ha', no: 59 },
      { type: 'mantra', text: 'Na ra cẩn trì', no: 60 },
      { type: 'mantra', text: 'Ta bà ha', no: 61 },
      { type: 'mantra', text: 'Ma ra na ra', no: 62 },
      { type: 'mantra', text: 'Ta bà ha', no: 63 },
      { type: 'mantra', text: 'Tất ra tăng a mục khê da', no: 64 },
      { type: 'mantra', text: 'Ta bà ha', no: 65 },
      { type: 'mantra', text: 'Ta bà ma ha a tất đà dạ', no: 66 },
      { type: 'mantra', text: 'Ta bà ha', no: 67 },
      { type: 'mantra', text: 'Giả kiết ra a tất đà dạ', no: 68 },
      { type: 'mantra', text: 'Ta bà ha', no: 69 },
      { type: 'mantra', text: 'Ba đà ma yết tất đà dạ', no: 70 },
      { type: 'mantra', text: 'Ta bà ha', no: 71 },
      { type: 'mantra', text: 'Na ra cẩn trì bàn đà ra dạ', no: 72 },
      { type: 'mantra', text: 'Ta bà ha', no: 73 },
      { type: 'mantra', text: 'Ma bà lợi thắng yết ra dạ', no: 74 },
      { type: 'mantra', text: 'Ta bà ha', no: 75 },
      { type: 'mantra', text: 'Nam mô hắc ra đát na đa ra dạ da', no: 76 },
      { type: 'mantra', text: 'Nam mô a rị da', no: 77 },
      { type: 'mantra', text: 'Bà lô kiết đế', no: 78 },
      { type: 'mantra', text: 'Thước bàn ra dạ', no: 79 },
      { type: 'mantra', text: 'Ta bà ha', no: 80 },
      { type: 'mantra', text: 'Án, tất điện đô', no: 81 },
      { type: 'mantra', text: 'Mạn đa ra', no: 82 },
      { type: 'mantra', text: 'Bạt đà dạ', no: 83 },
      { type: 'mantra', text: 'Ta bà ha', no: 84 },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // 3. KINH A DI ĐÀ
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 'kinh-a-di-da',
    title: 'Kinh A Di Đà',
    subtitle: 'Phật thuyết A Di Đà kinh — Tam Tạng Pháp sư Cưu Ma La Thập dịch',
    categories: ['phothong', 'kinhdien'],
    description:
      'Đức Phật giới thiệu cõi Cực Lạc và Phật A Di Đà, khuyên phát nguyện vãng sinh bằng cách chấp trì danh hiệu. Kinh căn bản của Tịnh độ tông.',
    blocks: [
      { type: 'text', text: 'Nam mô Tây phương Cực Lạc thế giới Đại từ Đại bi A Di Đà Phật. (3 lần)' },
      { type: 'heading', text: 'Phần mở đầu: Cảnh Phật thuyết pháp' },
      {
        type: 'verse',
        han: 'Như thị ngã văn: Nhất thời, Phật tại Xá Vệ quốc, Kỳ thọ Cấp Cô Độc viên, dữ đại Tỳ kheo tăng, thiên nhị bách ngũ thập nhân câu, giai thị đại A la hán, chúng sở tri thức:',
        vi: 'Tôi nghe như vầy: Một thuở, Đức Phật ở nước Xá Vệ, trong vườn Kỳ thọ Cấp Cô Độc, cùng với đại Tỳ kheo tăng một nghìn hai trăm năm mươi người, đều là bậc đại A la hán, ai cũng biết đến:',
      },
      {
        type: 'verse',
        han: 'Trưởng lão Xá Lợi Phất, Ma ha Mục Kiền Liên, Ma ha Ca Diếp, Ma ha Ca Chiên Diên, Ma ha Câu Hy La, Ly Bà Đa, Châu Lợi Bàn Đà Dà, Nan Đà, A Nan Đà, La Hầu La, Kiều Phạm Ba Đề, Tân Đầu Lô Phả La Đọa, Ca Lưu Đà Di, Ma ha Kiếp Tân Na, Bạc Câu La, A Nậu Lâu Đà, như thị đẳng chư đại đệ tử;',
        vi: 'Có các vị trưởng lão là Xá Lợi Phất, Mục Kiền Liên, Ca Diếp, Ca Chiên Diên, Câu Hy La, Ly Bà Đa, Châu Lợi Bàn Đà Dà, Nan Đà, A Nan Đà, La Hầu La, Kiều Phạm Ba Đề, Tân Đầu Lô Phả La Đọa, Ca Lưu Đà Di, Kiếp Tân Na, Bạc Câu La, A Nậu Lâu Đà, cùng các đại đệ tử như vậy;',
      },
      {
        type: 'verse',
        han: 'Tinh chư Bồ Tát Ma ha tát: Văn Thù Sư Lợi Pháp Vương Tử, A Dật Đa Bồ Tát, Kiền Đà Ha Đề Bồ Tát, Thường Tinh Tấn Bồ Tát, dữ như thị đẳng chư đại Bồ Tát, cập Thích Đề Hoàn Nhân đẳng, vô lượng chư thiên đại chúng câu.',
        vi: 'Và các Bồ Tát Ma ha tát: Pháp Vương Tử Văn Thù Sư Lợi, Bồ Tát A Dật Đa, Bồ Tát Kiền Đà Ha Đề, Bồ Tát Thường Tinh Tấn, cùng các đại Bồ Tát như vậy; lại có Thích Đề Hoàn Nhân cùng vô lượng trời, người trong đại chúng đều cùng hội họp.',
      },
      { type: 'heading', text: 'Phần 1: Cõi Cực Lạc và những sự trang nghiêm' },
      {
        type: 'verse',
        han: 'Nhĩ thời, Phật cáo Trưởng lão Xá Lợi Phất: “Tùng thị Tây phương, quá thập vạn ức Phật độ, hữu thế giới danh viết Cực Lạc, kỳ độ hữu Phật, hiệu A Di Đà, kim hiện tại thuyết pháp.”',
        vi: 'Bấy giờ Đức Phật bảo Trưởng lão Xá Lợi Phất: “Từ đây về phía Tây, qua mười vạn ức cõi Phật, có một thế giới tên là Cực Lạc; trong cõi đó có vị Phật hiệu A Di Đà, nay đang thuyết pháp.”',
      },
      {
        type: 'verse',
        han: '“Xá Lợi Phất! Bỉ độ hà cố danh vi Cực Lạc? Kỳ quốc chúng sinh vô hữu chúng khổ, đản thọ chư lạc, cố danh Cực Lạc.”',
        vi: '“Này ông Xá Lợi Phất! Cõi ấy vì sao gọi là Cực Lạc? Vì chúng sinh trong nước ấy không có các nỗi khổ, chỉ hưởng mọi sự vui, nên gọi là Cực Lạc.”',
      },
      {
        type: 'verse',
        han: '“Hựu Xá Lợi Phất! Cực Lạc quốc độ, thất trùng lan thuẫn, thất trùng la võng, thất trùng hàng thọ, giai thị tứ bảo, châu tráp vi nhiễu, thị cố bỉ quốc danh vi Cực Lạc.”',
        vi: '“Lại nữa này Xá Lợi Phất! Cõi Cực Lạc có bảy tầng lan can, bảy tầng lưới báu, bảy hàng cây báu, đều làm bằng bốn thứ báu, bao quanh khắp nơi, vì thế cõi ấy gọi là Cực Lạc.”',
      },
      {
        type: 'verse',
        han: '“Hựu Xá Lợi Phất! Cực Lạc quốc độ, hữu thất bảo trì, bát công đức thủy, sung mãn kỳ trung. Trì để thuần dĩ kim sa bố địa, tứ biên giai đạo, kim ngân, lưu ly, pha lê hiệp thành.',
        vi: '“Lại nữa này Xá Lợi Phất! Cõi Cực Lạc có ao bằng thất bảo, nước có tám công đức đầy trọn trong ao. Đáy ao toàn là cát vàng trải nền, bốn bên bờ đều làm bằng đường vàng, bạc, lưu ly, pha lê.',
      },
      {
        type: 'verse',
        han: 'Thượng hữu lâu các, diệc dĩ kim ngân, lưu ly, pha lê, xa cừ, xích châu, mã não nhi nghiêm sức chi. Trì trung liên hoa, đại như xa luân, thanh sắc thanh quang, huỳnh sắc huỳnh quang, xích sắc xích quang, bạch sắc bạch quang, vi diệu hương khiết.',
        vi: 'Trên có lầu các cũng dùng vàng, bạc, lưu ly, pha lê, xa cừ, châu đỏ, mã não mà trang sức. Trong ao có hoa sen lớn như bánh xe: hoa màu xanh thì ánh xanh, màu vàng thì ánh vàng, màu đỏ thì ánh đỏ, màu trắng thì ánh trắng, đều vi diệu thơm tho sạch sẽ.',
      },
      {
        type: 'verse',
        han: 'Xá Lợi Phất! Cực Lạc quốc độ, thành tựu như thị công đức trang nghiêm.”',
        vi: 'Này ông Xá Lợi Phất! Cõi Cực Lạc thành tựu những công đức trang nghiêm như vậy.',
      },
      {
        type: 'verse',
        han: '“Hựu Xá Lợi Phất! Bỉ Phật quốc độ, thường tác thiên nhạc, huỳnh kim vi địa, trú dạ lục thời, vũ thiên mạn đà la hoa.',
        vi: '“Lại nữa này Xá Lợi Phất! Cõi Phật ấy thường có thiên nhạc vang vọng, đất bằng vàng ròng, ngày đêm sáu thời trời rơi xuống hoa mạn đà la.',
      },
      {
        type: 'verse',
        han: 'Kỳ độ chúng sinh, thường dĩ thanh đán, các dĩ y kích, thạnh chúng diệu hoa, cúng dường tha phương, thập vạn ức Phật. Tức dĩ thực thời, hoàn đáo bổn quốc, phạn thực kinh hành.',
        vi: 'Chúng sinh cõi ấy mỗi sáng thường lấy túi y đựng đầy các thứ hoa thơm, đi cúng dường mười vạn ức Phật ở các phương khác; đến giờ ăn thì trở về nước mình, ăn xong liền kinh hành.',
      },
      {
        type: 'verse',
        han: 'Xá Lợi Phất! Cực Lạc quốc độ, thành tựu như thị công đức trang nghiêm.”',
        vi: 'Này ông Xá Lợi Phất! Cõi Cực Lạc thành tựu những công đức trang nghiêm như vậy.',
      },
      {
        type: 'verse',
        han: '“Phục thứ Xá Lợi Phất! Bỉ quốc thường hữu chủng chủng kỳ diệu tạp sắc chi điểu: bạch hạc, khổng tước, anh võ, xá lợi, ca lăng tần già, cộng mạng chi điểu.',
        vi: '“Lại nữa này Xá Lợi Phất! Cõi ấy thường có các loài chim kỳ diệu nhiều màu sắc: chim bạch hạc, chim khổng tước, chim anh vũ, chim xá lợi, chim ca lăng tần già, chim cộng mạng.',
      },
      {
        type: 'verse',
        han: 'Thị chư chúng điểu, trú dạ lục thời, xuất hòa nhã âm. Kỳ âm diễn xướng ngũ căn, ngũ lực, thất bồ đề phần, bát thánh đạo phần, như thị đẳng pháp.',
        vi: 'Các loài chim ấy ngày đêm sáu thời cùng phát tiếng hòa nhã; tiếng ấy diễn nói năm căn, năm lực, bảy bồ đề phần, tám thánh đạo phần và các pháp như vậy.',
      },
      {
        type: 'verse',
        han: 'Kỳ độ chúng sinh, văn thị âm dĩ, giai tất niệm Phật, niệm Pháp, niệm Tăng.',
        vi: 'Chúng sinh cõi ấy nghe tiếng chim rồi, đều nhất tâm niệm Phật, niệm Pháp, niệm Tăng.',
      },
      {
        type: 'verse',
        han: '“Xá Lợi Phất! Nhữ vật vị thử điểu, thiệt thị tội báo sở sinh. Sở dĩ giả hà? Bỉ Phật quốc độ, vô tam ác đạo.',
        vi: '“Này ông Xá Lợi Phất! Ông chớ nghĩ rằng những chim này thật do tội báo mà sinh. Vì sao? Cõi Phật ấy không có ba đường ác.',
      },
      {
        type: 'verse',
        han: 'Xá Lợi Phất! Kỳ Phật quốc độ, thượng vô ác đạo chi danh, hà huống hữu thiệt. Thị chư chúng điểu, giai thị A Di Đà Phật, dục linh pháp âm tuyên lưu, biến hóa sở tác.”',
        vi: 'Này ông Xá Lợi Phất! Cõi Phật ấy đến tên của đường ác còn không có, huống chi là có thật. Các loài chim này đều là do Phật A Di Đà muốn cho pháp âm lan rộng mà biến hóa ra.”',
      },
      {
        type: 'verse',
        han: '“Xá Lợi Phất! Bỉ Phật quốc độ, vi phong suy động, chư bảo hàng thọ, cập bảo la võng, xuất vi diệu âm, thí như bách thiên chủng nhạc, đồng thời câu tác.',
        vi: '“Này ông Xá Lợi Phất! Ở cõi Phật ấy, gió nhẹ thổi động các hàng cây báu và lưới báu, phát ra tiếng vi diệu, như trăm nghìn thứ nhạc cùng tấu một lúc.',
      },
      {
        type: 'verse',
        han: 'Văn thị âm giả, tự nhiên giai sinh niệm Phật, niệm Pháp, niệm Tăng chi tâm.',
        vi: 'Người nghe được tiếng ấy, tự nhiên đều dấy lòng niệm Phật, niệm Pháp, niệm Tăng.',
      },
      {
        type: 'verse',
        han: 'Xá Lợi Phất! Kỳ Phật quốc độ, thành tựu như thị công đức trang nghiêm.”',
        vi: 'Này ông Xá Lợi Phất! Cõi Phật ấy thành tựu những công đức trang nghiêm như vậy.',
      },
      { type: 'heading', text: 'Phần 2: Danh hiệu A Di Đà và công đức của người sinh về' },
      {
        type: 'verse',
        han: '“Xá Lợi Phất! Ư nhữ ý vân hà? Bỉ Phật hà cố hiệu A Di Đà?',
        vi: '“Này ông Xá Lợi Phất! Ý ông nghĩ sao? Vị Phật ấy vì sao hiệu là A Di Đà?',
      },
      {
        type: 'verse',
        han: 'Xá Lợi Phất! Bỉ Phật quang minh vô lượng, chiếu thập phương quốc, vô sở chướng ngại, thị cố hiệu vi A Di Đà.',
        vi: 'Này ông Xá Lợi Phất! Ánh sáng của Phật ấy vô lượng, chiếu khắp các cõi mười phương, không gì chướng ngại, nên hiệu là A Di Đà.',
      },
      {
        type: 'verse',
        han: 'Hựu Xá Lợi Phất! Bỉ Phật thọ mạng, cập kỳ nhân dân, vô lượng vô biên a tăng kỳ kiếp, cố danh A Di Đà.',
        vi: 'Lại nữa này Xá Lợi Phất! Tuổi thọ của Phật ấy và dân chúng cõi ấy vô lượng vô biên a tăng kỳ kiếp, nên tên là A Di Đà.',
      },
      {
        type: 'verse',
        han: 'Xá Lợi Phất! A Di Đà Phật thành Phật dĩ lai, ư kim thập kiếp.',
        vi: 'Này ông Xá Lợi Phất! Từ khi Phật A Di Đà thành Phật đến nay đã mười kiếp.',
      },
      {
        type: 'verse',
        han: '“Hựu Xá Lợi Phất! Bỉ Phật hữu vô lượng vô biên Thanh văn đệ tử, giai A la hán, phi thị toán số chi sở năng tri. Chư Bồ Tát chúng, diệc phục như thị.',
        vi: '“Lại nữa này Xá Lợi Phất! Phật ấy có vô lượng vô biên đệ tử Thanh văn, đều là A la hán, không thể đếm tính cho hết. Số Bồ Tát ở đó cũng lại như vậy.',
      },
      {
        type: 'verse',
        han: 'Xá Lợi Phất! Bỉ Phật quốc độ, thành tựu như thị công đức trang nghiêm.”',
        vi: 'Này ông Xá Lợi Phất! Cõi Phật ấy thành tựu những công đức trang nghiêm như vậy.',
      },
      {
        type: 'verse',
        han: '“Hựu Xá Lợi Phất! Cực Lạc quốc độ, chúng sinh sinh giả, giai thị a bệ bạt trí, kỳ trung đa hữu nhất sinh bổ xứ.',
        vi: '“Lại nữa này Xá Lợi Phất! Chúng sinh sinh về cõi Cực Lạc đều là bậc không còn thối chuyển, trong đó có nhiều vị chỉ còn một đời nữa sẽ thành Phật.',
      },
      {
        type: 'verse',
        han: 'Kỳ số thậm đa, phi thị toán số sở năng tri chi, đản khả dĩ vô lượng vô biên a tăng kỳ thuyết.',
        vi: 'Số lượng nhiều vô kể, không thể tính đếm mà biết, chỉ có thể lấy vô lượng vô biên a tăng kỳ để nói.',
      },
      { type: 'heading', text: 'Phần 3: Phát nguyện vãng sinh và phương pháp trì danh' },
      {
        type: 'verse',
        han: '“Xá Lợi Phất! Chúng sinh văn giả, ưng đương phát nguyện, nguyện sinh bỉ quốc. Sở dĩ giả hà? Đắc dữ như thị chư thượng thiện nhân, câu hội nhất xứ.”',
        vi: '“Này ông Xá Lợi Phất! Chúng sinh nghe được điều này nên phát nguyện sinh về cõi ấy. Vì sao? Vì được cùng hội với những bậc thượng thiện nhân như vậy.”',
      },
      {
        type: 'verse',
        han: '“Xá Lợi Phất! Bất khả dĩ thiểu thiện căn, phước đức nhân duyên, đắc sinh bỉ quốc.”',
        vi: '“Này ông Xá Lợi Phất! Không thể nhờ chút ít thiện căn phước đức nhân duyên mà được sinh về cõi ấy.”',
      },
      {
        type: 'verse',
        han: '“Xá Lợi Phất! Nhược hữu thiện nam tử, thiện nữ nhân, văn thuyết A Di Đà Phật, chấp trì danh hiệu, nhược nhất nhật, nhị nhật, tam nhật, tứ nhật, ngũ nhật, lục nhật, thất nhật, nhất tâm bất loạn.',
        vi: '“Này ông Xá Lợi Phất! Nếu có thiện nam tử, thiện nữ nhân nghe nói về Phật A Di Đà, liền giữ danh hiệu Phật ấy; một ngày, hai ngày, ba ngày, bốn ngày, năm ngày, sáu ngày, bảy ngày, tâm nhất tâm không loạn.',
      },
      {
        type: 'verse',
        han: 'Kỳ nhân lâm mạng chung thời, A Di Đà Phật dữ chư Thánh chúng, hiện tại kỳ tiền. Thị nhân chung thời, tâm bất điên đảo, tức đắc vãng sinh A Di Đà Phật Cực Lạc quốc độ.”',
        vi: 'Người ấy lúc sắp mạng chung, Phật A Di Đà cùng chư Thánh chúng hiện ra trước mặt. Người ấy lúc mất, tâm không điên đảo, liền được vãng sinh về cõi Cực Lạc của Phật A Di Đà.”',
      },
      {
        type: 'verse',
        han: '“Xá Lợi Phất! Ngã kiến thị lợi, cố thuyết thử ngôn. Nhược hữu chúng sinh, văn thị thuyết giả, ưng đương phát nguyện, sinh bỉ quốc độ.”',
        vi: '“Này ông Xá Lợi Phất! Ta thấy lợi ích này nên nói những lời trên. Nếu có chúng sinh nghe được lời này, nên phát nguyện sinh về cõi ấy.”',
      },
      {
        type: 'verse',
        han: '“Xá Lợi Phất! Như ngã kim giả, tán thán A Di Đà Phật, bất khả tư nghị công đức chi lợi.”',
        vi: '“Này ông Xá Lợi Phất! Như ta hôm nay tán thán lợi ích công đức không thể nghĩ bàn của Phật A Di Đà.”',
      },
      { type: 'heading', text: 'Phần 4: Chư Phật sáu phương khuyến tín' },
      {
        type: 'verse',
        han: '“Đông phương diệc hữu A Súc Bệ Phật, Tu Di Tướng Phật, Đại Tu Di Phật, Tu Di Quang Phật, Diệu Âm Phật, như thị đẳng hằng hà sa số chư Phật,',
        vi: '“Phương Đông cũng có Phật A Súc Bệ, Phật Tu Di Tướng, Phật Đại Tu Di, Phật Tu Di Quang, Phật Diệu Âm, cùng các Phật nhiều như cát sông Hằng,',
      },
      {
        type: 'verse',
        han: 'các ư kỳ quốc, xuất quảng trường thiệt tướng, biến phú tam thiên đại thiên thế giới, thuyết thành thiệt ngôn: “Nhữ đẳng chúng sinh, đương tín thị xưng tán bất khả tư nghị công đức, nhất thiết chư Phật sở hộ niệm kinh.”',
        vi: 'mỗi vị trong cõi mình đều đưa ra tướng lưỡi rộng dài che khắp cả một tam thiên đại thiên thế giới, nói lời thành thật rằng: “Các ông chúng sinh nên tin kinh này, được xưng tán công đức không thể nghĩ bàn, được hết thảy chư Phật hộ niệm.”',
      },
      {
        type: 'verse',
        han: '“Xá Lợi Phất! Nam phương thế giới, hữu Nhật Nguyệt Đăng Phật, Danh Văn Quang Phật, Đại Diệm Kiên Phật, Tu Di Đăng Phật, Vô Lượng Tinh Tấn Phật, như thị đẳng hằng hà sa số chư Phật,',
        vi: '“Này ông Xá Lợi Phất! Phương Nam có Phật Nhật Nguyệt Đăng, Phật Danh Văn Quang, Phật Đại Diệm Kiên, Phật Tu Di Đăng, Phật Vô Lượng Tinh Tấn, cùng các Phật nhiều như cát sông Hằng,',
      },
      {
        type: 'verse',
        han: 'các ư kỳ quốc, xuất quảng trường thiệt tướng, biến phú tam thiên đại thiên thế giới, thuyết thành thiệt ngôn: “Nhữ đẳng chúng sinh, đương tín thị xưng tán bất khả tư nghị công đức, nhất thiết chư Phật sở hộ niệm kinh.”',
        vi: 'mỗi vị đều đưa lưỡi rộng dài che khắp tam thiên đại thiên thế giới, nói lời thành thật: “Các ông chúng sinh nên tin kinh này, được xưng tán công đức không thể nghĩ bàn, được hết thảy chư Phật hộ niệm.”',
      },
      {
        type: 'verse',
        han: '“Xá Lợi Phất! Tây phương thế giới, hữu Vô Lượng Thọ Phật, Vô Lượng Tướng Phật, Vô Lượng Tràng Phật, Đại Quang Phật, Đại Minh Phật, Bảo Tướng Phật, Tịnh Quang Phật, như thị đẳng hằng hà sa số chư Phật,',
        vi: '“Này ông Xá Lợi Phất! Phương Tây có Phật Vô Lượng Thọ, Phật Vô Lượng Tướng, Phật Vô Lượng Tràng, Phật Đại Quang, Phật Đại Minh, Phật Bảo Tướng, Phật Tịnh Quang, cùng các Phật nhiều như cát sông Hằng,',
      },
      {
        type: 'verse',
        han: 'các ư kỳ quốc, xuất quảng trường thiệt tướng, biến phú tam thiên đại thiên thế giới, thuyết thành thiệt ngôn: “Nhữ đẳng chúng sinh, đương tín thị xưng tán bất khả tư nghị công đức, nhất thiết chư Phật sở hộ niệm kinh.”',
        vi: 'mỗi vị đều đưa lưỡi rộng dài che khắp tam thiên đại thiên thế giới, nói lời thành thật: “Các ông chúng sinh nên tin kinh này, được xưng tán công đức không thể nghĩ bàn, được hết thảy chư Phật hộ niệm.”',
      },
      {
        type: 'verse',
        han: '“Xá Lợi Phất! Bắc phương thế giới, hữu Diệm Kiên Phật, Tối Thắng Âm Phật, Nan Trở Phật, Nhật Sinh Phật, Võng Minh Phật, như thị đẳng hằng hà sa số chư Phật,',
        vi: '“Này ông Xá Lợi Phất! Phương Bắc có Phật Diệm Kiên, Phật Tối Thắng Âm, Phật Nan Trở, Phật Nhật Sinh, Phật Võng Minh, cùng các Phật nhiều như cát sông Hằng,',
      },
      {
        type: 'verse',
        han: 'các ư kỳ quốc, xuất quảng trường thiệt tướng, biến phú tam thiên đại thiên thế giới, thuyết thành thiệt ngôn: “Nhữ đẳng chúng sinh, đương tín thị xưng tán bất khả tư nghị công đức, nhất thiết chư Phật sở hộ niệm kinh.”',
        vi: 'mỗi vị đều đưa lưỡi rộng dài che khắp tam thiên đại thiên thế giới, nói lời thành thật: “Các ông chúng sinh nên tin kinh này, được xưng tán công đức không thể nghĩ bàn, được hết thảy chư Phật hộ niệm.”',
      },
      {
        type: 'verse',
        han: '“Xá Lợi Phất! Hạ phương thế giới, hữu Sư Tử Phật, Danh Văn Phật, Danh Quang Phật, Đạt Ma Phật, Pháp Tràng Phật, Trì Pháp Phật, như thị đẳng hằng hà sa số chư Phật,',
        vi: '“Này ông Xá Lợi Phất! Phương Hạ có Phật Sư Tử, Phật Danh Văn, Phật Danh Quang, Phật Đạt Ma, Phật Pháp Tràng, Phật Trì Pháp, cùng các Phật nhiều như cát sông Hằng,',
      },
      {
        type: 'verse',
        han: 'các ư kỳ quốc, xuất quảng trường thiệt tướng, biến phú tam thiên đại thiên thế giới, thuyết thành thiệt ngôn: “Nhữ đẳng chúng sinh, đương tín thị xưng tán bất khả tư nghị công đức, nhất thiết chư Phật sở hộ niệm kinh.”',
        vi: 'mỗi vị đều đưa lưỡi rộng dài che khắp tam thiên đại thiên thế giới, nói lời thành thật: “Các ông chúng sinh nên tin kinh này, được xưng tán công đức không thể nghĩ bàn, được hết thảy chư Phật hộ niệm.”',
      },
      {
        type: 'verse',
        han: '“Xá Lợi Phất! Thượng phương thế giới, hữu Phạm Âm Phật, Tú Vương Phật, Hương Thượng Phật, Hương Quang Phật, Đại Diệm Kiên Phật, Tạp Sắc Bảo Hoa Nghiêm Thân Phật, Ta La Thọ Vương Phật, Bảo Hoa Đức Phật, Kiến Nhất Thiết Nghĩa Phật, Như Tu Di Sơn Phật, như thị đẳng hằng hà sa số chư Phật,',
        vi: '“Này ông Xá Lợi Phất! Phương Thượng có Phật Phạm Âm, Phật Tú Vương, Phật Hương Thượng, Phật Hương Quang, Phật Đại Diệm Kiên, Phật Tạp Sắc Bảo Hoa Nghiêm Thân, Phật Ta La Thọ Vương, Phật Bảo Hoa Đức, Phật Kiến Nhất Thiết Nghĩa, Phật Như Tu Di Sơn, cùng các Phật nhiều như cát sông Hằng,',
      },
      {
        type: 'verse',
        han: 'các ư kỳ quốc, xuất quảng trường thiệt tướng, biến phú tam thiên đại thiên thế giới, thuyết thành thiệt ngôn: “Nhữ đẳng chúng sinh, đương tín thị xưng tán bất khả tư nghị công đức, nhất thiết chư Phật sở hộ niệm kinh.”',
        vi: 'mỗi vị đều đưa lưỡi rộng dài che khắp tam thiên đại thiên thế giới, nói lời thành thật: “Các ông chúng sinh nên tin kinh này, được xưng tán công đức không thể nghĩ bàn, được hết thảy chư Phật hộ niệm.”',
      },
      { type: 'heading', text: 'Phần 5: Chư Phật hộ niệm và phát nguyện vãng sinh' },
      {
        type: 'verse',
        han: '“Xá Lợi Phất! Ư nhữ ý vân hà? Hà cố danh vi “nhất thiết chư Phật sở hộ niệm kinh”?',
        vi: '“Này ông Xá Lợi Phất! Ý ông nghĩ sao? Vì sao kinh này tên là “được hết thảy chư Phật hộ niệm”?',
      },
      {
        type: 'verse',
        han: '“Xá Lợi Phất! Nhược hữu thiện nam tử, thiện nữ nhân, văn thị kinh, thọ trì giả, cập văn chư Phật danh giả,',
        vi: '“Này ông Xá Lợi Phất! Nếu có thiện nam tử, thiện nữ nhân, nghe kinh này mà thọ trì, hoặc nghe danh hiệu chư Phật,',
      },
      {
        type: 'verse',
        han: 'thị chư thiện nam tử, thiện nữ nhân, giai vi nhất thiết chư Phật chi sở hộ niệm, giai đắc bất thoái chuyển ư A nậu đa la tam miệu tam Bồ đề.',
        vi: 'thì những thiện nam tử, thiện nữ nhân ấy đều được hết thảy chư Phật hộ niệm, đều được không thối chuyển trên con đường Vô thượng chánh đẳng chánh giác.',
      },
      {
        type: 'verse',
        han: 'Thị cố Xá Lợi Phất! Nhữ đẳng giai đương tín thọ ngã ngữ, cập chư Phật sở thuyết.”',
        vi: 'Vì vậy này Xá Lợi Phất! Các ông đều nên tin nhận lời ta và lời chư Phật dạy.”',
      },
      {
        type: 'verse',
        han: '“Xá Lợi Phất! Nhược hữu nhân dĩ phát nguyện, kim phát nguyện, đương phát nguyện, dục sinh A Di Đà Phật quốc giả,',
        vi: '“Này ông Xá Lợi Phất! Nếu có người đã phát nguyện, nay đang phát nguyện, hoặc sẽ phát nguyện, muốn sinh về cõi Phật A Di Đà,',
      },
      {
        type: 'verse',
        han: 'thị chư nhân đẳng, giai đắc bất thoái chuyển ư A nậu đa la tam miệu tam Bồ đề, ư bỉ quốc độ, nhược dĩ sinh, nhược kim sinh, nhược đương sinh.',
        vi: 'thì những người ấy đều được không thối chuyển trên con đường Vô thượng chánh đẳng chánh giác, ở cõi ấy hoặc đã sinh, đang sinh, hoặc sẽ sinh.',
      },
      {
        type: 'verse',
        han: 'Thị cố Xá Lợi Phất! Chư thiện nam tử, thiện nữ nhân, nhược hữu tín giả, ưng đương phát nguyện, sinh bỉ quốc độ.”',
        vi: 'Vì vậy này Xá Lợi Phất! Các thiện nam tử, thiện nữ nhân, nếu có lòng tin, nên phát nguyện sinh về cõi ấy.”',
      },
      {
        type: 'verse',
        han: '“Xá Lợi Phất! Như ngã kim giả, xưng tán chư Phật, bất khả tư nghị công đức, bỉ chư Phật đẳng, diệc xưng tán ngã bất khả tư nghị công đức, nhi tác thị ngôn:',
        vi: '“Này ông Xá Lợi Phất! Như ta hôm nay xưng tán công đức không thể nghĩ bàn của chư Phật, chư Phật ấy cũng xưng tán công đức không thể nghĩ bàn của ta mà nói rằng:',
      },
      {
        type: 'verse',
        han: '“Thích Ca Mâu Ni Phật, năng vi thậm nan hy hữu chi sự, năng ư Ta bà quốc độ, ngũ trược ác thế:',
        vi: '“Đức Thích Ca Mâu Ni Phật có thể làm việc rất khó, hiếm có: có thể ở cõi Ta bà, trong đời ngũ trược ác thế:',
      },
      {
        type: 'verse',
        han: 'kiếp trược, kiến trược, phiền não trược, chúng sinh trược, mạng trược trung, đắc A nậu đa la tam miệu tam Bồ đề,',
        vi: 'giữa kiếp trược, kiến trược, phiền não trược, chúng sinh trược, mạng trược mà thành đạo Vô thượng chánh đẳng chánh giác,',
      },
      {
        type: 'verse',
        han: 'vị chư chúng sinh, thuyết thị nhất thiết thế gian nan tín chi pháp.”',
        vi: 'và vì chư chúng sinh mà thuyết pháp khó tin nhất thế gian này.”',
      },
      {
        type: 'verse',
        han: '“Xá Lợi Phất! Đương tri ngã ư ngũ trược ác thế, hành thử nan sự, đắc A nậu đa la tam miệu tam Bồ đề,',
        vi: '“Này ông Xá Lợi Phất! Nên biết ta trong đời ngũ trược ác thế, làm việc khó này, thành đạo Vô thượng chánh đẳng chánh giác,',
      },
      {
        type: 'verse',
        han: 'vị nhất thiết thế gian, thuyết thử nan tín chi pháp, thị vi thậm nan.”',
        vi: 'vì tất cả thế gian mà thuyết pháp khó tin này, thật là rất khó.”',
      },
      { type: 'heading', text: 'Phần kết: Đại chúng hoan hỷ' },
      {
        type: 'verse',
        han: 'Phật thuyết thử kinh dĩ, Xá Lợi Phất cập chư Tỳ kheo, nhất thiết thế gian, thiên, nhân, a tu la đẳng,',
        vi: 'Đức Phật nói kinh này xong, Xá Lợi Phất cùng chư Tỳ kheo, và trời, nhân, a tu la khắp thế gian',
      },
      {
        type: 'verse',
        han: 'văn Phật sở thuyết, hoan hỷ tín thọ, tác lễ nhi khứ.',
        vi: 'nghe lời Phật dạy, đều hoan hỷ tin nhận, đảnh lễ rồi lui.',
      },
      { type: 'text', text: 'Phật thuyết A Di Đà kinh.' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // 4. KỆ HỒI HƯỚNG
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 'ke-hoi-huong',
    title: 'Kệ Hồi Hướng',
    subtitle: 'Hồi hướng công đức — Tam tự quy y',
    categories: ['phothong'],
    description:
      'Các bài kệ hồi hướng công đức tụng kinh về Tịnh độ, báo tứ trọng ân, tế tam đồ khổ, kèm bài Tam tự quy y dùng để kết thúc thời công phu.',
    blocks: [
      { type: 'heading', text: 'Hồi hướng' },
      {
        type: 'verse',
        han: 'Nguyện dĩ thử công đức, trang nghiêm Phật Tịnh độ. Thượng báo tứ trọng ân, hạ tế tam đồ khổ.',
        vi: 'Nguyện lấy công đức này, trang nghiêm cõi Phật thanh tịnh. Trên đền đáp bốn ơn nặng, dưới cứu khổ ở ba đường dữ.',
      },
      {
        type: 'verse',
        han: 'Nhược hữu kiến văn giả, tất phát Bồ đề tâm. Tận thử nhất báo thân, đồng sinh Cực Lạc quốc.',
        vi: 'Nếu ai được thấy, được nghe, đều phát tâm Bồ đề. Hết đời báo thân này, cùng sinh về nước Cực Lạc.',
      },
      {
        type: 'verse',
        han: 'Nguyện tiêu tam chướng chư phiền não, nguyện đắc trí tuệ chân minh liễu, phổ nguyện tội chướng tất tiêu trừ, thế thế thường hành Bồ Tát đạo.',
        vi: 'Nguyện tiêu ba chướng cùng các phiền não, nguyện được trí tuệ sáng suốt rõ ràng, phổ nguyện tội chướng đều tiêu trừ, đời đời thường hành đạo Bồ Tát.',
      },
      {
        type: 'verse',
        han: 'Nguyện sinh Tây phương Tịnh độ trung, cửu phẩm liên hoa vi phụ mẫu, hoa khai kiến Phật ngộ vô sinh, bất thoái Bồ Tát vi bạn lữ.',
        vi: 'Nguyện sinh về cõi Tây phương Tịnh độ, chín phẩm sen hoa làm cha mẹ, hoa nở thấy Phật ngộ đạo vô sinh, các Bồ Tát không thối chuyển là bạn lành.',
      },
      { type: 'heading', text: 'Tam tự quy y' },
      {
        type: 'verse',
        han: 'Tự quy y Phật, đương nguyện chúng sinh, thể giải đại đạo, phát vô thượng tâm.',
        vi: 'Tự quy y Phật, nguyện cho chúng sinh hiểu thấu đại đạo, phát tâm vô thượng.',
      },
      {
        type: 'verse',
        han: 'Tự quy y Pháp, đương nguyện chúng sinh, thâm nhập kinh tạng, trí tuệ như hải.',
        vi: 'Tự quy y Pháp, nguyện cho chúng sinh thâm nhập kinh tạng, trí tuệ sâu rộng như biển.',
      },
      {
        type: 'verse',
        han: 'Tự quy y Tăng, đương nguyện chúng sinh, thống lý đại chúng, nhất thiết vô ngại.',
        vi: 'Tự quy y Tăng, nguyện cho chúng sinh điều hợp đại chúng, mọi sự không ngại.',
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // 5. KINH PHỔ MÔN
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 'pho-mon',
    title: 'Kinh Phổ Môn',
    subtitle: 'Diệu Pháp Liên Hoa Kinh — Quán Thế Âm Bồ Tát Phổ Môn phẩm thứ 25',
    categories: ['kinhdien'],
    description:
      'Phẩm 25 Kinh Pháp Hoa: Quán Thế Âm nghe tiếng khổ mà cứu độ, hiện đủ loại thân để thuyết pháp. Kinh cầu an quen thuộc mỗi rằm, mùng một.',
    blocks: [
      { type: 'text', text: 'Nam mô Pháp Hoa Hội Thượng Phật Bồ Tát. (3 lần)' },
      { type: 'heading', text: 'Diệu Pháp Liên Hoa Kinh — Quán Thế Âm Bồ Tát Phổ Môn phẩm' },
      {
        type: 'verse',
        han: 'Nhĩ thời, Vô Tận Ý Bồ Tát tức tùng tọa khởi, thiên đãn hữu kiên, hiệp chưởng hướng Phật, nhi tác thị ngôn: “Thế Tôn! Quán Thế Âm Bồ Tát dĩ hà nhân duyên, danh Quán Thế Âm?”',
        vi: 'Bấy giờ, Bồ Tát Vô Tận Ý liền từ chỗ ngồi đứng dậy, trịch áo bày vai phải, chắp tay hướng về Phật mà bạch: “Thưa Thế Tôn! Bồ Tát Quán Thế Âm vì nhân duyên gì mà tên là Quán Thế Âm?”',
      },
      {
        type: 'verse',
        han: 'Phật cáo Vô Tận Ý Bồ Tát: “Thiện nam tử! Nhược hữu vô lượng bách thiên vạn ức chúng sinh, thọ chư khổ não, văn thị Quán Thế Âm Bồ Tát, nhất tâm xưng danh, Quán Thế Âm Bồ Tát tức thời quán kỳ âm thanh, giai đắc giải thoát.',
        vi: 'Phật bảo Bồ Tát Vô Tận Ý: “Thiện nam tử! Nếu có vô lượng trăm nghìn muôn ức chúng sinh chịu các khổ não, nghe đến Bồ Tát Quán Thế Âm mà nhất tâm xưng danh hiệu, Bồ Tát Quán Thế Âm liền lúc ấy quán sát tiếng kêu của họ, đều được giải thoát.',
      },
      {
        type: 'verse',
        han: 'Nhược hữu trì thị Quán Thế Âm Bồ Tát danh giả, thiết nhập đại hỏa, hỏa bất năng thiêu, do thị Bồ Tát oai thần lực cố. Nhược vi đại thủy sở phiêu, xưng kỳ danh hiệu, tức đắc thiển xứ.”',
        vi: 'Nếu ai trì danh hiệu Bồ Tát Quán Thế Âm, dù bước vào lửa lớn, lửa không thể thiêu, đó là nhờ sức oai thần của Bồ Tát. Nếu bị nước lớn cuốn trôi, xưng danh hiệu thì liền đến chỗ cạn.”',
      },
      {
        type: 'verse',
        han: '“Nhược hữu bách thiên vạn ức chúng sinh, vị cầu kim, ngân, lưu ly, xa cừ, mã não, san hô, hổ phách, trân châu đẳng bảo, nhập ư đại hải,',
        vi: '“Nếu có trăm nghìn muôn ức chúng sinh vì tìm vàng, bạc, lưu ly, xa cừ, mã não, san hô, hổ phách, trân châu các thứ báu, đi vào biển lớn,',
      },
      {
        type: 'verse',
        han: 'giả sử hắc phong xuy kỳ thuyền phướng, phiêu đọa La Sát quỷ quốc, kỳ trung nhược hữu nãi chí nhất nhân, xưng Quán Thế Âm Bồ Tát danh giả, thị chư nhân đẳng, giai đắc giải thoát La Sát chi nạn. Dĩ thị nhân duyên, danh Quán Thế Âm.”',
        vi: 'giả sử gió đen thổi con thuyền của họ trôi dạt đến nước quỷ La Sát, trong đó dù chỉ một người xưng danh hiệu Bồ Tát Quán Thế Âm, thì tất cả đều được thoát khỏi nạn quỷ La Sát. Vì nhân duyên đó, nên tên là Quán Thế Âm.”',
      },
      {
        type: 'verse',
        han: '“Nhược phục hữu nhân, lâm đương bị hại, xưng Quán Thế Âm Bồ Tát danh giả, bỉ sở chấp đao trượng, tầm đoạn đoạn hoại, nhi đắc giải thoát.”',
        vi: '“Nếu lại có người sắp bị hại, xưng danh hiệu Bồ Tát Quán Thế Âm, thì đao trượng trong tay kẻ hại liền gãy từng khúc, họ được giải thoát.”',
      },
      {
        type: 'verse',
        han: '“Nhược tam thiên đại thiên quốc độ mãn trung Dạ xoa, La Sát, dục lai não nhân, văn kỳ xưng Quán Thế Âm Bồ Tát danh giả, thị chư ác quỷ, thượng bất năng dĩ ác nhãn thị chi, huống phục gia hại?',
        vi: '“Nếu cả tam thiên đại thiên thế giới đầy dạ xoa, la sát muốn đến não hại người, nghe người ấy xưng danh hiệu Bồ Tát Quán Thế Âm, thì lũ ác quỷ ấy còn không dám nhìn bằng con mắt dữ, huống nữa là gây hại?',
      },
      {
        type: 'verse',
        han: 'Thiết phục hữu nhân, nhược hữu tội, nhược vô tội, nữu giới già tỏa, kiểm hệ kỳ thân, xưng Quán Thế Âm Bồ Tát danh giả, giai tất đoạn hoại, tức đắc giải thoát.”',
        vi: 'Lại nếu có người, hoặc có tội hoặc không tội, bị gông cùm xiềng xích trói buộc nơi thân, xưng danh hiệu Bồ Tát Quán Thế Âm, tất cả đều đứt vỡ, liền được giải thoát.”',
      },
      {
        type: 'verse',
        han: '“Nhược tam thiên đại thiên quốc độ, mãn trung oán tặc, hữu nhất thương chủ, tương chư thương nhân, tê trì trọng bảo, kinh quá hiểm lộ,',
        vi: '“Nếu trong tam thiên đại thiên thế giới đầy oán tặc, có một thương chủ dẫn đoàn thương nhân chở nặng của báu, đi qua đường hiểm trở,',
      },
      {
        type: 'verse',
        han: 'kỳ trung nhất nhân, tác thị xướng ngôn: “Chư thiện nam tử, vật đắc khủng bố! Nhữ đẳng ưng đương nhất tâm xưng Quán Thế Âm Bồ Tát danh hiệu.',
        vi: 'trong đó có một người lớn tiếng khuyên rằng: “Các thiện nam tử, chớ sợ hãi! Các ông nên nhất tâm xưng danh hiệu Bồ Tát Quán Thế Âm.',
      },
      {
        type: 'verse',
        han: 'Thị Bồ Tát năng dĩ vô úy thí ư chúng sinh. Nhữ đẳng nhược xưng danh giả, ư thử oán tặc, đương đắc giải thoát.”',
        vi: 'Vị Bồ Tát này có thể ban sự vô úy cho chúng sinh. Các ông nếu xưng danh hiệu, đối với bọn oán tặc này sẽ được giải thoát.”',
      },
      {
        type: 'verse',
        han: 'Chúng thương nhân văn, câu phát thanh ngôn: “Nam mô Quán Thế Âm Bồ Tát.” Xưng kỳ danh cố, tức đắc giải thoát.',
        vi: 'Đoàn thương nhân nghe nói, cùng phát tiếng xưng: “Nam mô Quán Thế Âm Bồ Tát.” Vì xưng danh hiệu đó, họ liền được giải thoát.',
      },
      {
        type: 'verse',
        han: '“Vô Tận Ý! Quán Thế Âm Bồ Tát Ma ha tát oai thần chi lực, nguy nguy như thị.”',
        vi: '“Này Vô Tận Ý! Sức oai thần của Bồ Tát Ma ha tát Quán Thế Âm cao lớn như vậy.”',
      },
      {
        type: 'verse',
        han: '“Nhược hữu chúng sinh, đa ư dâm dục, thường niệm cung kính Quán Thế Âm Bồ Tát, tiện đắc ly dục. Nhược đa sân nhuế, thường niệm cung kính Quán Thế Âm Bồ Tát, tiện đắc ly sân. Nhược đa ngu si, thường niệm cung kính Quán Thế Âm Bồ Tát, tiện đắc ly si.',
        vi: '“Nếu có chúng sinh nhiều dâm dục, thường nhớ niệm và cung kính Bồ Tát Quán Thế Âm, liền lìa được dục. Nếu nhiều sân hận, thường nhớ niệm cung kính, liền lìa được sân. Nếu nhiều ngu si, thường nhớ niệm cung kính, liền lìa được si.',
      },
      {
        type: 'verse',
        han: 'Vô Tận Ý! Quán Thế Âm Bồ Tát hữu như thị đẳng, đại oai thần lực, đa sở nhiêu ích. Thị cố chúng sinh, thường ưng tâm niệm.”',
        vi: 'Này Vô Tận Ý! Bồ Tát Quán Thế Âm có đại oai thần lực như vậy, làm lợi ích rất nhiều. Vì thế chúng sinh nên thường nhớ niệm.”',
      },
      {
        type: 'verse',
        han: '“Nhược hữu nữ nhân, thiết dục cầu nam, lễ bái cúng dường Quán Thế Âm Bồ Tát, tiện sinh phước đức trí tuệ chi nam;',
        vi: '“Nếu có người nữ muốn cầu con trai, lễ bái cúng dường Bồ Tát Quán Thế Âm, liền sinh được con trai có phước đức trí tuệ;',
      },
      {
        type: 'verse',
        han: 'thiết dục cầu nữ, tiện sinh đoan chánh hữu tướng chi nữ, túc thực đức bổn, chúng nhân ái kính.',
        vi: 'nếu muốn cầu con gái, liền sinh được con gái dung nhan đoan chánh, đầy đủ đức gốc, được mọi người yêu mến kính trọng.',
      },
      {
        type: 'verse',
        han: 'Vô Tận Ý! Quán Thế Âm Bồ Tát hữu như thị lực.',
        vi: 'Này Vô Tận Ý! Bồ Tát Quán Thế Âm có sức lực như vậy.',
      },
      {
        type: 'verse',
        han: 'Nhược hữu chúng sinh, cung kính lễ bái Quán Thế Âm Bồ Tát, phước bất đường quyên. Thị cố chúng sinh, giai ưng thọ trì Quán Thế Âm Bồ Tát danh hiệu.”',
        vi: 'Nếu có chúng sinh cung kính lễ bái Bồ Tát Quán Thế Âm, phước đức ấy không mất đi. Vì thế chúng sinh đều nên thọ trì danh hiệu Bồ Tát Quán Thế Âm.”',
      },
      {
        type: 'verse',
        han: '“Vô Tận Ý! Nhược hữu nhân thọ trì lục thập nhị ức hằng hà sa Bồ Tát danh tự, phục tận hình cúng dường ẩm thực, y phục, ngọa cụ, y dược;',
        vi: '“Này Vô Tận Ý! Nếu có người thọ trì danh hiệu sáu mươi hai ức hằng hà sa Bồ Tát, lại trọn đời cúng dường thức ăn, y phục, đồ nằm, thuốc men;',
      },
      {
        type: 'verse',
        han: 'ư nhữ ý vân hà? Thị thiện nam tử, thiện nữ nhân, công đức đa phủ?',
        vi: 'ý ông nghĩ sao? Công đức của thiện nam tử, thiện nữ nhân ấy có nhiều chăng?',
      },
      {
        type: 'verse',
        han: 'Vô Tận Ý ngôn: “Thậm đa, Thế Tôn!”',
        vi: 'Vô Tận Ý thưa: “Rất nhiều, thưa Thế Tôn!”',
      },
      {
        type: 'verse',
        han: 'Phật ngôn: “Nhược phục hữu nhân thọ trì Quán Thế Âm Bồ Tát danh hiệu, nãi chí nhất thời lễ bái cúng dường,',
        vi: 'Phật dạy: “Nếu lại có người thọ trì danh hiệu Bồ Tát Quán Thế Âm, cho đến chỉ một thời lễ bái cúng dường,',
      },
      {
        type: 'verse',
        han: 'thị nhị nhân phước, chánh đẳng vô dị, ư bách thiên vạn ức kiếp, bất khả cùng tận.',
        vi: 'thì phước đức của hai người ấy bằng nhau không khác, đến trăm nghìn muôn ức kiếp cũng không thể nói hết.',
      },
      {
        type: 'verse',
        han: 'Vô Tận Ý! Thọ trì Quán Thế Âm Bồ Tát danh hiệu, đắc như thị vô lượng vô biên phước đức chi lợi.”',
        vi: 'Này Vô Tận Ý! Thọ trì danh hiệu Bồ Tát Quán Thế Âm, được lợi ích phước đức vô lượng vô biên như vậy.”',
      },
      {
        type: 'verse',
        han: 'Vô Tận Ý Bồ Tát bạch Phật ngôn: “Thế Tôn! Quán Thế Âm Bồ Tát vân hà du thử Ta bà thế giới? Vân hà nhi vị chúng sinh thuyết pháp? Phương tiện chi lực, kỳ sự vân hà?”',
        vi: 'Bồ Tát Vô Tận Ý bạch Phật: “Thế Tôn! Bồ Tát Quán Thế Âm dạo trong cõi Ta bà này như thế nào? Vì chúng sinh thuyết pháp ra sao? Sức phương tiện của Ngài, việc ấy ra sao?”',
      },
      {
        type: 'verse',
        han: 'Phật cáo Vô Tận Ý Bồ Tát: “Thiện nam tử! Nhược hữu quốc độ chúng sinh, ưng dĩ Phật thân đắc độ giả, Quán Thế Âm Bồ Tát tức hiện Phật thân nhi vị thuyết pháp.',
        vi: 'Phật bảo Bồ Tát Vô Tận Ý: “Thiện nam tử! Nếu trong các cõi nước có chúng sinh nên dùng thân Phật mà được độ, Bồ Tát Quán Thế Âm liền hiện thân Phật để vì họ thuyết pháp.',
      },
      {
        type: 'verse',
        han: 'Ưng dĩ Bích Chi Phật thân đắc độ giả, tức hiện Bích Chi Phật thân nhi vị thuyết pháp. Ưng dĩ Thanh văn thân đắc độ giả, tức hiện Thanh văn thân nhi vị thuyết pháp.',
        vi: 'Nên dùng thân Bích Chi Phật mà được độ, liền hiện thân Bích Chi Phật để thuyết pháp. Nên dùng thân Thanh văn mà được độ, liền hiện thân Thanh văn để thuyết pháp.',
      },
      {
        type: 'verse',
        han: 'Ưng dĩ Phạm vương thân đắc độ giả, tức hiện Phạm vương thân nhi vị thuyết pháp. Ưng dĩ Đế thích thân đắc độ giả, tức hiện Đế thích thân nhi vị thuyết pháp.',
        vi: 'Nên dùng thân Phạm vương mà được độ, liền hiện thân Phạm vương để thuyết pháp. Nên dùng thân Đế thích mà được độ, liền hiện thân Đế thích để thuyết pháp.',
      },
      {
        type: 'verse',
        han: 'Ưng dĩ Tự tại thiên thân đắc độ giả, tức hiện Tự tại thiên thân nhi vị thuyết pháp. Ưng dĩ đại Tự tại thiên thân đắc độ giả, tức hiện đại Tự tại thiên thân nhi vị thuyết pháp.',
        vi: 'Nên dùng thân Tự tại thiên mà được độ, liền hiện thân Tự tại thiên để thuyết pháp. Nên dùng thân đại Tự tại thiên mà được độ, liền hiện thân đại Tự tại thiên để thuyết pháp.',
      },
      {
        type: 'verse',
        han: 'Ưng dĩ Thiên đại tướng quân thân đắc độ giả, tức hiện Thiên đại tướng quân thân nhi vị thuyết pháp. Ưng dĩ Tỳ sa môn thân đắc độ giả, tức hiện Tỳ sa môn thân nhi vị thuyết pháp.',
        vi: 'Nên dùng thân Thiên đại tướng quân mà được độ, liền hiện thân Thiên đại tướng quân để thuyết pháp. Nên dùng thân Tỳ sa môn mà được độ, liền hiện thân Tỳ sa môn để thuyết pháp.',
      },
      {
        type: 'verse',
        han: 'Ưng dĩ Tiểu vương thân đắc độ giả, tức hiện Tiểu vương thân nhi vị thuyết pháp. Ưng dĩ Trưởng giả thân đắc độ giả, tức hiện Trưởng giả thân nhi vị thuyết pháp.',
        vi: 'Nên dùng thân Tiểu vương mà được độ, liền hiện thân Tiểu vương để thuyết pháp. Nên dùng thân Trưởng giả mà được độ, liền hiện thân Trưởng giả để thuyết pháp.',
      },
      {
        type: 'verse',
        han: 'Ưng dĩ Cư sĩ thân đắc độ giả, tức hiện Cư sĩ thân nhi vị thuyết pháp. Ưng dĩ Tể quan thân đắc độ giả, tức hiện Tể quan thân nhi vị thuyết pháp.',
        vi: 'Nên dùng thân Cư sĩ mà được độ, liền hiện thân Cư sĩ để thuyết pháp. Nên dùng thân Tể quan mà được độ, liền hiện thân Tể quan để thuyết pháp.',
      },
      {
        type: 'verse',
        han: 'Ưng dĩ Bà la môn thân đắc độ giả, tức hiện Bà la môn thân nhi vị thuyết pháp.',
        vi: 'Nên dùng thân Bà la môn mà được độ, liền hiện thân Bà la môn để thuyết pháp.',
      },
      {
        type: 'verse',
        han: 'Ưng dĩ Tỳ kheo, Tỳ kheo ni, ưu bà tắc, ưu bà di thân đắc độ giả, tức hiện Tỳ kheo, Tỳ kheo ni, ưu bà tắc, ưu bà di thân nhi vị thuyết pháp.',
        vi: 'Nên dùng thân Tỳ kheo, Tỳ kheo ni, ưu bà tắc, ưu bà di mà được độ, liền hiện thân Tỳ kheo, Tỳ kheo ni, ưu bà tắc, ưu bà di để thuyết pháp.',
      },
      {
        type: 'verse',
        han: 'Ưng dĩ Trưởng giả, cư sĩ, tể quan, bà la môn phụ nữ thân đắc độ giả, tức hiện phụ nữ thân nhi vị thuyết pháp.',
        vi: 'Nên dùng thân phụ nữ của trưởng giả, cư sĩ, tể quan, bà la môn mà được độ, liền hiện thân phụ nữ để thuyết pháp.',
      },
      {
        type: 'verse',
        han: 'Ưng dĩ đồng nam, đồng nữ thân đắc độ giả, tức hiện đồng nam, đồng nữ thân nhi vị thuyết pháp.',
        vi: 'Nên dùng thân bé trai, bé gái mà được độ, liền hiện thân bé trai, bé gái để thuyết pháp.',
      },
      {
        type: 'verse',
        han: 'Ưng dĩ thiên, long, dạ xoa, càn thát bà, a tu la, ca lâu la, khẩn na la, ma hầu ra già, nhân, phi nhân đẳng thân đắc độ giả, tức giai hiện chi nhi vị thuyết pháp.',
        vi: 'Nên dùng thân trời, rồng, dạ xoa, càn thát bà, a tu la, ca lâu la, khẩn na la, ma hầu ra già, nhân, phi nhân v.v... mà được độ, liền hiện các thân ấy để thuyết pháp.',
      },
      {
        type: 'verse',
        han: 'Ưng dĩ Chấp kim cang thần đắc độ giả, tức hiện Chấp kim cang thần nhi vị thuyết pháp.”',
        vi: 'Nên dùng thân thần Chấp kim cang mà được độ, liền hiện thân Chấp kim cang thần để thuyết pháp.”',
      },
      {
        type: 'verse',
        han: '“Vô Tận Ý! Thị Quán Thế Âm Bồ Tát thành tựu như thị công đức, dĩ chủng chủng hình, du chư quốc độ, độ thoát chúng sinh.',
        vi: '“Này Vô Tận Ý! Bồ Tát Quán Thế Âm thành tựu công đức như vậy, dùng đủ mọi hình thân, dạo khắp các cõi nước để độ thoát chúng sinh.',
      },
      {
        type: 'verse',
        han: 'Thị cố nhữ đẳng, ưng đương nhất tâm cúng dường Quán Thế Âm Bồ Tát.',
        vi: 'Vì thế các ông nên nhất tâm cúng dường Bồ Tát Quán Thế Âm.',
      },
      {
        type: 'verse',
        han: 'Thị Quán Thế Âm Bồ Tát Ma ha tát, ư bố úy cấp nạn chi trung, năng thí vô úy. Thị cố thử Ta bà thế giới, giai hiệu chi vi Thí vô úy giả.”',
        vi: 'Bồ Tát Ma ha tát Quán Thế Âm này, trong nỗi sợ hãi nguy cấp của chúng sinh, có thể ban sự vô úy. Vì thế trong cõi Ta bà này, mọi người đều tôn xưng Ngài là Đấng ban vô úy.”',
      },
      {
        type: 'verse',
        han: 'Vô Tận Ý Bồ Tát bạch Phật ngôn: “Thế Tôn! Ngã kim đương cúng dường Quán Thế Âm Bồ Tát.” Tức giải cảnh chúng bảo châu anh lạc, giá trị bách thiên lượng kim, nhi dĩ dữ chi,',
        vi: 'Bồ Tát Vô Tận Ý bạch Phật: “Thưa Thế Tôn! Con nay muốn cúng dường Bồ Tát Quán Thế Âm.” Liền tháo chuỗi anh lạc báu ở cổ, giá trị trăm nghìn lượng vàng, đem dâng Ngài,',
      },
      {
        type: 'verse',
        han: 'tác thị ngôn: “Nhân giả! Thọ thử pháp thí, trân bảo anh lạc.” Thời, Quán Thế Âm Bồ Tát bất khẳng thọ chi.',
        vi: 'mà nói rằng: “Nhân giả! Xin nhận chuỗi anh lạc báu này, vật bố thí của pháp.” Bấy giờ Bồ Tát Quán Thế Âm không chịu nhận.',
      },
      {
        type: 'verse',
        han: 'Vô Tận Ý phục bạch Quán Thế Âm Bồ Tát: “Nhân giả! Mẫn ngã đẳng cố, thọ thử anh lạc.”',
        vi: 'Vô Tận Ý lại thưa với Bồ Tát Quán Thế Âm: “Nhân giả! Vì thương chúng con, xin nhận chuỗi anh lạc này.”',
      },
      {
        type: 'verse',
        han: 'Nhĩ thời, Phật cáo Quán Thế Âm Bồ Tát: “Đương mẫn thử Vô Tận Ý Bồ Tát, cập tứ chúng, thiên, long, dạ xoa, càn thát bà, a tu la, ca lâu la, khẩn na la, ma hầu ra già, nhân, phi nhân đẳng cố, thọ thị anh lạc.”',
        vi: 'Bấy giờ Phật bảo Bồ Tát Quán Thế Âm: “Ngươi nên thương Bồ Tát Vô Tận Ý này, cùng tứ chúng, trời, rồng, dạ xoa, càn thát bà, a tu la, ca lâu la, khẩn na la, ma hầu ra già, nhân, phi nhân v.v... mà nhận chuỗi anh lạc này.”',
      },
      {
        type: 'verse',
        han: 'Tức thời Quán Thế Âm Bồ Tát, mẫn chư tứ chúng, cập ư thiên, long, nhân, phi nhân đẳng, thọ kỳ anh lạc, phân tác nhị phần:',
        vi: 'Tức thì Bồ Tát Quán Thế Âm thương tứ chúng cùng trời, rồng, nhân, phi nhân v.v..., nhận chuỗi anh lạc, chia làm hai phần:',
      },
      {
        type: 'verse',
        han: 'nhất phần phụng Thích Ca Mâu Ni Phật, nhất phần phụng Đa Bảo Phật tháp.',
        vi: 'một phần dâng Đức Thích Ca Mâu Ni Phật, một phần dâng tháp Đức Đa Bảo Phật.',
      },
      {
        type: 'verse',
        han: '“Vô Tận Ý! Quán Thế Âm Bồ Tát hữu như thị tự tại thần lực, du ư Ta bà thế giới.”',
        vi: '“Này Vô Tận Ý! Bồ Tát Quán Thế Âm có sức thần thông tự tại như vậy, dạo trong cõi Ta bà thế giới.”',
      },
      { type: 'heading', text: 'Kệ tán đức Quán Âm' },
      { type: 'text', text: 'Nhĩ thời, Vô Tận Ý Bồ Tát dĩ kệ vấn viết:' },
      {
        type: 'verse',
        han: 'Thế Tôn diệu tướng cụ, ngã kim trùng vấn bỉ: Phật tử hà nhân duyên, danh vi Quán Thế Âm?',
        vi: 'Đức Thế Tôn đủ tướng diệu đẹp, con nay hỏi lại: Vị Phật tử ấy vì nhân duyên gì mà tên là Quán Thế Âm?',
      },
      {
        type: 'verse',
        han: 'Cụ túc diệu tướng tôn, kệ đáp Vô Tận Ý: Nhữ thính Quán Âm hạnh, thiện ứng chư phương sở, hoằng thệ thâm như hải, lịch kiếp bất tư nghị.',
        vi: 'Đấng đủ tướng diệu đẹp ấy liền dùng kệ đáp Vô Tận Ý: Hãy nghe hạnh của Quán Âm, khéo ứng hiện khắp mọi nơi, lời thề sâu như biển, trải kiếp không thể nghĩ bàn.',
      },
      {
        type: 'verse',
        han: 'Thị đa thiên ức Phật, phát đại thanh tịnh nguyện.',
        vi: 'Ngài đã từng cận kính nhiều nghìn ức Phật và phát đại nguyện thanh tịnh.',
      },
      {
        type: 'verse',
        han: 'Ngã vị nhữ lược thuyết: Văn danh cập kiến thân, tâm niệm bất không quá, năng diệt chư hữu khổ.',
        vi: 'Ta vì ông nói lược: Nghe danh hiệu hay thấy thân, tâm nhớ niệm không luống công, có thể diệt mọi khổ của hữu tình.',
      },
      {
        type: 'verse',
        han: 'Giả sử hưng hại ý, thôi lạc đại hỏa khanh, niệm bỉ Quán Âm lực, hỏa khanh biến thành trì.',
        vi: 'Giả sử kẻ ác nổi ý hại, đẩy người rơi xuống hố lửa lớn, nhờ sức niệm Quán Âm, hố lửa biến thành ao.',
      },
      {
        type: 'verse',
        han: 'Hoặc phiêu lưu cự hải, long, ngư, chư quỷ nạn, niệm bỉ Quán Âm lực, ba lãng bất năng một.',
        vi: 'Hoặc trôi dạt giữa biển lớn, gặp nạn rồng, cá, quỷ, nhờ sức niệm Quán Âm, sóng to không thể nhấn chìm.',
      },
      {
        type: 'verse',
        han: 'Hoặc tại Tu Di phong, vi nhân sở thôi đọa, niệm bỉ Quán Âm lực, như nhật hư không trụ.',
        vi: 'Hoặc trên đỉnh núi Tu Di, bị người đẩy rơi xuống, nhờ sức niệm Quán Âm, như mặt nhật treo giữa hư không.',
      },
      {
        type: 'verse',
        han: 'Hoặc bị ác nhân trục, đọa lạc Kim cang sơn, niệm bỉ Quán âm lực, bất năng tổn nhất mao.',
        vi: 'Hoặc bị kẻ ác đuổi, rơi xuống núi Kim cang, nhờ sức niệm Quán Âm, không thể tổn hại một sợi lông.',
      },
      {
        type: 'verse',
        han: 'Hoặc trị oán tặc nhiễu, các chấp đao gia hại, niệm bỉ Quán âm lực, hàm tức khởi từ tâm.',
        vi: 'Hoặc bị oán tặc quấy phá, cùng cầm đao đến giết hại, nhờ sức niệm Quán Âm, bọn chúng liền dấy tâm từ.',
      },
      {
        type: 'verse',
        han: 'Hoặc tao vương nạn khổ, lâm hình dục thọ chung, niệm bỉ Quán âm lực, đao tầm đoạn đoạn hoại.',
        vi: 'Hoặc gặp nạn vua, chịu khổ, sắp bị hành hình chết, nhờ sức niệm Quán Âm, đao liền gãy từng đoạn.',
      },
      { type: 'verse', han: 'Hoặc tù cấm già tỏa, thủ túc bị nữu giới, niệm bỉ Quán âm lực, thích nhiên đắc giải thoát.', vi: 'Hoặc bị tù, gông xiềng, tay chân bị cùm kẹp, nhờ sức niệm Quán Âm, tự nhiên được giải thoát.' },
      { type: 'verse', han: 'Chú trớ chư độc dược, sở dục hại thân giả, niệm bỉ Quán âm lực, hoàn trước ư bổn nhân.', vi: 'Hay chú nguyền các thứ thuốc độc, muốn hại đến thân người, nhờ sức niệm Quán Âm, nghiệp ấy trở về chính kẻ hại.' },
      { type: 'verse', han: 'Hoặc ngộ ác La Sát, độc long chư quỷ đẳng, niệm bỉ Quán âm lực, thời tất bất cảm hại.', vi: 'Hoặc gặp La Sát dữ, rồng độc và các loài quỷ, nhờ sức niệm Quán Âm, khi ấy chúng không dám hại.' },
      { type: 'verse', han: 'Nhược ác thú vi nhiễu, lợi nha trảo khả bố, niệm bỉ Quán âm lực, tật tẩu vô biên phương.', vi: 'Nếu bị thú dữ quanh quẩn, nanh vuốt nhọn đáng sợ, nhờ sức niệm Quán Âm, chúng vội bỏ chạy phương xa.' },
      { type: 'verse', han: 'Ngoan xà cập phúc yết, khí độc yên hỏa nhiên, niệm bỉ Quán âm lực, tầm thanh tự hồi khứ.', vi: 'Rắn độc cùng bò cạp, hơi độc bốc như khói lửa, nhờ sức niệm Quán Âm, nghe tiếng tự quay về.' },
      { type: 'verse', han: 'Vân, lôi, cổ, xiết, điện, giáng bạc chú đại vũ, niệm bỉ Quán âm lực, ứng thời đắc tiêu tán.', vi: 'Mây sấm, trống, chớp, sét, mưa đá tuôn như mưa lớn, nhờ sức niệm Quán Âm, tức thời tan hết.' },
      { type: 'verse', han: 'Chúng sinh bị khốn ách, vô lượng khổ bức thân, Quán Âm diệu trí lực, năng cứu thế gian khổ.', vi: 'Chúng sinh bị khốn ách, vô lượng khổ bức thân, sức trí diệu của Quán Âm có thể cứu khổ thế gian.' },
      { type: 'verse', han: 'Cụ túc thần thông lực, quảng tu trí phương tiện, thập phương chư quốc độ, vô sát bất hiện thân.', vi: 'Đầy đủ sức thần thông, rộng tu trí phương tiện, trong các cõi mười phương, không nơi nào không hiện thân.' },
      { type: 'verse', han: 'Chủng chủng chư ác thú, địa ngục, quỷ, súc sinh, sinh, lão, bệnh, tử khổ, dĩ tiệm tất linh diệt.', vi: 'Các đường ác như địa ngục, quỷ, súc sinh, nỗi khổ sinh, già, bệnh, chết, dần dần Ngài đều làm cho diệt hết.' },
      { type: 'verse', han: 'Chân quán, thanh tịnh quán, quảng đại trí tuệ quán, bi quán, cập từ quán, thường nguyện thường chiêm ngưỡng.', vi: 'Quán chân thật, quán thanh tịnh, quán trí tuệ rộng lớn, quán bi và quán từ, con thường nguyện luôn chiêm ngưỡng.' },
      { type: 'verse', han: 'Vô cấu, thanh tịnh quang, huệ nhật phá chư ám, năng phục tai phong hỏa, phổ minh chiếu thế gian.', vi: 'Ánh sáng không nhơ, thanh tịnh, như mặt nhật trí tuệ phá mọi tối tăm, chế phục nạn gió lửa, soi sáng khắp thế gian.' },
      { type: 'verse', han: 'Bi thể giới lôi chấn, từ ý diệu đại vân, chú cam lồ pháp vũ, diệt trừ phiền não diệm.', vi: 'Thể bi với giới như sấm chấn động, ý từ như đám mây diệu, mưa pháp cam lồ, dập tắt lửa phiền não.' },
      { type: 'verse', han: 'Tranh tụng kinh quan xứ, bố úy quân trận trung, niệm bỉ Quán âm lực, chúng oán tất thoái tán.', vi: 'Nơi cãi kiện qua quan, giữa quân trận sợ hãi, nhờ sức niệm Quán Âm, mọi oán tặc đều lui tan.' },
      { type: 'verse', han: 'Diệu âm, Quán thế âm, Phạm âm, hải triều âm, thắng bỉ thế gian âm, thị cố tu thường niệm.', vi: 'Tiếng diệu, tiếng Quán thế âm, tiếng Phạm, tiếng hải triều, hơn mọi tiếng thế gian, vì thế nên thường niệm.' },
      { type: 'verse', han: 'Niệm niệm vật sinh nghi, Quán thế âm tịnh thánh, ư khổ não tử ách, năng vi tác y hỗ.', vi: 'Từng niệm chớ sinh nghi, đấng tịnh thánh Quán thế âm, trong khổ não tử ách, có thể làm chỗ nương tựa.' },
      { type: 'verse', han: 'Cụ nhất thiết công đức, từ nhãn thị chúng sinh, phước tụ hải vô lượng, thị cố ưng đảnh lễ.', vi: 'Đầy đủ mọi công đức, mắt từ nhìn chúng sinh, biển phước tụ vô lượng, vì thế nên đảnh lễ.' },
      { type: 'heading', text: 'Phần kết: Công đức của người nghe kinh' },
      { type: 'verse', han: 'Nhĩ thời, Trì Địa Bồ Tát tức tùng tọa khởi, tiền bạch Phật ngôn: “Thế Tôn! Nhược hữu chúng sinh, văn thị Quán Thế Âm Bồ Tát phẩm, tự tại chi nghiệp, phổ môn thị hiện, thần thông lực giả, đương tri thị nhân, công đức bất thiểu.”', vi: 'Bấy giờ Bồ Tát Trì Địa liền từ chỗ ngồi đứng dậy, đến bạch Phật: “Thưa Thế Tôn! Nếu có chúng sinh nghe được phẩm này về nghiệp tự tại, sự thị hiện phổ môn và sức thần thông của Bồ Tát Quán Thế Âm, nên biết công đức của người ấy không ít.”' },
      { type: 'verse', han: 'Phật thuyết thị Phổ môn phẩm thời, chúng trung bát vạn tứ thiên chúng sinh, giai phát vô đẳng đẳng A nậu đa la tam miệu tam Bồ đề tâm.', vi: 'Khi Phật nói phẩm Phổ Môn này, trong hội có tám vạn bốn nghìn chúng sinh đều phát tâm Vô thượng chánh đẳng chánh giác không gì sánh bằng.' },
      { type: 'heading', text: 'Phổ Môn chân ngôn' },
      { type: 'mantra', text: 'Án, đa rị đa rị, đốt đa rị, đốt đốt đa rị, ta bà ha.', no: 1 },
      { type: 'text', text: '(3 lần) Nam mô Pháp Hoa Hội Thượng Phật Bồ Tát.' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // 6. CHÚ VÃNG SINH
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 'chu-vang-sinh',
    title: 'Chú Vãng Sinh',
    subtitle: 'Bạt nhất thiết nghiệp chướng căn bản đắc sinh Tịnh độ đà la ni',
    categories: ['thanchu'],
    description:
      'Thần chú Tịnh độ của Phật A Di Đà, tiêu nghiệp chướng, cầu vãng sinh. Thường trì 21 hoặc 108 biến sau thời niệm Phật, trước hồi hướng.',
    blocks: [
      { type: 'text', text: 'Nam mô A Di Đà Phật. (3 lần)' },
      { type: 'heading', text: 'Vãng sinh Tịnh độ thần chú' },
      { type: 'mantra', text: 'Nam mô a di đa bà dạ, đa tha già đa dạ, đa địa dạ tha.', no: 1 },
      { type: 'mantra', text: 'A di rị đô bà tỳ,', no: 2 },
      { type: 'mantra', text: 'A di rị đa tất đam bà tỳ,', no: 3 },
      { type: 'mantra', text: 'A di rị đa tỳ ca lan đề,', no: 4 },
      { type: 'mantra', text: 'A di rị đa tỳ ca lan đa,', no: 5 },
      { type: 'mantra', text: 'Già di nị, già già na,', no: 6 },
      { type: 'mantra', text: 'Chỉ đa ca lị ta-bà-ha.', no: 7 },
      { type: 'text', text: '(Thường trì 3, 7, 21 hoặc 108 biến.)' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // 7. CHÚ TIÊU TAI GIẢI NÃO
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 'chu-tieu-tai',
    title: 'Chú Tiêu Tai Giải Não',
    subtitle: 'Câu thần chú tiêu tai giải não',
    categories: ['thanchu'],
    description:
      'Câu thần chú ngắn cầu tiêu trừ tai chướng, giải trừ phiền não. Thường trì tại gia sau thời công phu khuya, chiều hoặc khi gặp chuyện bất an.',
    blocks: [
      { type: 'heading', text: 'Chú Tiêu Tai Giải Não' },
      { type: 'mantra', text: 'Án, xích lê xích lê, chi na chi na, bát đà la ni, bát bộ đà la ni, ta-bà-ha.', no: 1 },
      { type: 'text', text: '(Thường trì 7, 21 hoặc 108 biến.)' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // 8. CHÚ BÁT NHÃ
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 'chu-bat-nha',
    title: 'Chú Bát Nhã',
    subtitle: 'Bát-nhã-ba-la-mật-đa tâm chú',
    categories: ['thanchu'],
    description:
      'Câu chú kết thúc Kinh Bát Nhã Tâm Kinh, được xem là tâm tủy của Bát-nhã-ba-la-mật-đa: đi qua, đi qua, đi đến bờ kia, chứng quả Bồ đề.',
    blocks: [
      { type: 'text', text: 'Nam mô Bổn Sư Thích Ca Mâu Ni Phật. (3 lần)' },
      { type: 'heading', text: 'Bát-nhã-ba-la-mật-đa tâm chú' },
      { type: 'mantra', text: 'Yết đế yết đế, ba-la-yết-đế, ba-la-tăng-yết-đế, bồ-đề ta-bà-ha.', no: 1 },
      { type: 'text', text: '(Thường trì 3, 7, 21 hoặc 108 biến.)' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // 9. CHÚ DƯỢC SƯ
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 'chu-duoc-su',
    title: 'Chú Dược Sư',
    subtitle: 'Dược sư quán đảnh chân ngôn — Tiêu tai diên thọ Dược sư chú',
    categories: ['thanchu'],
    description:
      'Thần chú của Phật Dược Sư Lưu Ly Quang Vương, cầu tiêu tai diên thọ, trừ bệnh khổ thân tâm. Thường trì ngày rằm, mùng một và các kỳ cầu an.',
    blocks: [
      { type: 'text', text: 'Nam mô Tiêu Tai Diên Thọ Dược Sư Lưu Ly Quang Vương Phật. (3 lần)' },
      { type: 'heading', text: 'Dược sư quán đảnh chân ngôn' },
      { type: 'mantra', text: 'Nam mô bạt già phạt đế, bệ sát xã, lũ lô thích lưu ly, bát lạt bà, hắc ra xà dã, đát tha yết đa dã, a ra hắc đế, tam miệu tam bột đà dã.', no: 1 },
      { type: 'mantra', text: 'Đát điệt tha.', no: 2 },
      { type: 'mantra', text: 'Án, bệ sát thệ, bệ sát thệ, bệ sát xã, tam một yết đế tóa ha.', no: 3 },
      { type: 'text', text: '(Thường trì 7, 21, 49 hoặc 108 biến.)' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // 10. CHÚ CHUẨN ĐỀ
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 'chu-chuan-de',
    title: 'Chú Chuẩn Đề',
    subtitle: 'Phật Mẫu Chuẩn Đề thần chú — Thất câu chi Phật mẫu',
    categories: ['thanchu'],
    description:
      'Thần chú của Phật Mẫu Chuẩn Đề, câu chú cầu mọi sở nguyện như ý, được trì trong khóa công phu khuya và các pháp hội tại chùa.',
    blocks: [
      { type: 'text', text: 'Nam mô Thất Câu Chi Đề Phật Mẫu Chuẩn Đề Bồ Tát. (3 lần)' },
      { type: 'heading', text: 'Kệ tán Chuẩn Đề' },
      {
        type: 'verse',
        han: 'Khể thủ quy y Tô tất đế, đầu diện đảnh lễ thất cu chi. Ngã kim xưng tán Đại Chuẩn Đề, duy nguyện từ bi thùy gia hộ.',
        vi: 'Cúi đầu quy y đấng Tô tất đế, đảnh lễ với thân Phật thất câu chi. Con nay xưng tán Đại Chuẩn Đề, nguyện lòng từ bi gia hộ cho con.',
      },
      { type: 'heading', text: 'Chuẩn Đề thần chú' },
      { type: 'mantra', text: 'Nam mô sắt đa nẫm, tam miêu tam bồ đà, cu chi nam, đát điệt tha.', no: 1 },
      { type: 'mantra', text: 'Án, chiệt lệ chủ chiệt lệ, chuẩn đề ta-bà-ha.', no: 2 },
      { type: 'text', text: '(Thường trì 7, 21, 49 hoặc 108 biến.)' },
    ],
  },
];

// v2.4.0: 10 bài gốc + 8 bài sưu tầm thêm (sutras-more.js)
export const SUTRAS = [...BASE_SUTRAS, ...SUTRAS_EXTRA, ...SUTRAS_EXTRA2];
export default SUTRAS;
