# Tiếng mõ thật & 6 bài nhạc thiền (v2.5.0)

Toàn bộ âm thanh dưới đây lấy từ **freesound.org** với giấy phép **Creative Commons 0 (CC0 —
phát hành công cộng, không bắt buộc ghi công)**. Mỗi bản được kiểm tra bằng phân tích phổ
(spectrogram) trước khi dùng: một cú gõ duy nhất với mõ; không có tiếng người nói, xe cộ
hoặc nhiễu ghi âm với các bài nhạc.

## Nhạc nền video mở đầu — "nước chảy thanh tịnh" (v2.12.0, thay bản v2.5.2)

| File | Nguồn | Xử lý |
| --- | --- | --- |
| `public/video/mo-dau.mp4` (track audio) | ["Small Creek Runs over Sand Bank" · BenHarmSound](https://freesound.org/people/BenHarmSound/sounds/818504/) | Cắt 8–18 s, highpass 110 Hz + lowpass 7,5 kHz, RMS −29 dB nền suối chảy nhẹ suốt 0–9 s, fade-in 0,6 s, lắng 9→10 s; điểm nhấn tổng hợp khớp cảnh: plink giọt chạm nước ~2,98 s (−13,8 dB), chuông chùa mềm ~6,92 s lúc logo (−12,4 dB), hồi chuông khẽ ~8,35 s. Mux thẳng vào video (sync tuyệt đối). Bản nhạc cũ (v2.5.2/2.6.1) lưu `assets/mo-dau-nhac-cu-v261.mp4`; video gốc không nhạc `assets/mo-dau-goc-khong-nhac-moi.mp4` |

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

## 20 bài nhạc thiền Phật giáo không lời (v2.6.0 — sưu tầm CC0 freesound; v2.7.0 tách màn riêng)

**Màn "Nhạc thiền" riêng** (vào từ thẻ "Nhạc thiền" ở tab Tu tập, route `#/nhacthien`):
chạm bài nào nghe bài đó — KHÔNG phải phiên thiền đếm ngược như màn Thiền định (11 âm nền
riêng), nhạc phát lặp liền mạch, rời màn vẫn nghe tiếp, vào lại thấy bài đang phát + nút Dừng.
Toàn bộ **không có tiếng người nói/hát**, đã audition bằng spectrogram 2 cửa sổ/bài + cửa sổ
đúng đoạn cắt. Mỗi bài: đoạn 120 giây giữa bản gốc, mono 44,1 kHz, MP3 80 kbps (~1,17 MB/bài,
tổng ~23,4 MB), đỉnh −3 dB, vi-fade 12 ms hai mép.

| File | Tên hiển thị (VN) | Tên bản gốc · tác giả | Thể loại | Link nguồn |
|---|---|---|---|---|
| `nt-01.mp3` | Bát thiền ngân vang | Tibetan_Singing_Bowls_Improv.wav · RutgerMuller | Bát thiền | https://freesound.org/people/RutgerMuller/sounds/365416/ |
| `nt-02.mp3` | Bát đồng tĩnh tại | Singingbowl 108062.mp3 · smilecat77 | Bát thiền | https://freesound.org/people/smilecat77/sounds/475307/ |
| `nt-03.mp3` | Bát nhã thâm trầm | Tibetan Singing Bowl Frequencies Chiron and Solfeggio 963 Stretched · the_very_Real_Horst | Bát thiền | https://freesound.org/people/the_very_Real_Horst/sounds/413649/ |
| `nt-04.mp3` | Bát sóng an nhiên | Relaxation Sound.wav · Kevin_Manickam | Bát thiền | https://freesound.org/people/Kevin_Manickam/sounds/514386/ |
| `nt-05.mp3` | Chuông chùa quê hương | Cao Dai temple bell singing microcassette VIETNAM 030116.flac · TRP | Chuông | https://freesound.org/people/TRP/sounds/574663/ |
| `nt-06.mp3` | Chuông vang thiền thất | Ambient Bells in Reverberating Space · bassimat | Chuông | https://freesound.org/people/bassimat/sounds/840748/ |
| `nt-07.mp3` | Chuông gió vườn thiền | Tree Tone Wind Chimes Bells Drifting over a Soft Synthetic Breeze – Minor Scale · bassimat | Chuông | https://freesound.org/people/bassimat/sounds/867565/ |
| `nt-08.mp3` | Linh chuông trước gió | Large brass windchimes · Mr_Lamppost | Chuông | https://freesound.org/people/Mr_Lamppost/sounds/817531/ |
| `nt-09.mp3` | Tông trầm tĩnh lặng | Mantice Drone 01 – Loop · kkenny101 | Tông nền | https://freesound.org/people/kkenny101/sounds/883652/ |
| `nt-10.mp3` | Tông sâu thăm thẳm | Low Frequency Spectral Timbre Drone by MANTICE · bassimat | Tông nền | https://freesound.org/people/bassimat/sounds/856324/ |
| `nt-11.mp3` | Tông sen lưu chuyển | Lotus music.wav · nemaavla | Tông nền | https://freesound.org/people/nemaavla/sounds/507957/ |
| `nt-12.mp3` | Tông ngân tambura | Tambura_Eb_fat.aiff · Kaczinski | Tông nền | https://freesound.org/people/Kaczinski/sounds/506312/ |
| `nt-13.mp3` | Chuông chùa Zenkoji | zenkojibells_norm.wav · earthmonkey1 | Âm cảnh chùa | https://freesound.org/people/earthmonkey1/sounds/514135/ |
| `nt-14.mp3` | Chùa cổ vắng lặng | Temple atmosphere at the Bull Temple, Bangalore, India · miriam@thirdear.dk | Âm cảnh chùa | https://freesound.org/people/miriam@thirdear.dk/sounds/735400/ |
| `nt-15.mp3` | Chùa đồi sương phủ | Temple in dark hills.wav · szegvari | Âm cảnh chùa | https://freesound.org/people/szegvari/sounds/572328/ |
| `nt-16.mp3` | Gió rừng tre thiền | Forêt de Bambou // Bamboo forest · indieground | Âm cảnh chùa | https://freesound.org/people/indieground/sounds/404688/ |
| `nt-17.mp3` | Sáo trúc thiền định | Shakuhachi flute play · gonzooka | Nhạc cụ | https://freesound.org/people/gonzooka/sounds/486487/ |
| `nt-18.mp3` | Đàn tranh ngân dài | LOVELY CHINESE GUZHENG BOWED.wav · Pufermufin | Nhạc cụ | https://freesound.org/people/Pufermufin/sounds/396903/ |
| `nt-19.mp3` | Tiếng đàn Nhật Bản | Japan_Taishogoto_Amateur_Improvisation.wav · RutgerMuller | Nhạc cụ | https://freesound.org/people/RutgerMuller/sounds/365261/ |
| `nt-20.mp3` | Handpan tĩnh tâm | hang-drum-jam-small-room.wav · pravda23 | Nhạc cụ | https://freesound.org/people/pravda23/sounds/638437/ |

Ghi chú audition: mỗi bài đã soi spectrogram (2 cửa sổ/bài + 1 cửa sổ đúng đoạn 120 s sẽ cắt)
để loại tiếng người đọc kinh/hát, xe cộ, click số, gió ù trắng, kết cấu gãy đoạn và bản quá tĩnh.
Các bản ghi "PaulStretch/kéo dãn" là nhạc cụ xử lý thời gian, không chứa giọng hát.
