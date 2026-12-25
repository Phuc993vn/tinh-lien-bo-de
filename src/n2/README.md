# Bộ giao diện N2 trong app React – hướng dẫn chuyển từ Flutter

App này dùng lại bộ giao diện N2 (3 mẫu: ivory · jade · apricot) của project Flutter
`F:\Workspace\App Chùa\appn2` ( mã ở `lib/` ). Người dùng yêu cầu: thay toàn bộ giao diện
các tính năng hiện có bằng bộ này; tính năng của app mà bộ này chưa có thì thêm vào.

## Bố cục `src/n2/`

| File | Nội dung (nguồn Flutter) |
|---|---|
| `ds.jsx` | thước đo thiết kế, `useN2()`, `DesignProvider`, `Haptic` (`fit/ds.dart`) |
| `palette.js` | 3 bảng màu, `usePalette()`, `setTemplate()` (`theme.dart`) |
| `n2.css` | nền tảng hiển thị (font, cuộn không thanh trượt) |
| `illus.jsx` | `<Illus>` = `Illus.img`, `<ThemeIllus>` = `themeIllus`, `IllusIconBox`, `IllusPill`, `IllusEmpty` (`fit/illus_data.dart`, `widgets/illus_theme.dart`) |
| `icons.jsx` | `<MIcon>` – icon Material tròn |
| `ui.jsx` | `AppCard`, `PrimaryButton`, `GhostButton`, `PillChip`, `ChipRow`, `SectionHeader`, `ProgressRing`, `AppSwitchRow`, `AppTile`, `SubviewBar`… (`widgets/ui.dart`) |
| `overlay.jsx` | `dialog()`, `confirm()`, `sheet()`, `snack()` (showDialog / showModalBottomSheet / SnackBar) |
| `pending.jsx` | `showPending()`, `PendingBadge`, `PendingTabPage` (`widgets/pending.dart`) |
| `shell.jsx` | `SpecShell`, thanh điều hướng đáy 3 kiểu, `useShell()` (`fit/shell.dart`) |
| `banyan.jsx` | `BanyanPhoto`, `SweepButton` (`widgets/banyan_card.dart`) |
| `gilding-ui.jsx` | `showStatueSheet()` – bảng chọn tượng dát vàng |
| `data.js` | hook dữ liệu: `useEconomy`, `useBeads`, `useGilding`, `useSettings`, `SOUND_LIBRARY` |
| `root.jsx` | gốc: bộ tab theo mẫu, định tuyến, bảng màu |
| `m1/ · m2/ · m3/` | màn dựng theo mockup của từng mẫu: `Home.jsx`, `TuTap.jsx`/`Kinh.jsx`, `Gilding.jsx`, `parts.jsx` |
| `screens/` | màn dùng chung: `NiemPhat`, `ThienDinh`, `KinhList`, `KinhDetail`, `LichAm`, `CayDa`, `ChuongMo`, `CaNhan`, `Tuong`, `Xem3D`, `DangHuong`, `ThanhTuu` |

## Quy ước khi chuyển một widget Flutter sang React

- **Thước đo.** `const n2 = useN2();`
  - `(px * k).dx(context)` với k = 390/493 · 390/492 · 390/514 → `n2.m1(px)` · `n2.m2(px)` · `n2.m3(px)`.
  - kích thước ghi sẵn theo dp → `n2.dx(dp)`; `n2.s` = tỉ lệ màn hình (DS.s).
  - chữ: `dtext(context, size, color:, weight:, height:, letterSpacing:)` → `n2.t(size, { color, weight, height, letterSpacing, maxLines, italic, align })`;
    cỡ chữ ghi bằng px mockup → `n2.tp(1, px, {…})`.
- **Khoảng đệm.** Trong một tab (có thanh điều hướng): `const { top, bottom } = useShell();`
  `top` = `MediaQuery.paddingOf(context).top` (thanh trạng thái), `bottom` = chiều cao thanh nav
  (bản Flutter dùng `extendBody: true` nên `paddingOf(context).bottom` chính là chiều cao nav).
  Ở màn con (đẩy lên, không có nav): `n2.top`, `n2.bottom`.
- **Màu.** `ST.xxx` → `const pal = usePalette(); pal.xxx` (bg, surface, surfaceElevated, border, primary,
  primaryDark, primaryTint, secondary, accentGreen, halo, haloEnd, textPrimary, textSecondary, heroA, heroB,
  heroText, heroTextSub, ringTrack, success, warning). Màu có alpha: `alpha('#B8822A', 0.1)`.
- **Ảnh.** `Illus.img(context, 'm1_hero')` → `<Illus name="m1_hero" />` (mặc định đúng kích thước mockup;
  `w`, `h` ghi đè theo dp thiết kế; `tint` tô màu đơn sắc; `fit="cover"`).
  `themeIllus(context, 'bell', height: 74)` → `<ThemeIllus subject="bell" h={74} />`.
  `gen/g_m1_bell` → `<Illus name="gen/g_m1_bell" w={96} h={96} />` hoặc `<ThemeIllus subject="gen/g_m1_bell" … />`.
- **Bố cục.** Flutter `Stack + Positioned(left, top, width, height)` → `position: 'absolute'` với toạ độ đã đổi;
  `Row`/`Column`/`Expanded`/`SizedBox`/`Padding` → flexbox; `Container(decoration: BoxDecoration(...))` →
  `background`, `borderRadius`, `border`, `boxShadow`; `ClipRRect` → `borderRadius` + `overflow: 'hidden'`;
  `ListView` → `<div className="n2-scroll">`; `Text(maxLines: 1, overflow: ellipsis)` → `n2.t(…, { maxLines: 1, overflow: 'ellipsis' })`.
- **Widget dùng chung** (`ui.jsx`): `AppCard`, `HeroCard`, `PrimaryButton`, `GhostButton`, `BadgePill`, `PillChip`,
  `ChipRow`, `SectionHeader`, `StatTile`, `ProgressRing`, `Switch`, `AppSwitchRow`, `AppTile`, `SubviewBar`.
- **Icon.** `Icon(Icons.chevron_right_rounded, size: 22, color: …)` → `<MIcon name="chevron_right" size={22} color={…} />`
  (tên bỏ hậu tố `_rounded`: search, close, check, check_circle, play_arrow, pause, restart_alt, share, lock, info…).
  Nếu cần icon chưa có trong `icons.jsx` thì tự thêm đường path vào file `parts.jsx` của mẫu (không sửa file dùng chung).
- **Hiệu ứng.** `AnimationController`/`Ticker` → `requestAnimationFrame` + `useState`, hoặc CSS animation
  (xem `screens/CayDa.jsx` – ví dụ đã chuyển từ `screens/cay_da.dart`).

## Flutter → app này

| Trong bản Flutter | Ở đây |
|---|---|
| `Navigator.of(context).push(… XScreen())` | `go('route')` từ `src/lib/router.js` (xem bảng màn dưới) |
| `Navigator.of(context).pop()` / nút quay lại | `back()` |
| `showDialog` (AlertDialog bo 18) | `const i = await dialog({ title, body, actions: [{ label, textStyle, onPress }], dismissible })` – `title`, `body` là ReactNode tự định kiểu chữ cho đúng mẫu |
| `showModalBottomSheet` | `const close = sheet((close) => <…>, { safeBottom: true })` |
| `ScaffoldMessenger.showSnackBar` (floating) | `snack('nội dung', { bg, radius, color })` |
| `showPendingDialog(context, 'Tên mục', detail:)` | `showPending('Tên mục', detail)` từ `n2/pending.jsx` |
| `Haptic.light()` / `Haptic.selection()` | như vậy (import từ `n2/ds.jsx`) |
| `SharedPreferences` key `…` | đọc/ghi qua store (bảng dưới), KHÔNG dùng localStorage trực tiếp |
| `LeafEconomy.state()` | `const eco = useEconomy()` |
| `LeafEconomy.sweepLeaves()` | `sweepLeaves()` từ `src/lib/economy.js` → `{ picked, bonus }` |
| `LeafEconomy.claimBonus6()` | `claimBonus6()` (trả về true nếu nhận được) |
| `LeafEconomy.addLeaves(n)` / `spendLeaves(n)` | `addLeavesToWallet(n)` / `spendLeaves(n)` (trả về false nếu không đủ lá) |
| `statues` (`data/statues.dart`) | `STATUES` từ `src/lib/gilding.js` (19 tượng, id và tên như N2) |
| màn chọn tượng (`StatuePickerScreen`, `m3ShowStatuePicker`) | `showStatueSheet()` từ `n2/gilding-ui.jsx` |
| `Image.asset('assets/illus/…')` | `<Illus name="…" />` |

### Dữ liệu (khoá N2 → trường của store)

| Khoá SharedPreferences | Ở đây |
|---|---|
| `display_name` | `useSettings().name` ('' = chưa đặt) |
| `sound_on` / `haptic_on` | `useSettings().sound` / `.haptic` – ghi bằng `store.update('ui', { sound, haptic })` |
| `ui_theme` | `ui.template` – `setTemplate('ivory' \| 'jade' \| 'apricot')` |
| `gild_leaves` (ví lá) | `useEconomy().wallet` |
| `leaf_fallen`, `leaf_swept` | `eco.fallen`, `eco.swept` |
| `checkin_streak`, `checkin_bonus_last` | `eco.streak`, `eco.checkinBonus` |
| `quests_map`, `quest6_ready`, `questDefs` | `eco.quests` ({id: true}), `eco.bonus6`, `QUESTS` |
| `beads_today`, `beads_rounds`, `beads_total` | `useBeads()`: `.today`, `.rounds`, `.total` (vòng hiện tại `.round`, 0..108) |
| `meditate_day`, `meditate_min` | `eco.medMin` |
| `kinh_read`, `kinh10_sec` | `eco.kinhRead`, `eco.kinhSec` |
| `bell_day`, `bell_count` | `eco.bellCount` |
| `gild2_flakes_<id tượng>`, `gild2_statue`, `gild_claim_day` | `useGilding()`: `.counts[id]`, `.statue`, `.canClaim` |

`useGilding()` trả về: `statues`, `target` (**108** – app này dùng 108 lá cho một tượng, thay 100 của N2),
`counts` {id: số lá đã dát}, `statue` (tượng hiện hành), `progress`, `totalGilded`, `wallet`,
`beadsDone`, `canClaim`, `pickStatue(id)`, `appendFlakes(id, n)` (ghi n lá vừa dát), `resetStatue(id)`, `claimBeadsReward()`.

### Màn (route)

| Màn N2 | Route |
|---|---|
| Trang chủ · Tu tập (Mẫu 1) / Kinh sách tab (Mẫu 2) / Tu tập (Mẫu 3) · Dát vàng · Cá nhân | tab: `home` · `tutap` · `kinh` · `gild` · `canhan` → `go('…')` (v2.2.0: bỏ tab `congdong` khỏi Mẫu 3 theo yêu cầu) |
| `TuTapScreen` (vòng tràng hạt 108 + các mục thực hành) | `go('niemphat')` |
| `M3TuTapScreen` (tab Tu tập Mẫu 3) | `go('tutap')` |
| `MeditationScreen` (Thiền định) | `go('thien')` |
| `KinhListScreen`, tab Kinh sách | `go('kinhlist')` |
| `KinhDetailScreen` (đọc kinh) | `go('kinh/' + id)` – id trong `src/data/sutras.js` |
| `LichScreen` (Lịch âm) | `go('lich')` |
| `CayDaScreen` (Cây Đa – quét lá) | **màn cũ bản 1.0** `src/screens/Sweep.jsx` (mini-game chổi, giữ nguyên theo yêu cầu) → `go('cayda')`; glue kinh tế lá N2 trong `CayDaCu` ở `root.jsx` |
| `BellScreen` (Chuông mõ) | `go('chuong')` |
| `MusicScreen` (Nhạc thiền) | `go('thien')` (âm thanh thiền nằm trong màn Thiền định) |
| `CaNhanScreen` | `go('canhan')` |
| `StatuePickerScreen` (lưới 15 tượng 3D Meshy từ v2.1.0 – Mẫu 1/2 mở màn này) | `go('tuong')` |
| `m3ShowStatuePicker` (bảng chọn tượng – Mẫu 3) | `showStatueSheet()` trong `src/n2/gilding-ui.jsx` |
| Xoay xem tượng 3D (v2.1.0) | `go('xem3d/<id>')` → `src/n2/screens/Xem3D.jsx` + sân khấu `src/n2/statue3d.jsx` (three.js) |
| Dâng hương (v2.3.0) | `go('danghuong')` → `src/n2/screens/DangHuong.jsx` (3 cây hương + khói CSS, chuỗi ngày — vào từ ô "Dâng hương" Trang chủ Mẫu 1) |
| Thành tựu huy hiệu (v2.3.0) | `go('thanhtuu')` → `src/n2/screens/ThanhTuu.jsx` (định nghĩa huy hiệu ở `src/lib/badges.js`) |
| Nhắc tu tập thông báo (v2.3.0) | dialog trong Cá nhân → `src/lib/reminders.js` (plugin `@capacitor/local-notifications`, Android) |
| `TempleMapScreen` (Tìm chùa), Nghe pháp | chưa có chức năng → `showPending('Tên mục')` |

## Luật khi chuyển

1. Phần nhìn thấy trong mockup phải khớp ảnh: đúng vị trí, kích thước, màu, cỡ chữ, độ đậm, bo góc,
   khoảng cách – đo từ mockup, không tự ước lượng. Chỉ dùng ảnh minh họa có sẵn của N2.
2. Chữ hiển thị đúng văn bản của ảnh/mockup; chỗ ảnh viết sai vô nghĩa thì dùng câu đúng nghĩa.
3. Dữ liệu động (giờ, ngày, tên, số liệu) hiển thị dữ liệu THẬT từ hook.
4. Giữ nguyên hành vi của màn N2 (nút nào mở gì, nhả lá, nhận lá, đặt lại…). KHÔNG tự thêm tính năng mới;
   mục chưa có chức năng thật thì `showPending`, không tự bịa.
5. Chỉ tạo/sửa file trong thư mục mẫu của mình (`src/n2/m1/`, `m2/` hoặc `m3/`). Cần đổi file dùng chung
   thì DỪNG phần đó, ghi vào báo cáo.
6. Sau mỗi lần viết/sửa file phải chạy `npm run check` (công cụ ghi file đôi khi làm hỏng cú pháp).

## Kiểm tra (lặp nhiều lần tới khi khớp)

```bash
cd "E:/Tinh-Lien-Bo-De" && npm run build
node "C:/Users/bente/AppData/Local/Temp/tlbd2/n2shot.mjs" m1-home m1-tutap m1-gild
```

Ảnh so sánh `n2cmp-<tên>.jpg` trong `C:/Users/bente/AppData/Local/Temp/tlbd2/n2/` gồm 3 cột:
**mockup | app Flutter N2 render thật (golden, 780×1688) | app này**. Cột giữa là chuẩn để khớp
(cùng số liệu mẫu: ví 12 lá, 15 phút thiền, 65 hạt, 17 chương, dát đủ 108/108 lá).

- `--mock`: số liệu theo mockup (dát vàng 72%/78%) thay vì dát đủ lá.
- `--scroll 600`: cuộn xuống 600px để xem phần dưới màn.
- `--crop 0,300,390,300 --zoom 2`: cắt vùng (x,y,w,h theo px thiết kế) phóng to để so chi tiết.
- Tên màn: `m1-home m1-tutap m1-gild m2-home m2-kinh m2-gild m3-home m3-tutap m3-gild`;
  màn dùng chung: `iv-thien`, `jd-lich`, `ap-cayda`… (tiền tố iv/jd/ap = mẫu).

Mỗi bản làm việc dùng `--dist` và `--out` riêng, ví dụ:

```bash
node "C:/Users/bente/AppData/Local/Temp/tlbd2/n2shot.mjs" m1-home --dist "E:/Tinh-Lien-Bo-De/.worktrees/m1/dist" --out "C:/Users/bente/AppData/Local/Temp/tlbd2/n2/m1"
```
