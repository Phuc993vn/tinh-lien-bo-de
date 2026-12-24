// Chép ảnh minh họa của bộ giao diện N2 (project Flutter "Tịnh Liên Bồ Đề N2") vào app,
// đổi sang WebP cho nhẹ. Ảnh gốc do dự án N2 tách từ mockup (assets/illus) và sinh bằng AI (assets/illus/gen).
//   node scripts/import-n2-assets.mjs ["F:/Workspace/App Chùa/appn2"]
// (đường dẫn mặc định lấy từ biến môi trường N2_SRC; bỏ qua ảnh đã chép rồi)
import { copyFile, mkdir, readdir, stat, unlink } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import sharp from 'sharp';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const SRC = process.argv[2] || process.env.N2_SRC || 'F:/Workspace/App Chùa/appn2';
const OUT = join(root, 'public', 'n2', 'illus');

const newer = async (a, b) => {
  try {
    return (await stat(a)).mtimeMs > (await stat(b)).mtimeMs + 1000;
  } catch {
    return true;
  }
};

const convert = async (from, to) => {
  if (!(await newer(from, to))) return 0;
  await mkdir(dirname(to), { recursive: true });
  const tmp = `${to}.tmp.png`;
  await copyFile(from, tmp);
  await sharp(tmp).webp({ quality: 90, alphaQuality: 100, effort: 6 }).toFile(to);
  await unlink(tmp);
  return 1;
};

let n = 0;
let total = 0;
// banyan_real từ 2026-12-24 là ảnh CÂY ĐA do app tự tạo (Gemini, xem assets/gemini/cay-da-prompt.txt)
// thay cho ảnh "cô gái cầm sen" của N2 — KHÔNG chép đè từ nguồn N2 nữa.
const KEEP_APP_OWNED = new Set(['banyan_real.png']);
for (const sub of ['', 'gen']) {
  const dir = join(SRC, 'assets', 'illus', sub);
  for (const f of await readdir(dir)) {
    if (!f.endsWith('.png') || KEEP_APP_OWNED.has(f)) continue;
    total++;
    n += await convert(join(dir, f), join(OUT, sub, f.replace(/\.png$/, '.webp')));
  }
}

// Từ v2.1.0: 15 tượng dát vàng là mô hình 3D (Meshy, nén meshopt — public/models/*.glb);
// ảnh xem trước 420×420 được render bằng scripts/render-thumbs.mjs, KHÔNG còn dùng ảnh 2D của N2.
console.log(`Đã chép ${n}/${total} ảnh minh họa N2 vào public/n2/illus (WebP; tượng 3D → xem scripts/render-thumbs.mjs)`);
