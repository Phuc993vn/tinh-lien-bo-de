# 🪷 Tịnh Liên Bồ Đề

Ứng dụng tu tập Phật giáo trên **Android** và **Web** – giao diện **N2** với **3 bộ mẫu** đổi ngay trong app, minh họa bằng ảnh bitmap, mỗi mẫu một bảng màu và bộ tab riêng.

Một mã nguồn React duy nhất chạy ở hai nơi:

- **Web**: triển khai tự động lên GitHub Pages mỗi khi đẩy code lên nhánh `main`.
- **Android**: đóng gói bằng [Capacitor](https://capacitorjs.com/) thành file APK cài trực tiếp (không cần Play Store).

## 🎨 Ba bộ mẫu giao diện (đổi trong **Cá nhân → Giao diện**)

| Mẫu | Tên | Đặc trưng | Bộ tab |
|---|---|---|---|
| **ivory** | Bạch Liên Hiện Đại | Kem ngà, vàng đồng, nav kính mờ (frosted) | Trang chủ · Tu tập · Dát vàng · Cá nhân |
| **jade** | Thanh Ngọc An Nhiên | Xanh ngọc, trắng tinh, gạch chỉ báo trên đầu nav | Trang chủ · Kinh sách · Dát vàng · Cá nhân |
| **apricot** | Nắng Mai Ấm Áp | Cam ấm, gạch chỉ báo vàng-cam | Trang chủ · Tu tập · Dát vàng · Cá nhân *(v2.2.0: bỏ tab Cộng đồng theo yêu cầu)* |

![Tổng quan 3 mẫu](docs/tong-quan.jpg)

![Các màn chính](docs/man-hinh.jpg)

> Chi tiết hệ thống thiết kế (dp chuẩn 390, cách đổi px mockup → dp, bảng ánh xạ Flutter → React, quy tắc minh họa) nằm trong [`src/n2/README.md`](src/n2/README.md).

---

## ✨ Tính năng

| Màn hình | Nội dung |
|---|---|
| **Trang chủ** (3 mẫu riêng) | Lời chào + điểm danh liên tiếp, vòng tiến độ công phu, Nhiệm vụ ngày (5 nhiệm vụ × 2 lá, đủ 5 → nhận thêm), **Cây Đa** rơi lá mỗi ngày, tiện ích tu tập |
| **Tu tập** (ivory/apricot) | Tràng hạt 108 chạm để niệm (gõ mõ, rung, nhún), thống kê hôm nay, đặt lại vòng |
| **Kinh sách** (jade) | **26 bài kinh** (v2.4.0: +8 bài sưu tầm; v2.9.0: +8 bài — Vu Lan, Chuyển Pháp Luân, Tứ Thập Nhị Chương trích, Đàn Kinh trích, Địa Tạng trích, Dược Sư 12 nguyện, Viên Giác trích, Pháp Hoa trích, nguồn trong `src/data/sutras-more2.js`), tìm không dấu, lọc thể loại (chip **Kinh điển** + **Nguyên thủy** mới), số chương + lượt đọc |
| **Dát vàng** (3 mẫu riêng) | **15 tôn tượng 3D** (mô hình GLB Meshy — xem [docs/meshy-tuong.md](docs/meshy-tuong.md)), tiêu 1 lá → lá rơi → chạm đế tượng → **toàn tượng SÁNG DẦN từng bước từ màu thô tối về màu gốc** (mỗi lá +1/108 độ sáng, kèm lớp vàng tràn từ đáy lên — shader), đủ **108 lá** → *Công Đức Viên Mãn*; **kéo ngang để xoay tượng**; nhận +5 lá khi tròn tràng hạt 108 trong ngày; hồi hướng & chia sẻ |
| **Chọn tượng dát vàng** | Lưới 15 tôn tượng (ảnh xem trước render từ chính mô hình 3D) nền hào quang, tiến độ từng tượng, bảng 2 nút: *Dát vàng tượng này* / *Xoay xem tượng 3D* → **màn xoay 3D thật** (kéo xoay mọi hướng, chụm thu phóng, tự quay chậm) |
| **Niệm Phật** | Tràng hạt 108, đổi danh hiệu, đặt mục tiêu, chuông/mõ, rung, **Hồi Hướng Công Đức** |
| **Thiền định** | Đài sen co giãn theo nhịp thở 4-4, mốc 5–60 phút, chọn **âm nền ngay trên màn — 11 lựa chọn** (v2.5.1: chuông/suối/mưa/tĩnh + 6 bài thật CC0 + im lặng, đổi được cả trong lúc đang thiền), đếm chuông mở/đóng phiên |
| **Nhạc thiền — màn nghe nhạc riêng** (v2.7.0) | Thẻ "Nhạc thiền" ở tab Tu tập → **màn chọn bài nghe trực tiếp** (khác hẳn màn Thiền định phiên đếm ngược): **20 bài Phật giáo KHÔNG LỜI** (bát thiền, chuông chùa — có cả chuông chùa Cao Đài thu tại Việt Nam, chuông gió, tông ngân, âm cảnh chùa Nhật/Ấn, sáo shakuhachi, đàn tranh, handpan — nguồn trong [docs/nhac-thien.md](docs/nhac-thien.md)) — chạm bài nào nghe bài đó, phát lặp liền mạch, rời màn vẫn nghe tiếp, vào lại thấy "Đang phát" + nút Dừng |
| **Nhạc thiền tĩnh tâm** (v2.5.0) | Thư viện **10 bài phiên thiền** trong tab Tu tập: 4 nền tổng hợp (Tĩnh Tâm Ban Mai, chuông, suối, mưa) + **6 bài thật CC0** (Bát thiền sâu lắng, Bát Tây Tạng, Tánh âm 432Hz, Sóng êm bờ vắng, Trường âm tĩnh lặng, Chim ca buổi sớm) phát lặp liền mạch theo phiên |
| **Đọc kinh** | Đọc bằng giọng nói (TTS tiếng Việt), cuộn theo nhịp, **gõ mõ phụ trợ**, cỡ chữ A−/A+, chương theo tiêu đề, "Hoàn thành bài tụng" |
| **Cây Đa — Quét Lá Đa (Tĩnh Tâm)** | **Màn cũ giữ nguyên theo yêu cầu**: sân chùa + chổi tre đi theo ngón tay, vuốt để quét 50–80 lá đa (lá bay theo hướng quét), nhặt *lá vàng tâm thành* tỉ lệ 25% (`GOLD_LEAF_RATE`), đồng hồ tĩnh tâm, nhạc thiền, mức độ, *Hoàn Thành Công Quả* → **Hồi Hướng Công Đức** (kệ hồi hướng) · hoàn thành một phiên: cộng số lá rơi hôm nay vào ví + nhiệm vụ quét lá + thẻ Trang chủ chuyển "Đã quét hết lá hôm nay" |
| **Lịch âm** | Dương–Âm 1900–2199, Sóc/Vọng, ngày trai, Can–Chi, sự kiện lễ vía 72 ngày, giờ công phu, ảnh & lời Phật dạy mỗi ngày; ngày tốt xấu: 12 Trực, Hoàng Đạo/Hắc Đạo, giờ hoàng đạo, việc nên làm/tránh theo Ngọc Hạp Thông Thư · Thọ Mai Gia Lễ (v2.8.0); **v2.9.1: ảnh trong ngày TOÀN BỘ là 20 ảnh cảnh chùa / rừng trúc / nơi thanh tịnh** (thay ảnh tượng — hồ sen, chùa rừng tre, trúc sương, bồ đề, tam quan, tháp chuông, thiền đường, hành lang, bàn thờ, đèn lồng, thác, cầu đá, vườn thiền… tạo bằng Gemini, xoá watermark tự động); **v2.12.0: nhạc video mở đầu = tiếng suối chảy thanh tịnh CC0 + plink giọt nước & chuông mềm khớp cảnh** |
| **Chuông mõ** | Thỉnh chuông (Web Audio) / gõ mõ bằng **tiếng mõ thật** (mẫu CC0, v2.5.0 — thay âm tổng hợp cũ ở mọi nơi: lần hạt, đọc kinh, chuông mõ), đếm số lần hôm nay |
| **Cá nhân** | Hồ sơ, thống kê tu tập, **chọn bộ mẫu giao diện**, âm thanh/rung/đọc kinh, thời khóa & ngày trai hôm nay, **ảnh đại diện tự tải lên** (nén WebP ~30KB, dùng chung 3 mẫu, xoá để về mặc định) |
| **Dâng hương** (v2.3.0) | Ô "Dâng hương" (Trang chủ Mẫu 1) → màn thắp hương: **v2.11.0: LƯ HƯƠNG ĐỒNG THẬT** (ảnh Gemini chạm hoa sen, 3 chân, 2 tai — tách nền, kèm hào quang ấm khi đã thắp) + 3 cây hương cắm miệng lư, khói bay (CSS), tiếng chuông nhẹ, **lưu chuỗi ngày dâng hương liên tiếp** + pháp ngữ hôm nay |
| **Nhắc tu tập** (v2.3.0) | Cá nhân → Cài đặt: bật/tắt + chọn **giờ nhắc sáng/tối** — thông báo hệ thống Android thật (plugin `@capacitor/local-notifications`, lặp hằng ngày kể cả khi app đóng; trên web chỉ lưu cấu hình) |
| **Thành tựu & huy hiệu** (v2.3.0) | Cá nhân → Thành tựu: lưới **12 huy hiệu theo tiến độ thật** (tràng hạt, thiền, dát đủ tượng, điểm danh liên tiếp, đọc kinh, quét lá, dâng hương) với thanh tiến độ + gợi ý huy hiệu kế tiếp |
| **Tài khoản** (v2.2.0) | **Tạo nhanh chỉ bằng email hoặc số điện thoại** (chưa có thì tạo ngay) — mỗi tài khoản có tiến trình, ví lá và cài đặt riêng trên máy; đăng xuất về trạng thái Khách |
| **Chế độ Quản trị** (v2.2.0) | Đăng nhập tài khoản `admin` bằng mật khẩu → **cộng lá vàng tùy ý vào ví** (chip +10/+50/+100/+1000 hoặc số tuỳ chọn) → dùng trọn mọi tính năng tiêu lá |

Kèm theo: **video mở đầu** khi vào app (chạm để bỏ qua) — **v2.5.2: nhạc nền đúc sẵn trong video, khớp từng nhịp cảnh**: giọt nước "ộp" đúng lúc giọt chạm mặt nước (~3s), gợn vọng lan, pad + hạt sáng dồn theo sen nở (3.5–7s), chuông chùa ngân lúc logo kết tụ (~6.9s), chuông nhẹ khi tên app hiện (~8s) — nhét thẳng vào track audio của mp4 nên đồng bộ tuyệt đối. **v2.6.1: thử phát CÓ TIẾNG trên mọi nền tảng trước (APK phát tiếng ngay — Capacitor đã tắt yêu cầu chạm); nếu môi trường nào chặn tự phát tiếng thì chạm 1 lần = BẬT TIẾNG (nhãn "Chạm để bật tiếng"), chạm lần nữa mới bỏ qua; nhạc 2 giây đầu nâng mức nghe rõ ngay (pad + 2 tiếng bát)**, thanh điều hướng đáy dựng đúng toạ độ từng mẫu, toàn bộ trạng thái lưu `localStorage`, nút Back của Android đóng hộp thoại/bảng trước khi quay màn.

### Luật chơi lá vàng

- **Điểm danh** mỗi ngày +1 lá · liên tiếp 7 ngày +3 lá.
- **Quét Lá Đa** (màn cũ): mỗi lá quét có 25% là *lá vàng tâm thành* (`GOLD_LEAF_RATE`); **Hồi Hướng** một phiên quét sạch → cộng thêm số lá đa rơi hôm nay (`ngày % 5` lá) vào ví + hoàn thành nhiệm vụ quét lá.
- **Nhiệm vụ ngày** 5 mục × 2 lá, đủ 5 mục +1 lá thưởng.
- **Tràng hạt 108**: tròn vòng +5 lá (mỗi vòng).
- **Dát vàng** tiêu 1 lá/viện; tượng đủ **108 lá** thì trùng tu hoàn thành.

### Đang chờ yêu cầu triển khai (theo nguyên tắc "không thêm không bớt tính năng")

Nghe pháp (riêng màn) · Tìm chùa (bản đồ) · Cộng đồng (tab đã bỏ khỏi apricot từ v2.2.0). Mỗi mục mở màn/hộp thoại *Đang chờ yêu cầu triển khai* đúng nguyên tắc N2. (*Xoay tượng 3D* v2.1.0, *Dâng hương + Nhắc tu tập thông báo + Thành tựu huy hiệu* v2.3.0 đã triển khai theo yêu cầu — xem bảng tính năng.)

---

## 🚀 Chạy dự án

Yêu cầu: **Node.js 24+** (Capacitor 9 yêu cầu)

```bash
npm install
npm run dev        # mở http://localhost:5173
npm run build      # dựng bản web vào dist/
npm run check      # kiểm tra cú pháp toàn bộ src/
```

## 🤖 Dựng APK Android

Yêu cầu thêm: **JDK 21+** (Capacitor 9) và **Android SDK** (Platform 37, Build-Tools).

```bash
npm run apk        # dựng web → đồng bộ Capacitor → assembleRelease
```

File kết quả:

- `android/app/build/outputs/apk/release/app-release.apk`
- bản sao tiện lấy: `release/Tinh-Lien-Bo-De-v<phiên bản>.apk` (v2.0.0)

Cài đặt: chép file APK vào điện thoại Android 8.0+ và mở file đó (cho phép *Cài ứng dụng không rõ nguồn gốc* khi được hỏi).

### Ký bản phát hành

- Nếu tồn tại `android/key.properties`, bản release được ký bằng khoá riêng của bạn (khoá nằm ngoài repo, không được đẩy lên GitHub).
- Chưa có file này thì bản release tạm ký bằng khoá debug (cài được, nhưng không nên dùng để phát hành lâu dài).

### Dựng APK trên GitHub (không cần cài Android SDK)

Workflow `.github/workflows/android.yml` tự chạy khi đẩy code lên `main` (hoặc chạy tay ở tab *Actions*). Kết quả nằm trong **Artifacts** của lần chạy đó. Muốn GitHub ký bằng khoá riêng, tạo 4 secret: `KEYSTORE_BASE64`, `KEYSTORE_PASSWORD`, `KEY_ALIAS`, `KEY_PASSWORD`.

## 🌐 Đưa lên GitHub Pages

Workflow `deploy-web.yml` tự triển khai khi đẩy lên `main`; địa chỉ có dạng `https://<tên-bạn>.github.io/<tên-repo>/`.

Vì `vite.config.js` dùng `base: './'`, ứng dụng chạy đúng ở cả thư mục con của GitHub Pages lẫn bên trong Android WebView.

---

## 📁 Cấu trúc

```
src/
  App.jsx                 khung ứng dụng + video mở đầu + nền âm
  n2/                     BỘ GIAO DIỆN N2 (xem n2/README.md chi tiết)
    ds.jsx palette.js     hệ tỉ lệ dp 390, 3 bảng màu, biến CSS
    shell.jsx             khung + thanh điều hướng 3 kiểu (frosted/indicator)
    illus.jsx icons.jsx   ảnh minh họa bitmap + icon nét mảnh Material
    overlay.jsx ui.jsx    hộp thoại/bảng đáy/thông báo + widget dùng chung
    statue3d.jsx          sân khấu tượng 3D (three.js, meshopt, shader dát vàng)
    data.js economy.js…   kinh tế lá (điểm danh, nhiệm vụ, quét lá) – lib/
    root.jsx              chọn bộ tab theo mẫu, định tuyến màn con
    m1/ m2/ m3/           Trang chủ + Tu tập/Kinh + Dát vàng của từng mẫu
    screens/              màn dùng chung: Niệm Phật, Thiền định, Kinh sách,
                          Đọc kinh, Lịch âm, Chuông mõ, Chọn tượng, Xoay 3D, Cá nhân
  screens/Sweep.jsx       MÀN CÂY ĐA CŨ (Quét Lá Đa – mini-game chổi) giữ nguyên
                          từ bản 1.0 theo yêu cầu; gắn kinh tế lá N2 ở root.jsx
  components/ui.jsx Icons.jsx  SubHeader/Modal/ProgressRing + icon của phần cũ
  lib/toast.jsx           thông báo kiểu cũ đi kèm màn Quét Lá Đa
  lib/                    store (localStorage), router hash, audio Web Audio,
                          lunar (âm lịch), gilding (108 lá/tượng), tts, haptics
  data/                   sutras.js (10 bài kinh), content.js, events.js (72 lễ vía),
                          wisdom.js, lunarData.js
public/
  scenes/                 sân chùa + sprite chổi tre của màn Quét Lá Đa
  fonts/                  Noto Serif (tiêu đề serif của phần cũ, OFL)
  n2/illus/…              110 ảnh minh họa N2 (webp, theo từng mẫu)
  n2/statues/             15 ảnh tôn tượng 3D (render từ public/models bằng render-thumbs)
  n2/daily/               18 ảnh lời Phật dạy mỗi ngày
  fonts-n2/               Be Vietnam Pro + Cormorant Garamond (OFL)
  models/                 15 mô hình tượng GLB (Meshy, nén meshopt, ~0.4–1.2 MB mỗi tượng)
  video/mo-dau.mp4        video mở đầu
android/                  dự án Android (Capacitor 9)
scripts/
  import-n2-assets.mjs    chép ảnh/font từ project N2 (F:\Workspace\App Chùa)
  import-n2-data.mjs      chép dữ liệu sự kiện/lời dạy từ N2
  render-thumbs.mjs       render 15 ảnh xem trước 420×420 từ mô hình GLB (three.js headless)
  fetch-fonts-n2.mjs      tải font Be Vietnam Pro / Cormorant Garamond
  check-syntax.mjs build-apk.mjs make-logo.mjs shrink-splash.mjs
.github/workflows/        deploy-web.yml, android.yml
```

## 🎛️ Tuỳ chỉnh nhanh

| Muốn đổi… | Sửa ở |
|---|---|
| Tỉ lệ nhặt được lá vàng | `GOLD_LEAF_RATE` trong `src/lib/store.js` (mặc định `0.25`) |
| Số lá để dát trọn tượng | `GILD_TOTAL` trong `src/lib/store.js` (mặc định `108`) |
| Danh mục tôn tượng | `STATUES` trong `src/lib/gilding.js` (15 tượng 3D; mô hình trong `public/models/`) |
| Nhiệm vụ ngày | `QUESTS` trong `src/lib/economy.js` |
| Mẫu giao diện mặc định | `ui.template` trong `src/lib/store.js` |
| Kinh văn | `src/data/sutras.js` |
| Sự kiện lễ vía, giờ công phu | `src/data/events.js`, `PRACTICE_TIMES` trong `src/lib/lunar.js` |
| Số lá mỗi phiên quét, nhịp nhạc thiền | `SWEEP_LEVELS` trong `src/data/content.js` |
| Video mở đầu | thay `public/video/mo-dau.mp4` rồi chạy `npm run apk` |

## 🗄️ Dữ liệu người dùng

Toàn bộ tiến trình lưu trong `localStorage` với khoá `tlbd.state.v1` (hạt niệm, phút thiền, lá vàng, lá đã dát từng tượng, nhiệm vụ ngày, bộ mẫu đang chọn, cài đặt đọc kinh). Trên Android, xoá dữ liệu bằng *Cài đặt → Ứng dụng → Tịnh Liên Bồ Đề → Xoá dữ liệu*.

## 📝 Nguồn & giấy phép

- **Giao diện N2**: port từ dự án nguồn "Tịnh Liên Bồ Đề N2" (Flutter) do chủ dự án cung cấp – ảnh minh họa, toạ độ bố cục, bảng màu, golden test và logic kinh tế lá đều lấy đúng từ bản nguồn (nhập bằng `scripts/import-n2-assets.mjs`, `import-n2-data.mjs`).
- **Mốc dát vàng**: bản nguồn N2 dát 100 lá/tượng; app này giữ **108** theo yêu cầu trước đó của chủ dự án (tràng hạt 108).
- Logo app: MỚI từ v2.10.0 — sen hồng + lá bồ đề trong khung mandala vàng (người dùng cung cấp), xử lý sáng + nền dưới ấm + xoá watermark Gemini tự động (`assets/logo-nguon.png` → `npm run icons` + `npx capacitor-assets generate` sinh lại 74 icon/splash Android; bản cũ lưu `assets/logo-nguon-v1-backup.png`). Video mở đầu giữ từ bản 1.0.
- Font: *Be Vietnam Pro* (nội dung) và *Cormorant Garamond* (kệ thơ) – giấy phép SIL Open Font License 1.1, nhúng cục bộ trong `public/fonts-n2`; *Noto Serif* (tiêu đề serif của màn Quét Lá Đa cũ) – OFL 1.1, trong `public/fonts`.
- Ảnh sân chùa + chiếc chổi của màn Quét Lá Đa: ảnh do **Gemini** tạo cho dự án từ bản 1.0 (ảnh gốc trong `assets/gemini/`, đã xoá logo), sprite chổi cắt từ ảnh mẫu.
- **Ảnh cây đa** (`public/n2/illus/banyan_real.webp`, thay cho ảnh "cô gái cầm sen" sai nội dung của N2 từ v2.1.0): do **Gemini** tạo theo yêu cầu ngày 2026-12-24, nền trắng tách trong suốt (lời nhắc + ảnh gốc trong `assets/gemini/cay-da-prompt.txt`).
- **15 tôn tượng 3D** (`public/models/*.glb`): mô hình do cộng đồng chia sẻ **miễn phí** trên [Meshy](https://www.meshy.ai) — tải qua trang chia sẻ của từng bài đăng, không tốn phí; đã nén `meshopt` + texture WebP bằng gltf-transform. Danh sách đầy đủ (tên tượng, tác giả, link bài đăng Meshy): [`docs/meshy-tuong.md`](docs/meshy-tuong.md). Ảnh xem trước `public/n2/statues/*.webp` render lại từ chính mô hình (`scripts/render-thumbs.mjs`), không dùng ảnh của Meshy.
- Bảng dữ liệu âm lịch Việt Nam 1900–2199: tham chiếu dữ liệu của ông Hồ Ngọc Đức (giấy phép ISC); thuật toán chuyển đổi viết lại trong `src/lib/lunar.js`.
- Kinh văn: chữ Hán-Việt của kinh điển cổ (phạm vi công cộng), dòng nghĩa Việt là lời giải giản dị.
