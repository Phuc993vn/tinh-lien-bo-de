// Đọc kinh bằng 2 nguồn giọng (v2.19.0):
// 1) "AI · Nữ (Google)" — audio MP3 sinh sẵn cho 26 bài kinh, đặt tại public/audio/kinh/<id>/<chương>-<câu>.mp3
//    (khớp từng câu kệ để highlight); đọc mượt kể cả máy không có giọng tiếng Việt.
// 2) Giọng đọc của hệ thống (Web Speech API – tương đương flutter_tts trong bản N2).
// Máy không có giọng tiếng Việt → đọc theo nhịp giả thời gian (chỉ chạy chữ + cuộn từng câu).
const hasTts = () => typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';

let voices = [];
let prefRate = 0.45; // 0.3–0.8 (cài đặt ở Cá nhân)
let prefVoice = 'ai'; // 'ai' | 'nam' | 'nu' (audio AI chỉ dùng khi caller truyền audioUrl)

/** Áp dụng tốc độ đọc và giọng (AI/Nam/Nữ) đã chọn trong Cá nhân. */
export function setReaderRate(rate, voice) {
  if (typeof rate === 'number') prefRate = rate;
  if (voice) prefVoice = voice;
}
let current = null; // { cancel }

const loadVoices = () => {
  if (!hasTts()) return;
  voices = window.speechSynthesis.getVoices() || [];
};
loadVoices();
if (hasTts()) window.speechSynthesis.addEventListener?.('voiceschanged', loadVoices);

/** Có giọng đọc tiếng Việt trên máy này không. */
export const ttsAvailable = () => hasTts() && voices.some((v) => /^vi([-_]|$)/i.test(v.lang));

/** Giọng đó là giọng nam hay không (theo tên giọng – nếu tên cho biết). */
const isMaleVoice = (v) => /\bmale\b|\bAn\b(?!h)|đàn ông|nam giới/i.test(v.name) && !/việt nam/i.test(v.name);

/** Giọng tiếng Việt ưu tiên (Google trước, cùng giới tính với lựa chọn ở Cá nhân nếu đoán được). */
const pickVoice = () => {
  const vi = voices.filter((v) => /^vi([-_]|$)/i.test(v.lang));
  const wantMale = prefVoice === 'nam';
  const gender = vi.filter((v) => isMaleVoice(v) === wantMale);
  return gender.find((v) => /google/i.test(v.name)) || gender[0] || vi.find((v) => /google/i.test(v.name)) || vi[0] || null;
};

/** Tốc độ đọc từ cài đặt (0.3–0.8) → hệ số 0.55–1.15, dùng cho cả Web Speech và playbackRate audio AI. */
const rateFor = () => 0.55 + ((Math.max(0.3, Math.min(0.8, prefRate)) - 0.3) / 0.5) * 0.6;

/** Đọc một câu bằng giọng hệ thống; Promise kết thúc khi đọc xong (hoặc bị dừng). */
function deviceSpeak(plain) {
  if (!hasTts() || !ttsAvailable()) {
    // nhịp giả thời gian: đủ lâu để kịp đọc theo chữ
    const ms = Math.max(2400, Math.min(9500, 2000 + plain.length * 62));
    return new Promise((resolve) => {
      const t = setTimeout(resolve, ms);
      current = { cancel: () => { clearTimeout(t); resolve(); } };
    });
  }
  return new Promise((resolve) => {
    const u = new SpeechSynthesisUtterance(plain);
    const v = pickVoice();
    if (v) u.voice = v;
    u.lang = v?.lang || 'vi-VN';
    u.rate = rateFor();
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      current = null;
      resolve();
    };
    u.onend = finish;
    u.onerror = finish;
    current = { cancel: () => { try { window.speechSynthesis.cancel(); } catch { /* bỏ qua */ } finish(); } };
    // một số trình duyệt kết thúc sự kiện sớm → lưới an toàn theo độ dài chữ
    const guard = setTimeout(finish, 1200 + plain.length * 330);
    u.__guard = guard;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  });
}

/** Đọc một câu; nếu có `audioUrl` (giọng AI sinh sẵn) thì phát audio — lỗi/mất mạng tự động về giọng hệ thống. */
export function speak(text, opts = {}) {
  const plain = String(text || '').trim();
  if (!plain) return Promise.resolve();
  if (opts.audioUrl && typeof Audio !== 'undefined') {
    return new Promise((resolve) => {
      let settled = false;
      const audio = new Audio(opts.audioUrl);
      audio.preload = 'auto';
      audio.playbackRate = rateFor();
      let timeout = 0;
      const stop = () => { clearTimeout(timeout); try { audio.pause(); } catch { /* bỏ qua */ } };
      const finish = () => { if (!settled) { settled = true; current = null; stop(); resolve(); } };
      const fallback = () => { if (!settled) { settled = true; current = null; stop(); deviceSpeak(plain).then(resolve); } };
      audio.onended = finish;
      audio.onerror = fallback;
      // mạng quá chậm không tải nổi trong 9s → về giọng hệ thống
      timeout = setTimeout(() => { if (audio.readyState < 2) fallback(); }, 9000);
      current = { cancel: finish };
      audio.play().catch(fallback);
    });
  }
  return deviceSpeak(plain);
}

/** Dừng hẳn giọng đọc đang phát. */
export function stopSpeaking() {
  current?.cancel();
  current = null;
  if (hasTts()) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      /* bỏ qua */
    }
  }
}
