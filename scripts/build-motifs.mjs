// Lấy hai họa tiết từ chính ảnh mẫu giao diện (assets/mau/giao-dien-1.png) để dùng trong app:
//  - đài sen nhiều lớp cánh ở màn Thiền Định        → public/scenes/dai-sen-thien.webp (nền trong suốt)
//  - nền thẻ "Lời Phật Dạy Hôm Nay" (bỏ chữ, giữ đóa sen) → public/scenes/the-loi-phat-day.jpg
// Ảnh mẫu có độ phân giải thấp nên phóng to bằng lanczos + làm nét nhẹ (họa tiết mềm nên chấp nhận được).
// Chạy: node scripts/build-motifs.mjs
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import sharp from 'sharp';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const MAU = join(root, 'assets', 'mau', 'giao-dien-1.png');
const OUT = join(root, 'public', 'scenes');
const src = await readFile(MAU);
const m = await sharp(src).metadata();
if (m.width !== 1344 || m.height !== 756) throw new Error(`Kích thước ảnh mẫu không đúng (${m.width}x${m.height}), cần 1344x756`);
const raw = await sharp(src).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const MW = raw.info.width;
const px = (x, y) => {
  const i = (y * MW + x) * 3;
  return [raw.data[i], raw.data[i + 1], raw.data[i + 2]];
};
const clamp = (v) => Math.max(0, Math.min(255, v));

// ── 1. Đài sen thiền (điện thoại thứ 3 của ảnh mẫu, màn hình x 702..945) ──
// Đài sen rộng 212px, tâm ở (824, 368.5); đĩa trắng bên trong được app tự vẽ nên tô kín lại.
{
  const L = 716;
  const T = 260;
  const S = 216;
  const K = 680 / S;
  const { data, info } = await sharp(src).extract({ left: L, top: T, width: S, height: S }).resize(680, 680, { kernel: 'lanczos3' }).sharpen({ sigma: 0.6 }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const W = info.width;
  const at = (x, y) => {
    const i = (y * W + x) * info.channels;
    return [data[i], data[i + 1], data[i + 2]];
  };
  // màu nền quanh đài sen: trung vị của 4 góc
  const corner = [];
  for (const [cx, cy] of [[0, 0], [W - 14, 0], [0, W - 14], [W - 14, W - 14]]) for (let y = 0; y < 14; y++) for (let x = 0; x < 14; x++) corner.push(at(cx + x, cy + y));
  const bg = [0, 1, 2].map((c) => {
    const v = corner.map((p) => p[c]).sort((a, b) => a - b);
    return v[v.length >> 1];
  });
  const cx = (824 - L) * K;
  const cy = (368.5 - T) * K;
  const disc = 62 * K;
  const out = Buffer.alloc(W * W * 4);
  for (let y = 0; y < W; y++)
    for (let x = 0; x < W; x++) {
      const p = at(x, y);
      const inside = Math.hypot(x + 0.5 - cx, y + 0.5 - cy) < disc;
      let a = 1;
      let col = p;
      if (inside) col = [253, 252, 250];
      else {
        // tách nền: chênh lệch so với màu nền → độ trong suốt; màu được "trừ nền" để giữ đúng sắc độ họa tiết
        const d = p.map((v, c) => v - bg[c]);
        const L2 = Math.max(Math.abs(d[0]), Math.abs(d[1]), Math.abs(d[2]));
        a = Math.max(0, Math.min(1, (L2 - 1) / 8));
        if (a > 0.02) col = d.map((v, c) => clamp(bg[c] + v / a));
      }
      const o = (y * W + x) * 4;
      out[o] = Math.round(col[0]);
      out[o + 1] = Math.round(col[1]);
      out[o + 2] = Math.round(col[2]);
      out[o + 3] = Math.round(a * 255);
    }
  await sharp(out, { raw: { width: W, height: W, channels: 4 } }).webp({ quality: 92, alphaQuality: 100, effort: 6 }).toFile(join(OUT, 'dai-sen-thien.webp'));
  console.log('dai-sen-thien.webp 680x680 · nền ảnh mẫu', bg.join(','));
}

// ── 2. Nền thẻ "Lời Phật Dạy Hôm Nay" (điện thoại thứ 1, thẻ at (106, 289) 219×65px) ──
{
  const L = 106;
  const T = 289;
  const CW = 219;
  const CH = 65;
  const K = 3.2;
  const W = Math.round(CW * K);
  const H = Math.round(CH * K);
  // màu nền của thẻ theo chiều ngang: lấy ở hàng trên cùng (trên chữ, trên đóa sen), làm mượt
  const profile = [];
  for (let x = 0; x < CW; x++) {
    const s = [0, 0, 0];
    for (let dx = -4; dx <= 4; dx++) {
      const c = px(L + Math.max(0, Math.min(CW - 1, x + dx)), T + 1);
      for (let k = 0; k < 3; k++) s[k] += c[k];
    }
    profile.push(s.map((v) => v / 9));
  }
  const bgAt = (x) => {
    const f = Math.max(0, Math.min(CW - 1, x / K));
    const i = Math.floor(f);
    const t = f - i;
    return profile[i].map((v, k) => v * (1 - t) + profile[Math.min(CW - 1, i + 1)][k] * t);
  };
  // phần phải của thẻ (đóa sen + nụ + lá bồ đề): giữ nguyên, mép trái tan dần vào nền
  const PL = 141; // cột bắt đầu phần họa tiết (tính từ mép trái thẻ)
  const pieceW = CW - PL;
  const piece = await sharp(src).extract({ left: L + PL, top: T, width: pieceW, height: CH }).resize(pieceW * 4, CH * 4, { kernel: 'lanczos3' }).sharpen({ sigma: 0.6 }).resize(Math.round(pieceW * K), H, { kernel: 'lanczos3' }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const pw = piece.info.width;
  const bg = Buffer.alloc(W * H * 3);
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      const c = bgAt(x);
      const o = (y * W + x) * 3;
      bg[o] = c[0];
      bg[o + 1] = c[1];
      bg[o + 2] = c[2];
    }
  const comp = Buffer.alloc(W * H * 4);
  const left = W - pw;
  const fade = Math.round(14 * K);
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      const o = (y * W + x) * 4;
      let c = [bg[(y * W + x) * 3], bg[(y * W + x) * 3 + 1], bg[(y * W + x) * 3 + 2]];
      if (x >= left) {
        const t = Math.max(0, Math.min(1, (x - left) / fade));
        const i = (y * pw + x - left) * 3;
        const p = [piece.data[i], piece.data[i + 1], piece.data[i + 2]];
        const g = bgAt(PL * K + (x - left));
        c = g.map((v, k) => v * (1 - t) + p[k] * t);
      }
      comp[o] = Math.round(c[0]);
      comp[o + 1] = Math.round(c[1]);
      comp[o + 2] = Math.round(c[2]);
      comp[o + 3] = 255;
    }
  await sharp(comp, { raw: { width: W, height: H, channels: 4 } }).jpeg({ quality: 90, mozjpeg: true }).toFile(join(OUT, 'the-loi-phat-day.jpg'));
  await writeFile(join(root, 'assets', 'mau', 'the-loi-phat-day.mau.json'), JSON.stringify({ left: profile[2].map((v) => Math.round(v)), mid: profile[110].map((v) => Math.round(v)), right: profile[CW - 3].map((v) => Math.round(v)) }, null, 2));
  console.log(`the-loi-phat-day.jpg ${W}x${H}`);
}
