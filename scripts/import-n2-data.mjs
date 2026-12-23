// Lấy dữ liệu cần cho màn Lịch âm từ project N2 (dữ liệu app gốc Om Mani của người dùng):
//  - lễ/vía Phật giáo (assets/data/events.json)      → src/data/events.js
//  - lời hay theo ngày (assets/data/lich_content.json) → src/data/wisdom.js
//  - ảnh Phật luân chuyển theo ngày (assets/img/budha)  → public/n2/daily/*.webp (đổi sang WebP cho nhẹ)
// Chạy: node scripts/import-n2-data.mjs ["F:/Workspace/App Chùa/appn2"]
import { mkdir, readFile, stat, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import sharp from 'sharp';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const SRC = process.argv[2] || process.env.N2_SRC || 'F:/Workspace/App Chùa/appn2';
const DATA = join(SRC, 'assets', 'data');
const OUT_IMG = join(root, 'public', 'n2', 'daily');
const newer = async (a, b) => {
  try {
    return (await stat(a)).mtimeMs > (await stat(b)).mtimeMs + 1000;
  } catch {
    return true;
  }
};

// ── 1. Lễ / vía ──
const events = JSON.parse(await readFile(join(DATA, 'events.json'), 'utf8'));
const list = [];
for (const e of events) {
  const [dd, mm] = String(e.date || '').split('/').map((x) => Number.parseInt(x, 10));
  if (!dd || !mm) continue;
  list.push({
    day: dd,
    month: mm,
    lunar: Number(e.is_lunar) === 1,
    name: String(e.event_name?.vi || '').trim(),
    quote: String(e.home_quote?.vi || '')
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean),
  });
}
await writeFile(
  join(root, 'src', 'data', 'events.js'),
  `// Lễ / vía Phật giáo trong năm (64 ngày âm lịch, ${list.length - list.filter((x) => x.lunar).length} ngày dương lịch) –\n// lấy từ dữ liệu app gốc Om Mani (trong project N2, assets/data/events.json); sinh lại bằng scripts/import-n2-data.mjs.\nexport const EVENTS = ${JSON.stringify(list)};\n`
);

// ── 2. Lời hay theo ngày + ảnh Phật trong ngày ──
const lc = JSON.parse(await readFile(join(DATA, 'lich_content.json'), 'utf8'));
const wisdom = (lc.dailyWisdom || []).map((w) => ({ id: w.id, text: String(w.text || ''), source: String(w.source || '') }));
const BUDHA = ['thichca', 'quanam', 'diatang', 'amida', 'phohien', 'vanthu', 'dilac', 'datma', 'duocsu', 'chuande', 'anan', 'kimcangthu', 'macadiep', 'quantheam', 'tara', 'vida', 'dainhat', 'daithechi'];
// ảnh bundled của app gốc (bỏ 5 ảnh Wikimedia – cần ghi nguồn theo giấy phép riêng)
const images = [];
await mkdir(OUT_IMG, { recursive: true });
for (const name of BUDHA) {
  const from = join(SRC, 'assets', 'img', 'budha', `buddha_${name}.png`);
  if (!existsSync(from)) continue;
  const to = join(OUT_IMG, `buddha_${name}.webp`);
  if (await newer(from, to)) await sharp(from).resize(780, 780, { fit: 'cover' }).webp({ quality: 74 }).toFile(to);
  images.push(`n2/daily/buddha_${name}.webp`);
}
await writeFile(
  join(root, 'src', 'data', 'wisdom.js'),
  `// Lời hay theo ngày (ca dao – tục ngữ – lời Phật dạy) và ảnh Phật luân chuyển theo ngày –\n// lấy từ dữ liệu app gốc Om Mani (trong project N2, assets/data/lich_content.json); sinh lại bằng scripts/import-n2-data.mjs.\nexport const DAILY_WISDOM = ${JSON.stringify(wisdom)};\n\n/** Ảnh Phật trong ngày (đường dẫn trong public/), luân chuyển theo ngày trong năm. */\nexport const DAILY_IMAGES = ${JSON.stringify(images)};\n`
);
console.log(`Đã lấy ${list.length} lễ/vía, ${wisdom.length} lời hay, ${images.length} ảnh Phật trong ngày`);
