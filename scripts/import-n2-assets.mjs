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
for (const sub of ['', 'gen']) {
  const dir = join(SRC, 'assets', 'illus', sub);
  for (const f of await readdir(dir)) {
    if (!f.endsWith('.png')) continue;
    total++;
    n += await convert(join(dir, f), join(OUT, sub, f.replace(/\.png$/, '.webp')));
  }
}

// Ảnh tôn tượng (màn "Chọn tượng dát vàng" + bảng chọn của Mẫu 3) – ảnh gốc trong assets/img của project N2.
// KHÔNG cắt: xuất tối đa 420px giữ nguyên khung (BoBoxFit.contain trong Dart), đủ nét cho thẻ lưới 114dp.
const BUDHA = ['amida', 'anan', 'chuande', 'dainhat', 'daithechi', 'datma', 'diatang', 'dilac', 'duocsu', 'kimcangthu', 'macadiep', 'phohien', 'quanam', 'quantheam', 'tara', 'thichca', 'vanthu', 'vida'];
const THUMBS = [
  ['phat_ngoi_da', 'assets/img/gilding/buddha.jpg'],
  ['tuongvang1', 'assets/img/gilding/buddha.jpg'],
  ...BUDHA.map((b) => [b, `assets/img/budha/buddha_${b}.png`]),
];
const TOUT = join(root, 'public', 'n2', 'statues');
for (const [id, rel] of THUMBS) {
  total++;
  const from = join(SRC, rel);
  const to = join(TOUT, `${id}.webp`);
  if (await newer(from, to)) {
    await mkdir(TOUT, { recursive: true });
    await sharp(from).resize(420, 420, { fit: 'inside', withoutEnlargement: true }).webp({ quality: 84 }).toFile(to);
    n++;
  }
}
console.log(`Đã chép ${n}/${total} ảnh minh họa N2 vào public/n2/illus (WebP)`);
