// Kiểm tra cú pháp toàn bộ mã nguồn bằng oxc (bộ phân tích của Vite).
// Chạy: node scripts/check-syntax.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseSync } from 'rolldown/experimental';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const SKIP = new Set(['node_modules', 'dist', '.git', 'android', 'assets', 'public', '.worktrees', 'release', 'keystore', 'docs']);

const walk = (d) =>
  fs
    .readdirSync(d, { withFileTypes: true })
    .filter((e) => !SKIP.has(e.name))
    .flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));

let bad = 0;
let count = 0;
for (const file of walk(root).filter((f) => /\.(jsx?|mjs)$/.test(f))) {
  count++;
  const name = file.endsWith('.jsx') ? 'file.jsx' : 'file.js';
  try {
    const r = parseSync(name, fs.readFileSync(file, 'utf8'));
    for (const e of r.errors || []) {
      bad++;
      console.log('LỖI', path.relative(root, file), '—', e.message, '\n', (e.codeframe || '').split('\n').slice(1, 3).join('\n'));
    }
  } catch (e) {
    bad++;
    console.log('LỖI', path.relative(root, file), '—', String(e.message).slice(0, 200));
  }
}
console.log(`Đã kiểm tra ${count} file – ${bad ? `${bad} lỗi cú pháp` : 'cú pháp hợp lệ'}`);
process.exit(bad ? 1 : 0);
