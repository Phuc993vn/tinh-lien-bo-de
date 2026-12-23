// Tải font của bộ giao diện N2 (Be Vietnam Pro, Cormorant Garamond – giấy phép SIL Open Font License 1.1)
// về project dạng woff2 để chạy offline trên Android. Nếu không có mạng, script chép file TTF đi kèm
// trong project N2 (chậm hơn một chút nhưng không cần mạng).
//   node scripts/fetch-fonts-n2.mjs ["F:/Workspace/App Chùa/appn2"]
import { copyFile, mkdir, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const N2 = process.argv[2] || process.env.N2_SRC || 'F:/Workspace/App Chùa/appn2';
const outDir = join(root, 'public', 'fonts-n2');
await mkdir(outDir, { recursive: true });

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36';
const families = [
  { css: 'Be+Vietnam+Pro:wght@400;500;600;700;800', slug: 'be-vietnam-pro', name: 'Be Vietnam Pro', ttf: { 400: 'Regular', 500: 'Medium', 600: 'SemiBold', 700: 'Bold', 800: 'ExtraBold' } },
  { css: 'Cormorant+Garamond:ital,wght@0,400;1,400', slug: 'cormorant-garamond', name: 'Cormorant Garamond', ttf: { '400': 'Regular', '400i': 'Italic' } },
];
const keep = new Set(['vietnamese', 'latin']);

const fromNetwork = async () => {
  let cssOut = `/* Font bộ giao diện N2 - giấy phép SIL OFL 1.1 (Google Fonts) */\n`;
  for (const fam of families) {
    const url = `https://fonts.googleapis.com/css2?family=${fam.css}&display=swap`;
    const css = await (await fetch(url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(20000) })).text();
    let n = 0;
    for (const block of css.split('/*').slice(1)) {
      const subset = block.slice(0, block.indexOf('*/')).trim();
      if (!keep.has(subset)) continue;
      const weight = /font-weight:\s*(\d+)/.exec(block)?.[1];
      const style = /font-style:\s*(\w+)/.exec(block)?.[1] ?? 'normal';
      const src = /url\((https:[^)]+\.woff2)\)/.exec(block)?.[1];
      const range = /unicode-range:\s*([^;]+);/.exec(block)?.[1];
      if (!weight || !src) continue;
      const file = `${fam.slug}-${weight}${style === 'italic' ? '-italic' : ''}-${subset}.woff2`;
      const buf = Buffer.from(await (await fetch(src, { signal: AbortSignal.timeout(20000) })).arrayBuffer());
      if (buf.length < 500) throw new Error('font rỗng');
      await writeFile(join(outDir, file), buf);
      cssOut += `@font-face {\n  font-family: '${fam.name}';\n  font-style: ${style};\n  font-weight: ${weight};\n  font-display: swap;\n  src: url('./${file}') format('woff2');\n  unicode-range: ${range};\n}\n`;
      n++;
    }
    console.log(fam.name, '→', n, 'file woff2');
  }
  await writeFile(join(outDir, 'fonts.css'), cssOut);
};

const fromLocal = async () => {
  let cssOut = `/* Font bộ giao diện N2 (file TTF chép từ project N2) - giấy phép SIL OFL 1.1 */\n`;
  for (const fam of families) {
    for (const [weight, file] of Object.entries(fam.ttf)) {
      const italic = String(weight).endsWith('i');
      const w = Number(String(weight).replace('i', ''));
      const src = join(N2, 'assets', 'fonts', `${fam.name.replace(/ /g, '')}-${file}.ttf`);
      if (!existsSync(src)) throw new Error(`Không thấy font ${src}`);
      const out = `${fam.slug}-${w}${italic ? '-italic' : ''}.ttf`;
      await copyFile(src, join(outDir, out));
      cssOut += `@font-face {\n  font-family: '${fam.name}';\n  font-style: ${italic ? 'italic' : 'normal'};\n  font-weight: ${w};\n  font-display: swap;\n  src: url('./${out}') format('truetype');\n}\n`;
    }
  }
  await writeFile(join(outDir, 'fonts.css'), cssOut);
};

try {
  await fromNetwork();
  console.log('Đã tải font từ Google Fonts vào public/fonts-n2');
} catch (e) {
  console.log('Không tải được từ Google Fonts (' + String(e.message).slice(0, 80) + ') → chép TTF từ project N2');
  await fromLocal();
  console.log('Đã chép TTF vào public/fonts-n2');
}
