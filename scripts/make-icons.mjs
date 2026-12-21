// Sinh icon ứng dụng & màn hình chờ (PNG) từ logo vector public/icon.svg.
// Chạy: node scripts/make-icons.mjs   (cần Chrome hoặc Edge trên máy)
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';
import { chromium } from 'playwright-core';
import sharp from 'sharp';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
await mkdir(join(root, 'assets'), { recursive: true });
await mkdir(join(root, 'public', 'icons'), { recursive: true });

const source = await readFile(join(root, 'public', 'icon.svg'), 'utf8');
const defs = /<defs>([\s\S]*?)<\/defs>/.exec(source)[1];
const lotus = /<g transform="translate\(6\.4 6\.2\) scale\(0\.9\)">([\s\S]*?)<\/g>\s*<\/svg>/.exec(source)[1];

const wrap = (size, inner) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 1024 1024"><defs>${defs}</defs>${inner}</svg>`;
const ring = (r, sw = 14, extra = false) =>
  `<circle cx="512" cy="512" r="${r}" fill="none" stroke="#C8A252" stroke-width="${sw}" stroke-opacity="0.9"/>${
    extra ? `<circle cx="512" cy="512" r="${r + 34}" fill="none" stroke="#C8A252" stroke-width="5" stroke-opacity="0.4"/>` : ''
  }`;
const flower = (scale) => `<g transform="translate(${512 - 32 * scale} ${512 - 32 * scale}) scale(${scale})"><g transform="translate(6.4 6.2) scale(0.9)">${lotus}</g></g>`;

const candidates = [
  ['chrome', 'C:/Program Files/Google/Chrome/Application/chrome.exe'],
  ['msedge', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'],
  ['msedge', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe'],
];
const browserPath = candidates.find(([, p]) => existsSync(p))?.[1];
if (!browserPath) throw new Error('Không tìm thấy Chrome/Edge để kết xuất icon.');
const browser = await chromium.launch({ executablePath: browserPath, headless: true });

async function raster(svg, size, transparent = false) {
  const page = await browser.newPage({ viewport: { width: size, height: size }, deviceScaleFactor: 1 });
  await page.setContent(
    `<html><body style="margin:0;background:${transparent ? 'transparent' : '#fff'}">${svg.replace(`width="${1024}" height="${1024}"`, `width="${size}" height="${size}"`)}</body></html>`
  );
  const buf = await page.screenshot({ omitBackground: transparent });
  await page.close();
  return buf;
}

async function splash(dark) {
  const fonts = (await readFile(join(root, 'public', 'fonts', 'fonts.css'), 'utf8')).replaceAll("'./", `'${pathToFileURL(join(root, 'public', 'fonts')).href}/`);
  const bg = dark ? '#1a1715' : '#faf6f0';
  const fg = dark ? '#f3ebdd' : '#4a3b32';
  const svg = wrap(1024, `<g transform="translate(0 -182)">${ring(300, 16)}${flower(9.7)}</g>`);
  const page = await browser.newPage({ viewport: { width: 1024, height: 1024 }, deviceScaleFactor: 1 });
  await page.setContent(
    `<html><head><style>${fonts} body{margin:0;background:${bg};width:1024px;height:1024px;position:relative}
    h1{font-family:'Playfair Display',serif;font-weight:700;font-size:86px;letter-spacing:.14em;text-indent:.14em;color:${fg};position:absolute;top:658px;width:1024px;margin:0;text-align:center}
    p{font-family:'Be Vietnam Pro',sans-serif;font-size:34px;letter-spacing:.3em;text-indent:.3em;color:#C8A252;position:absolute;top:796px;width:1024px;margin:0;text-align:center}</style></head>
    <body><div style="position:absolute;top:0;left:0;width:1024px;height:1024px">${svg}</div><h1>TỊNH LIÊN BỒ ĐỀ</h1><p>TỊNH TÂM · AN LẠC</p></body></html>`
  );
  await page.evaluate(() => document.fonts.ready);
  const buf = await page.screenshot();
  await page.close();
  return sharp(buf).resize(2732, 2732).png().toBuffer();
}

const jobs = {
  'icon-only.png': [wrap(1024, `<rect width="1024" height="1024" fill="url(#bg)"/>${ring(462, 18)}${flower(14.6)}`), 1024, false],
  'foreground.png': [wrap(1024, `${ring(292, 15, true)}${flower(9.3)}`), 1024, true],
  'background.png': [wrap(1024, `<rect width="1024" height="1024" fill="#F7F0E3"/>`), 64, false],
  'icon-maskable-512.png': [wrap(1024, `<rect width="1024" height="1024" fill="url(#bg)"/>${ring(330, 16)}${flower(10.4)}`), 1024, false],
  'icon-square.png': [wrap(1024, `<rect width="1024" height="1024" fill="url(#bg)"/>${ring(462, 18)}${flower(14.6)}`), 1024, false],
};

const png = {};
for (const [name, [svg, size, transparent]] of Object.entries(jobs)) png[name] = await raster(svg, size, transparent);

await writeFile(join(root, 'assets', 'icon-only.png'), png['icon-only.png']);
await writeFile(join(root, 'assets', 'foreground.png'), png['foreground.png']);
await writeFile(join(root, 'assets', 'background.png'), png['background.png']);
// Lớp nền + lớp trên của icon thích ứng (adaptive icon) và của màn hình chờ hệ thống
await writeFile(join(root, 'assets', 'icon-foreground.png'), png['foreground.png']);
await writeFile(join(root, 'assets', 'icon-background.png'), png['background.png']);
await writeFile(join(root, 'assets', 'splash.png'), await splash(false));
await writeFile(join(root, 'assets', 'splash-dark.png'), await splash(true));
await browser.close();

const rounded = (r, size) => Buffer.from(`<svg width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="${r}"/></svg>`);
await writeFile(join(root, 'public', 'icons', 'icon-512.png'), await sharp(png['icon-square.png']).resize(512, 512).composite([{ input: rounded(112, 512), blend: 'dest-in' }]).png().toBuffer());
await writeFile(join(root, 'public', 'icons', 'icon-192.png'), await sharp(png['icon-square.png']).resize(192, 192).composite([{ input: rounded(42, 192), blend: 'dest-in' }]).png().toBuffer());
await writeFile(join(root, 'public', 'icons', 'icon-maskable-512.png'), await sharp(png['icon-maskable-512.png']).resize(512, 512).png().toBuffer());
await writeFile(join(root, 'public', 'icons', 'apple-touch-icon.png'), await sharp(png['icon-square.png']).resize(180, 180).png().toBuffer());
console.log('Đã sinh icon: assets/*.png, public/icons/*.png');
