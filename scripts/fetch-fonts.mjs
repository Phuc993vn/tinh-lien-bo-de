// Tải font (giấy phép SIL Open Font License 1.1) về project để ứng dụng chạy offline
// trên Android và không phụ thuộc CDN. Chạy: node scripts/fetch-fonts.mjs
import { mkdir, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = join(root, 'public', 'fonts');
await mkdir(outDir, { recursive: true });

const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36';

const families = [
  { css: 'Be+Vietnam+Pro:wght@400;500;600;700', slug: 'be-vietnam-pro', name: 'Be Vietnam Pro' },
  { css: 'Playfair+Display:wght@500;600;700', slug: 'playfair-display', name: 'Playfair Display' },
  { css: 'Noto+Serif:wght@400;500;600;700', slug: 'noto-serif', name: 'Noto Serif' },
];

const keep = new Set(['vietnamese', 'latin']);
let cssOut = `/* Font nhúng cục bộ - giấy phép SIL OFL 1.1 (Google Fonts) */\n`;

for (const fam of families) {
  const url = `https://fonts.googleapis.com/css2?family=${fam.css}&display=swap`;
  const css = await (await fetch(url, { headers: { 'User-Agent': UA } })).text();
  const blocks = css.split('/*').slice(1);
  for (const block of blocks) {
    const subset = block.slice(0, block.indexOf('*/')).trim();
    if (!keep.has(subset)) continue;
    const weight = /font-weight:\s*(\d+)/.exec(block)?.[1];
    const style = /font-style:\s*(\w+)/.exec(block)?.[1] ?? 'normal';
    const src = /url\((https:[^)]+\.woff2)\)/.exec(block)?.[1];
    const range = /unicode-range:\s*([^;]+);/.exec(block)?.[1];
    if (!weight || !src) continue;
    const file = `${fam.slug}-${weight}${style === 'italic' ? '-italic' : ''}-${subset}.woff2`;
    const buf = Buffer.from(await (await fetch(src)).arrayBuffer());
    await writeFile(join(outDir, file), buf);
    cssOut += `@font-face {\n  font-family: '${fam.name}';\n  font-style: ${style};\n  font-weight: ${weight};\n  font-display: swap;\n  src: url('./${file}') format('woff2');\n  unicode-range: ${range};\n}\n`;
    console.log('saved', file, buf.length);
  }
}

await writeFile(join(outDir, 'fonts.css'), cssOut);
await writeFile(
  join(outDir, 'LICENSE.txt'),
  'Be Vietnam Pro, Playfair Display, Noto Serif\nNguon: https://fonts.google.com\nGiay phep: SIL Open Font License 1.1 - https://openfontlicense.org\n'
);
console.log('done');
