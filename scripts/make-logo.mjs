// Sinh mọi ảnh logo từ logo gốc người dùng cung cấp: assets/logo-nguon.png (nền đen).
//  - public/logo/emblem.png        : huy hiệu tròn sen (nền trong suốt) – dùng ở Header
//  - public/logo/logo-full.png     : toàn bộ logo (nền trong suốt)
//  - public/logo/splash.jpg        : màn hình chờ (nền đen như thiết kế logo)
//  - assets/icon-* , foreground/background, splash(.png) cho capacitor-assets
//  - public/icons/*.png            : icon web
// Chạy: node scripts/make-logo.mjs
import sharp from 'sharp';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const SRC = join(root, 'assets', 'logo-nguon.png');
await mkdir(join(root, 'public', 'logo'), { recursive: true });
await mkdir(join(root, 'public', 'icons'), { recursive: true });
await mkdir(join(root, 'assets'), { recursive: true });

const { data, info } = await sharp(SRC).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const W = info.width;
const H = info.height;
const px = (x, y, c) => data[(y * W + x) * 3 + c];

// 1. Hộp bao của huy hiệu (phần sáng phía trên chữ) – dùng histogram dòng/cột để bỏ nhiễu lấp lánh
const bright = new Uint8Array(W * H);
const rows = new Uint16Array(H);
const cols = new Uint16Array(W);
for (let y = 0; y < H * 0.82; y++) {
  for (let x = 0; x < W; x++) {
    const l = Math.max(px(x, y, 0), px(x, y, 1), px(x, y, 2));
    if (l > 90) {
      bright[y * W + x] = 1;
      rows[y]++;
      cols[x]++;
    }
  }
}
// lấy dải liền mạch dài nhất (bỏ nhiễu rải rác)
const longest = (arr, min) => {
  let best = [0, 0];
  let start = -1;
  for (let i = 0; i <= arr.length; i++) {
    const ok = i < arr.length && arr[i] > min;
    if (ok && start < 0) start = i;
    if (!ok && start >= 0) {
      if (i - 1 - start > best[1] - best[0]) best = [start, i - 1];
      start = -1;
    }
  }
  return best;
};
// ngắt dải tại các khoảng trống > 8px
const rowRun = longest(rows.map((v, i) => (v > 40 ? 999 : 0)), 0);
const colRun = longest(cols.map((v) => (v > 40 ? 999 : 0)), 0);
const minX = colRun[0];
const maxX = colRun[1];
const minY = rowRun[0];
const maxY = rowRun[1];
const cx = (minX + maxX) / 2;
const cy = (minY + maxY) / 2;
const R = Math.max(maxX - minX, maxY - minY) / 2 + 8;
console.log('huy hiệu: tâm', cx, cy, 'bán kính', R);

// 2. Tách nền đen: alpha theo độ sáng, bỏ nhiễu lấp lánh ngoài huy hiệu và ngoài vùng chữ
const out = Buffer.alloc(W * H * 4);
const textTop = maxY + 12;
for (let y = 0; y < H; y++) {
  for (let x = 0; x < W; x++) {
    const r = px(x, y, 0);
    const g = px(x, y, 1);
    const b = px(x, y, 2);
    const l = Math.max(r, g, b);
    let a = Math.min(1, Math.max(0, (l - 16) / 48));
    const inEmblem = Math.hypot(x - cx, y - cy) <= R;
    const inText = y >= textTop && y <= H * 0.955 && x > W * 0.16 && x < W * 0.93;
    if (!inEmblem && !inText) a = 0;
    // gạn nhiễu: điểm sáng bị bao quanh bởi nền tối thì bỏ
    if (a > 0 && a < 0.98 && l < 110 && !inEmblem) a *= 0.15;
    const k = Math.max(l, 1) / 255;
    const i = (y * W + x) * 4;
    out[i] = Math.min(255, Math.round(r / k));
    out[i + 1] = Math.min(255, Math.round(g / k));
    out[i + 2] = Math.min(255, Math.round(b / k));
    out[i + 3] = Math.round(a * 255);
  }
}
const full = sharp(out, { raw: { width: W, height: H, channels: 4 } });
await full.clone().png().toFile(join(root, 'public', 'logo', 'logo-full.png'));

// 3. Huy hiệu canh giữa trong khung vuông
const box = Math.ceil(R * 2);
const emblemRaw = await full
  .clone()
  .extract({ left: Math.round(cx - box / 2), top: Math.round(cy - box / 2), width: box, height: box })
  .png()
  .toBuffer();
const emblem = (size) => sharp(emblemRaw).resize(size, size).png().toBuffer();
const emblemBuf = await emblem(1024);
await writeFile(join(root, 'public', 'logo', 'emblem.png'), await emblem(360));

// 4. Icon ứng dụng: huy hiệu trên nền đen (như thiết kế logo)
const BG = '#070605';
const flat = (size, color) => sharp({ create: { width: size, height: size, channels: 3, background: color } }).png().toBuffer();
const icon = async (emblemSize) =>
  sharp(await flat(1024, BG))
    .composite([{ input: await emblem(emblemSize), gravity: 'centre' }])
    .png()
    .toBuffer();
const iconBig = await icon(944); // icon tràn mép
const iconMask = await icon(620); // icon maskable (vòng an toàn 66%)
const iconFg = await sharp({ create: { width: 1024, height: 1024, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
  .composite([{ input: await emblem(600), gravity: 'centre' }])
  .png()
  .toBuffer();

await writeFile(join(root, 'assets', 'icon-only.png'), iconBig);
await writeFile(join(root, 'assets', 'icon-maskable.png'), iconMask);
await writeFile(join(root, 'assets', 'icon-foreground.png'), iconFg);
await writeFile(join(root, 'assets', 'icon-background.png'), await flat(64, BG));
await writeFile(join(root, 'assets', 'foreground.png'), iconFg);
await writeFile(join(root, 'assets', 'background.png'), await flat(64, BG));

// 5. Màn hình chờ gốc của Android: nền đen + logo
const splash = await sharp(await flat(2732, BG))
  .composite([{ input: await sharp(join(root, 'public', 'logo', 'logo-full.png')).resize(2000, 2000).png().toBuffer(), gravity: 'centre' }])
  .png()
  .toBuffer();
await writeFile(join(root, 'assets', 'splash.png'), splash);
await writeFile(join(root, 'assets', 'splash-dark.png'), splash);
// Ảnh chờ cho web: dùng nguyên logo gốc (nền đen) ở khung đầy đủ
await sharp(SRC).flatten({ background: BG }).jpeg({ quality: 88 }).toFile(join(root, 'public', 'logo', 'splash.jpg'));

// 6. Icon web
const rounded = (size, r) => Buffer.from(`<svg width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="${r}"/></svg>`);
await writeFile(join(root, 'public', 'icons', 'icon-512.png'), await sharp(iconBig).resize(512, 512).composite([{ input: rounded(512, 116), blend: 'dest-in' }]).png().toBuffer());
await writeFile(join(root, 'public', 'icons', 'icon-192.png'), await sharp(iconBig).resize(192, 192).composite([{ input: rounded(192, 44), blend: 'dest-in' }]).png().toBuffer());
await writeFile(join(root, 'public', 'icons', 'icon-maskable-512.png'), await sharp(iconMask).resize(512, 512).png().toBuffer());
await writeFile(join(root, 'public', 'icons', 'apple-touch-icon.png'), await sharp(iconBig).resize(180, 180).png().toBuffer());

// 7. favicon SVG bọc ảnh
await writeFile(
  join(root, 'public', 'icon.svg'),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="${BG}"/><image href="./logo/emblem.png" x="5" y="5" width="54" height="54"/></svg>\n`
);
console.log('Đã sinh logo, icon, màn hình chờ.');
