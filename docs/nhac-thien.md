# Tiếng mõ thật & 6 bài nhạc thiền (v2.5.0)

Toàn bộ âm thanh dưới đây lấy từ **freesound.org** với giấy phép **Creative Commons 0 (CC0 —
phát hành công cộng, không bắt buộc ghi công)**. Mỗi bản được kiểm tra bằng phân tích phổ
(spectrogram) trước khi dùng: một cú gõ duy nhất với mõ; không có tiếng người nói, xe cộ
hoặc nhiễu ghi âm với các bài nhạc.

## Tiếng mõ (thay âm tổng hợp cũ)

| File | Bài gốc · tác giả | Xử lý |
|---|---|---|
| `public/audio/mo.mp3` (17 KB) | ["Mokugyo.wav" · jonopodmore](https://freesound.org/people/jonopodmore/sounds/607215/) | Cắt đuôi im lặng còn 1,15 s, mono 112 kbps; dùng cho lần hạt / gõ mõ (`playMokugyo` — audio.js tự fallback về âm tổng hợp nếu không tải được file) |

## 6 bài nhạc thiền phát từ file

Mỗi bài: cắt đoạn ổn định giữa bản gốc, mono 96 kbps, chuẩn hoá đỉnh −3 dB, vi-fade 12 ms
ở hai mép để vòng lặp (`src.loop`) không lách cạch. Kích thước ~1,7 MB/bài (~10,5 MB tổng).

| File | Bài gốc · tác giả | Trong app (SOUND_LIBRARY) |
|---|---|---|
| `nhac-bat-thien.mp3` | ["Singing Bowl-deep.wav" · zambolino](https://freesound.org/people/zambolino/sounds/699447/) | "Bát thiền sâu lắng" · 15 phút |
| `nhac-bat-tay-tang.mp3` | ["tibetan bowl / cuenco tibetano" · Atilio_Sanchez](https://freesound.org/people/Atilio_Sanchez/sounds/823227/) | "Bát Tây Tạng" · 12 phút |
| `nhac-tan-am.mp3` | ["432hz meditation tone ambience" · Sadiquecat](https://freesound.org/people/Sadiquecat/sounds/810260/) | "Tánh âm 432Hz" · 20 phút |
| `nhac-song-bien.mp3` | ["Gentle Ocean Waves – Calm Shore Ambience" · bassimat](https://freesound.org/people/bassimat/sounds/867642/) | "Sóng êm bờ vắng" · 20 phút |
| `nhac-truong-am.mp3` | ["Drone Loop" · kkenny101](https://freesound.org/people/kkenny101/sounds/867409/) | "Trường âm tĩnh lặng" · 25 phút |
| `nhac-chieu-som.mp3` | ["A beautiful morning concert by birds – 16.04.2017 – Haar, Germany" · danfloyd](https://freesound.org/people/danfloyd/sounds/839784/) | "Chim ca buổi sớm" · 10 phút |

Đã loại sau khi thử nghe (quang phổ cho thấy kém phù hợp): "Tibetan_Singing_Bowls_Improv"
(RutgerMuller — cụm gõ dồn ở đầu rồi lặng dài, không đều), "Calm ocean waves"
(SamsterBirdies — vệt tần cao bất thường chen vào), "quiet morning 01" (rucisko — toàn
nhiễu gió, có thể tiếng xe).

Cơ chế: `src/lib/audio.js` nạp mẫu bằng `ensureSample()` (fetch → decodeAudioData → cache),
`playMokugyo` phát file thật (fallback tổng hợp), các bài dài chạy qua `makeFile()` với
`AudioBufferSourceNode` lặp vô hạn; đăng ký bài ↔ file ở `AMBIENCE_FILES` (src/n2/data.js).
