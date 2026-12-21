// Nén ảnh màn hình chờ Android: capacitor-assets sinh ra các file splash.png rất nặng (nền đen + logo).
// Chuyển thành JPEG (cùng tên, cùng thư mục) để APK nhẹ hơn. Chạy sau `npx capacitor-assets generate`:
//   npm run assets
import { readdir, readFile, rm, writeFile, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import sharp from 'sharp';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const res = join(root, 'android', 'app', 'src', 'main', 'res');
let before = 0;
let after = 0;
let count = 0;

for (const dir of await readdir(res)) {
  if (!dir.startsWith('drawable')) continue;
  const png = join(res, dir, 'splash.png');
  let info;
  try {
    info = await stat(png);
  } catch {
    continue;
  }
  const buf = await sharp(await readFile(png)).jpeg({ quality: 84, mozjpeg: true }).toBuffer();
  await writeFile(join(res, dir, 'splash.jpg'), buf);
  await rm(png);
  before += info.size;
  after += buf.length;
  count++;
}
console.log(`Đã nén ${count} ảnh màn hình chờ: ${(before / 1048576).toFixed(1)} MB → ${(after / 1048576).toFixed(1)} MB`);
