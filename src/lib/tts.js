// Đọc kinh bằng giọng đọc của hệ thống (Web Speech API – tương đương flutter_tts trong bản N2).
// Máy không có giọng tiếng Việt → đọc theo nhịp giả thời gian (chỉ chạy chữ + cuộn từng câu).
const hasTts = () => typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';

let voices = [];
let prefRate = 0.45; // 0.3–0.8 (cài đặt ở Cá nhân)
let prefVoice = 'nu'; // 'nam' | 'nu'

/** Áp dụng tốc độ đọc và giọng (Nam/Nữ) đã chọn trong Cá nhân. */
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

/** Đọc một câu; Promise kết thúc khi đọc xong (hoặc bị dừng). */
export function speak(text) {
  const plain = String(text || '').trim();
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
    u.rate = 0.55 + ((Math.max(0.3, Math.min(0.8, prefRate)) - 0.3) / 0.5) * 0.6;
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
