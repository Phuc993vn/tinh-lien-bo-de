# 🪷 Tịnh Liên Bồ Đề

Ứng dụng tu tập Phật giáo trên **Android** và **Web** – giao diện Zen/Minimalism với nền giấy dó, sen hồng và vàng đồng.

Một mã nguồn React duy nhất chạy ở hai nơi:

- **Web**: deployment tự động lên GitHub Pages mỗi khi đẩy code lên nhánh `main`.
- **Android**: đóng gói bằng [Capacitor](https://capacitorjs.com/) thành file APK cài trực tiếp (không cần Play Store).

![Tổng quan giao diện](docs/tong-quan.jpg)

<details>
<summary><b>Xem từng màn hình</b></summary>

| Trang Chủ | Niệm Phật | Thiền Định |
|---|---|---|
| ![Trang Chủ](docs/trang-chu.png) | ![Niệm Phật](docs/niem-phat.png) | ![Thiền Định](docs/thien-dinh.png) |

| Dát Vàng Tượng Phật | Quét Lá Đa | Lịch Trai |
|---|---|---|
| ![Dát Vàng](docs/dat-vang.png) | ![Quét Lá Đa](docs/quet-la-da.png) | ![Lịch Trai](docs/lich-trai.png) |

![Chế độ đêm](docs/che-do-dem.png)

</details>

## 🔍 So sánh với ảnh mẫu

Mỗi ảnh dưới đây: **bên trái là ảnh mẫu**, **bên phải là app** – cùng tỉ lệ, đã bỏ thanh trạng thái và vùng nút Home của mẫu.

| Trang Chủ | Niệm Phật |
|---|---|
| ![So sánh Trang Chủ](docs/so-sanh/trang-chu.jpg) | ![So sánh Niệm Phật](docs/so-sanh/niem-phat.jpg) |

| Thiền Định | Tụng Kinh |
|---|---|
| ![So sánh Thiền Định](docs/so-sanh/thien-dinh.jpg) | ![So sánh Tụng Kinh](docs/so-sanh/tu-kinh.jpg) |

| Dát Vàng Tượng Phật | Quét Lá Đa |
|---|---|
| ![So sánh Dát Vàng](docs/so-sanh/dat-vang.jpg) | ![So sánh Quét Lá Đa](docs/so-sanh/quet-la-da.jpg) |

Dát vàng khi đã dâng 40 lá · Dát trọn vẹn 108 lá:

![Dát vàng 40 lá](docs/so-sanh/dat-vang-40-la.png) ![Dát vàng trọn vẹn](docs/so-sanh/dat-vang-tron-ven.png)

Những chỗ app còn khác ảnh mẫu:

- **Chữ:** mẫu dùng font serif và sans hơi hẹp hơn Noto Serif / Inter nên vài dòng tiêu đề rộng hơn mẫu 3–8%.
- **Logo ở Header:** app dùng logo khách cung cấp (huy hiệu tròn), mẫu vẽ đóa sen hồng.
- **Khung cảnh:** cao hơn mẫu 7px (407 so với 400), tôn tượng trong khung lớn hơn mẫu khoảng 4%.
- **Chỗ thêm vì tính năng đã yêu cầu:** mũi tên đổi danh hiệu niệm cạnh dòng "Nam Mô A Di Đà Phật"; nhãn nhỏ số lá vàng đang có ở thẻ *Số lá vàng đã dâng*; màn Đọc kinh và Lịch Trai (không có trong ảnh mẫu).
- **Thiền Định:** mẫu hiện 25:00 nhưng đánh dấu ô "15 phút"; app hiện 25:00 và không đánh dấu ô nào cho tới khi chọn mốc.
- **Lá đa** vẽ bằng canvas nên phẳng hơn lá trong mẫu.

---

## ✨ Tính năng

| Màn hình | Nội dung |
|---|---|
| **Trang Chủ** | Logo, ngày Dương – Âm, icon Lịch & Thông báo, lời chào, thẻ *Lời Phật Dạy Hôm Nay* (15 câu, đổi ngẫu nhiên mỗi lần mở app), lưới **Quick Access** 4 ô (Niệm Phật, Thiền Định, Tụng Kinh, Lịch Trai) + 2 banner có hình minh họa vào **Dát Vàng**, **Quét Lá Đa**, 3 vòng *Tiến độ công phu*, 2 thẻ nổi bật vào khu Tự Viện |
| **Niệm Phật** | Đổi danh hiệu (A Di Đà, Quán Thế Âm…), tràng hạt 32 hạt gỗ kèm tua lụa vàng trượt từng hạt, vòng tiến trình vàng, mõ/chuông (Web Audio API) + rung, mục tiêu chỉnh sửa, *Hồi Hướng Công Đức* |
| **Thiền Định** | Đài sen nhiều lớp cánh co giãn theo nhịp thở 4–4 giây (*Hít vào • Thở ra*), đồng hồ đếm ngược với mốc 15/20/30/45/60 phút, âm nền *Tiếng Chuông / Suối chảy / Mưa nhẹ* (bấm là phát/tắt), nút Tạm dừng – Bắt đầu |
| **Tụng Kinh** | Tìm kiếm, 3 tab *Phổ thông / Kinh điển / Thần chú*, 10 bài kinh với số lần đã đọc; màn đọc chữ to, có **cuộn tự động** (bật sẵn), **gõ mõ phụ trợ** (nút chạm nổi), **cỡ chữ Aa** |
| **Lịch Trai** | Lịch tháng song song Dương – Âm (1900–2199), đánh dấu Sóc (Mùng 1), Vọng (Rằm), ngày Thập trai, Can – Chi, nhắc giờ công phu |
| **Dát Vàng Tượng Phật** | Thỉnh lá vàng & dát vàng, chạm/vuốt trực tiếp lên thân tượng (lá chỉ dính vào vùng da màu ngà, dát từ chân tay lên tới mặt, đủ 108 lá thì cả tôn tượng chuyển sang vàng trọn vẹn kèm hào quang), *Độ trang nghiêm* 0% → 100%, số lá đang có, *Phát nguyện / Khấn nguyện*, *Hồi Hướng Công Đức* |
| **Quét Lá Đa – Tĩnh Tâm** | Vuốt để điều khiển chổi tre quét lá đa rụng, đồng hồ thời gian tĩnh tâm, **tỉ lệ nhặt được lá vàng tâm thành** (dùng để dát vàng), nhạc thiền, mức độ, *Hoàn Thành Công Quả* |

Kèm theo: **Video mở đầu khi vào app** (chiếu `public/video/mo-dau.mp4` rồi mờ dần vào giao diện; chạm màn hình hoặc bấm **Bỏ qua** để vào thẳng), **Chế độ Sáng / Đêm** (chuyển trong bảng Thông báo), thanh điều hướng 5 tab cố định, viền iPhone giả lập khi xem trên máy tính, toàn bộ trạng thái được lưu lại (localStorage).

> 🔗 **Luật chơi lá vàng:** khi quét lá đa, trung bình cứ 4 lá lại nhặt được 1 *lá vàng tâm thành*. Lá vàng này là "tiền tệ" duy nhất để dát lên tôn tượng – muốn dát vàng thì phải quét lá cho tâm thanh thản trước.

---

## 🎨 Hệ thống thiết kế

| Vai trò | Giá trị |
|---|---|
| Nền chính | Giấy dó kem `#FAF6F0` (có vân giấy nhẹ) |
| Nền chế độ đêm | Nâu trầm `#1A1816` |
| Màu nhấn | Vàng đồng cổ `#C8A252`, vàng kim `#D4AF37` |
| Màu phụ | Hồng sen `#E8A7A1`, nâu gỗ trầm `#4A3B32`, đất nung nhạt `#B88762` |
| Chữ | Tiêu đề `#2C2520` (serif), chữ phụ `#6E6258` (sans) |
| Thẻ | Trắng `#FFFFFF`, bo góc 16px, bóng `0 4px 12px rgba(74,59,50,0.04)`, viền `#F0E7DD` |
| Thanh điều hướng | Cao 64px, 5 tab, tab đang chọn màu vàng đồng |

## 🖼️ Hình ảnh khung cảnh

Toàn bộ hình ảnh trong app được làm riêng cho dự án này, bám theo 2 ảnh mẫu giao diện:

- **Ảnh mẫu**: `assets/mau/giao-dien-1.png`, `assets/mau/giao-dien-2.png` – căn cứ để đo bố cục, cỡ chữ, khoảng cách của từng màn hình.
- **Khung cảnh do Gemini tạo** (từ chính tài khoản của người dùng, ảnh gốc trong `assets/gemini/`, kèm lời nhắc `*-prompt.txt`): tôn tượng trong chánh điện, sân chùa có cây bồ đề, chiếc chổi tre, hạt gỗ và tua lụa vàng.
- **Họa tiết lấy từ ảnh mẫu**: đài sen ở màn Thiền Định, nền thẻ *Lời Phật Dạy Hôm Nay*.

Các ảnh dùng trong app nằm ở `public/scenes/`, sinh lại bằng script:

| Lệnh | Kết quả |
|---|---|
| `node scripts/build-scenes.mjs` (cần `ffmpeg` qua biến `FFMPEG` hoặc tham số đầu) | xoá logo Gemini, cắt `tuong-phat.jpg`, `san-chua.jpg`; tách sprite `choi.webp`, `hat-day.webp`, `tua-cua.webp` |
| `node scripts/gild-statue.mjs` | tìm vùng da của tôn tượng → `tuong-phat-vang.jpg` (tượng dát vàng trọn vẹn), `tuong-phat-mat-na.png` (mặt nạ để lá vàng không tràn ra áo/nền) và `src/data/gild-spots.json` (108 vị trí lá vàng) |
| `node scripts/build-motifs.mjs` | `dai-sen-thien.webp`, `the-loi-phat-day.jpg` từ ảnh mẫu |

## 🚀 Chạy dự án

Yêu cầu: **Node.js 24+** (Capacitor 9 yêu cầu)

```bash
npm install
npm run dev        # mở http://localhost:5173 (bấm thêm link mạng LAN để thử trên điện thoại)
npm run build      # dựng bản web vào thư mục dist/
npm run preview    # xem thử bản đã dựng
```

## 🤖 Dựng APK Android

Yêu cầu thêm: **JDK 21 trở lên** (Capacitor 9; máy chưa có JDK 21 có thể dùng JBR đi kèm Android Studio) và **Android SDK** (Platform 37, Build-Tools).

```bash
npm run apk        # dựng web → đồng bộ Capacitor → assembleRelease
```

File kết quả:

- `android/app/build/outputs/apk/release/app-release.apk`
- bản sao tiện lấy: `release/Tinh-Lien-Bo-De-v<phiên bản>.apk`

Cài đặt: chép file APK vào điện thoại Android 8.0+ và mở file đó (cho phép *Cài ứng dụng không rõ nguồn gốc* khi được hỏi).

### Ký bản phát hành

- Nếu tồn tại `android/key.properties`, bản release được ký bằng khoá riêng của bạn:
  ```properties
  storeFile=release.keystore
  storePassword=...
  keyAlias=...
  keyPassword=...
  ```
- Chưa có file này thì bản release tạm ký bằng khoá debug (cài được, nhưng không nên dùng để phát hành lâu dài).

### Dựng APK trên GitHub (không cần cài Android SDK)

Workflow `.github/workflows/android.yml` tự chạy khi đẩy code lên `main` (hoặc chạy tay ở tab *Actions*). Kết quả nằm trong **Artifacts** của lần chạy đó. Muốn GitHub ký bằng khoá riêng, tạo 4 secret: `KEYSTORE_BASE64` (file .jks mã hoá base64), `KEYSTORE_PASSWORD`, `KEY_ALIAS`, `KEY_PASSWORD`.

## 🌐 Đưa lên GitHub Pages

```bash
git init
git add .
git commit -m "Tịnh Liên Bồ Đề"
git branch -M main
git remote add origin https://github.com/<tên-bạn>/<tên-repo>.git
git push -u origin main
```

Rồi vào **Settings → Pages → Source → GitHub Actions**. Workflow `deploy-web.yml` sẽ tự triển khai; địa chỉ có dạng `https://<tên-bạn>.github.io/<tên-repo>/`.

Vì `vite.config.js` dùng `base: './'`, ứng dụng chạy đúng ở cả thư mục con của GitHub Pages lẫn bên trong Android WebView.

---

## 📁 Cấu trúc

```
src/
  App.jsx                 khung ứng dụng, định tuyến, chủ đề sáng/tối, nền âm
  components/             Logo, icon nét mảnh, khung iPhone, thanh điều hướng, hộp thoại UI,
                          StatueScene (cảnh chánh điện + lớp lá vàng dát lên tượng)
  screens/                Home, NianFo, Meditation, SutraList, Reader, Calendar, Gild, Sweep
  lib/                    store (lưu trạng thái), router, audio (Web Audio), lunar (âm lịch),
                          gildSpots (108 vị trí lá vàng), meditationSession, toast, haptics
  data/                   content.js (lời Phật dạy, danh hiệu, kệ, mức độ), sutras.js (kinh văn),
                          lunarData.js (bảng dữ liệu âm lịch), gild-spots.json (108 vị trí lá vàng)
  index.css               token màu, font, hoạt ảnh
public/                   icon, manifest, font nhúng ( chạy offline ), video mở đầu (video/),
                          scenes/ (cảnh chánh điện, sân chùa, đài sen, hạt gỗ, chổi, tua cửa…)
assets/                   logo gốc (logo-nguon.png), ảnh mẫu (mau/), ảnh Gemini tạo (gemini/)
android/                  dự án Android (Capacitor)
scripts/                  make-logo.mjs, fetch-fonts.mjs, check-syntax.mjs, build-apk.mjs,
                          build-scenes.mjs, gild-statue.mjs, build-motifs.mjs (xem mục Hình ảnh)
.github/workflows/        deploy-web.yml, android.yml
```

## 🎛️ Tuỳ chỉnh nhanh

| Muốn đổi… | Sửa ở |
|---|---|
| Tỉ lệ nhặt được lá vàng | `GOLD_LEAF_RATE` trong `src/lib/store.js` (mặc định `0.25`) |
| Số lá để dát trọn tượng | `GILD_TOTAL` trong `src/lib/store.js` (mặc định `108`) |
| Mục tiêu ngày: thiền, biến kinh | `DAILY_GOALS` trong `src/lib/store.js` |
| Danh hiệu niệm, mục tiêu số câu, lời Phật dạy, kệ hồi hướng | `src/data/content.js` |
| Số lá đa mỗi phiên, nhịp nhạc thiền | `SWEEP_LEVELS` trong `src/data/content.js` |
| Giờ công phu | `PRACTICE_TIMES` trong `src/lib/lunar.js` |
| Kinh văn | `src/data/sutras.js` |
| Video mở đầu | thay `public/video/mo-dau.mp4` (1280×720, H.264) rồi chạy `npm run apk` |
| Màu sắc, font chữ | các biến `--paper`, `--gold`, `--wood`… trong `src/index.css` |

### Xóa logo Gemini ở góc video

Nền sau logo là mặt nước mờ nên có thể xóa bằng bộ lọc `delogo` của ffmpeg (video hiện tại đã được xử lý):

```bash
ffmpeg -i video-goc.mp4 -vf "delogo=x=1134:y=574:w=62:h=62" -c:v libx264 -preset slow -crf 17 -pix_fmt yuv420p -movflags +faststart -c:a copy mo-dau.mp4
```

Toạ độ trên tính cho video 1280×720; với video khác cần đo lại vị trí logo.

## 🗄️ Dữ liệu người dùng

Toàn bộ tiến trình lưu trong `localStorage` với khoá `tlbd.state.v1` (đếm hạt, phút thiền, số lần đọc kinh, lá vàng, vị trí dát vàng, lời nguyện, cài đặt). Trên Android, xoá dữ liệu bằng *Cài đặt → Ứng dụng → Tịnh Liên Bồ Đề → Xoá dữ liệu*.

## 📝 Nguồn & giấy phép

- Logo: hình khách cung cấp (`assets/logo-nguon.png`), được `scripts/make-logo.mjs` tách nền và sinh ra icon ứng dụng, màn hình chờ, huy hiệu ở Header.
- Tôn tượng, sân chùa, chiếc chổi, hạt gỗ, tua lụa: ảnh do **Gemini** tạo riêng cho dự án này (theo lời nhắc lưu trong `assets/gemini/`), đã xoá logo ở góc ảnh.
- Đài sen thiền, nền thẻ *Lời Phật Dạy Hôm Nay*: cắt từ chính ảnh mẫu do khách cung cấp.
- Các icon (bàn tay chắp, người tọa thiền, sách, lịch, sen, lá bồ đề…): **vector tự vẽ** trong `src/components/Icons.jsx`, không lấy từ nguồn khác.
- Font: *Inter* (nội dung, số liệu), *Noto Serif* và *Playfair Display* (tiêu đề) – giấy phép SIL Open Font License 1.1, nhúng cục bộ trong `public/fonts`.
- Bảng dữ liệu âm lịch Việt Nam 1900–2199: dữ liệu lịch của ông Hồ Ngọc Đức (tham chiếu qua gói `lunar-date-vn`, giấy phép ISC); thuật toán chuyển đổi viết lại trong `src/lib/lunar.js`.
- Kinh văn: chữ Hán-Việt của kinh điển cổ (phạm vi công cộng), dòng nghĩa Việt là lời giải giản dị.
