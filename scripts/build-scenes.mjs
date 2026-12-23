// Chế tác các cảnh do Gemini tạo (assets/gemini/*) thành ảnh dùng trong app (public/scenes/*):
//  - xoá logo Gemini ở góc (bộ lọc delogo của ffmpeg), cắt đúng tỉ lệ khung cảnh 390:407
//  - tách chiếc chổi khỏi ảnh mẫu đã tái tạo thành sprite trong suốt
// Cần ffmpeg: đặt biến FFMPEG hoặc truyền đường dẫn qua tham số đầu tiên.
//   node scripts/build-scenes.mjs ["C:/đường/dẫn/ffmpeg.exe"]
import { execFileSync } from 'node:child_process';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import sharp from 'sharp';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const FFMPEG = process.argv[2] || process.env.FFMPEG || 'ffmpeg';
const SRC = join(root, 'assets', 'gemini');
const OUT = join(root, 'public', 'scenes');
const TMP = join(root, 'assets', 'gemini', '.tmp');
await mkdir(OUT, { recursive: true });
await mkdir(TMP, { recursive: true });

/** Xoá một vùng chữ nhật bằng nội suy từ viền xung quanh (delogo). */
const delogo = async (input, output, { x, y, w, h }) => {
  execFileSync(FFMPEG, ['-v', 'error', '-y', '-i', input, '-vf', `delogo=x=${x}:y=${y}:w=${w}:h=${h}`, output]);
};

/** Cắt ảnh về tỉ lệ rộng:cao cho trước (giữ nguyên chiều rộng, cắt dọc, bias 0 = cắt hết ở dưới, 1 = ở trên). */
const fitRatio = async (input, output, ratio, bias, quality = 88) => {
  const m = await sharp(input).metadata();
  const h = Math.round(m.width / ratio);
  if (h > m.height) throw new Error(`Ảnh ${input} quá thấp để cắt tỉ lệ ${ratio}`);
  const top = Math.round((m.height - h) * bias);
  await sharp(input).extract({ left: 0, top, width: m.width, height: h }).jpeg({ quality, mozjpeg: true }).toFile(output);
  return `${m.width}x${h}`;
};

// ── 1. Tôn tượng trong chánh điện ───────────────────────────────────────────
const statueRaw = process.env.STATUE_SRC || join(SRC, 'tuong-phat-goc.webp');
if (await exists(statueRaw)) {
  const clean = join(SRC, 'tuong-phat.png');
  await delogo(statueRaw, clean, { x: 716, y: 1006, w: 58, h: 58 });
  const size = await fitRatio(clean, join(OUT, 'tuong-phat.jpg'), 390 / 407, 0.62);
  console.log('tuong-phat.jpg', size);
}

// ── 2. Sân chùa (nền sạch) ─────────────────────────────────────────────────
const yardRaw = process.env.YARD_SRC || join(SRC, 'san-chua-sach-goc.png');
if (await exists(yardRaw)) {
  const clean = join(SRC, 'san-chua-sach.png');
  await delogo(yardRaw, clean, { x: 828, y: 874, w: 62, h: 62 });
  const size = await fitRatio(clean, join(OUT, 'san-chua.jpg'), 390 / 407, 0.5);
  console.log('san-chua.jpg', size);
}

// ── 3. Chiếc chổi (sprite trong suốt) ───────────────────────────────────────
const broomRaw = process.env.BROOM_SRC || join(SRC, 'san-chua-mau.png');
if (await exists(broomRaw)) {
  const { data, info } = await sharp(broomRaw).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const W = info.width;
  const H = info.height;
  const left = 430;
  const top = 255;
  const cw = 490;
  const ch = 715;
  // Chổi ghép từ 3 phần, mỗi phần là một đa giác bao sát (tọa độ ảnh gốc):
  //  - cán tre: dải dày 26px chạy từ đầu cán (khoảng 889,275) xuống miệng vòng buộc (753,632)
  //  - vòng buộc: tứ giác quanh chỗ quấn dây (khoảng 704–765, 647–710)
  //  - chùm rơm: hình quạt từ vòng buộc xòe xuống trái, sát mép rơm
  const thickLine = (x1, y1, x2, y2, hw) => {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy);
    const nx = (dy / len) * hw;
    const ny = (-dx / len) * hw;
    return [
      [x1 + nx, y1 + ny],
      [x2 + nx, y2 + ny],
      [x2 - nx, y2 - ny],
      [x1 - nx, y1 - ny],
    ];
  };
  const parts = [
    // cán tre: từ đầu cán (khoảng 889,275) xuống miệng vòng buộc (753,632), dày 26px
    thickLine(889, 275, 753, 632, 13),
    thickLine(893, 268, 889, 276, 13),
    // vòng buộc (bọc dây nâu)
    [[714, 647], [765, 647], [756, 700], [752, 710], [704, 710], [707, 700]],
    // chùm rơm: hình quạt từ miệng vòng buộc xòe xuống trái
    [
      [704, 710], [752, 710], [752, 722], [751, 770], [750, 820], [749, 870], [744, 920], [736, 948], [673, 953], [648, 943], [623, 939], [600, 934],
      [575, 923], [550, 908], [525, 893], [490, 885], [455, 884], [440, 878], [455, 868], [490, 862], [513, 852], [543, 838], [573, 822], [600, 806],
      [625, 793], [647, 775], [660, 758], [678, 735], [695, 718],
    ],
  ];
  const inside = (x, y) =>
    parts.some((poly) => {
      let hit = false;
      for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
        const [xi, yi] = poly[i];
        const [xj, yj] = poly[j];
        if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) hit = !hit;
      }
      return hit;
    });
  const out = Buffer.alloc(cw * ch * 4);
  for (let yy = 0; yy < ch; yy++) {
    for (let xx = 0; xx < cw; xx++) {
      const X = left + xx;
      const Y = top + yy;
      const i = (Y * W + X) * 4;
      const o = (yy * cw + xx) * 4;
      out[o] = data[i];
      out[o + 1] = data[i + 1];
      out[o + 2] = data[i + 2];
      out[o + 3] = inside(X, Y) ? 255 : 0;
    }
  }
  const mask = await sharp(out, { raw: { width: cw, height: ch, channels: 4 } }).extractChannel(3).blur(1.1).toBuffer();
  for (let k = 0; k < cw * ch; k++) out[k * 4 + 3] = mask[k];
  const sprite = sharp(out, { raw: { width: cw, height: ch, channels: 4 } });
  await sprite.png().toFile(join(SRC, 'choi.png'));
  await sprite.webp({ quality: 90, alphaQuality: 95 }).toFile(join(OUT, 'choi.webp'));
  console.log('choi.webp', `${cw}x${ch}`, 'điểm neo chổi (ảnh gốc): x=640 y=945');
  await (await import('node:fs/promises')).writeFile(join(SRC, 'choi.json'), JSON.stringify({ left, top, w: cw, h: ch, anchor: { x: 640, y: 945 }, sourceW: info.width }, null, 2));
}

// ── 4. Hạt gỗ & tua cửa của tràng hạt (ảnh Gemini trên nền trắng) ───────────
//   public/scenes/hat-day.webp  : một hạt gỗ tròn, nền trong suốt (128×128)
//   public/scenes/tua-cua.webp  : tua lụa vàng, nền trong suốt (khoảng 144×276)
const malaRaw = process.env.MALA_SRC || join(SRC, 'hat-tua-goc.png');
if (await exists(malaRaw)) {
  const raw = await sharp(malaRaw).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const MW = raw.info.width;
  const at = (x, y) => {
    const i = (y * MW + x) * 3;
    return [raw.data[i], raw.data[i + 1], raw.data[i + 2]];
  };
  const clamp = (v) => Math.max(0, Math.min(255, v));
  const bgOf = ([x0, y0, x1, y1]) => {
    const s = [0, 0, 0];
    let n = 0;
    for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) {
      const c = at(x, y);
      for (let k = 0; k < 3; k++) s[k] += c[k];
      n++;
    }
    return s.map((v) => v / n);
  };
  const white = bgOf([5, 5, 60, 40]);
  // "độ vàng" của pixel: nền trắng và bóng đổ xám ≈ 0, gỗ/vàng > 40
  const yel = (x, y) => {
    const c = at(x, y);
    return c[0] - c[2];
  };

  // 4a. hạt gỗ (nửa trái ảnh): khoanh hạt rồi cắt ra một hình vuông, xoá lỗ khoan trên đỉnh
  const [bx0, by0, bx1, by1] = [150, 200, 560, 560];
  let hx0 = 1e9;
  let hy0 = 1e9;
  let hx1 = -1e9;
  let hy1 = -1e9;
  for (let y = by0; y < by1; y++)
    for (let x = bx0; x < bx1; x++)
      if (yel(x, y) > 45) {
        hx0 = Math.min(hx0, x);
        hx1 = Math.max(hx1, x);
        hy0 = Math.min(hy0, y);
        hy1 = Math.max(hy1, y);
      }
  const bcx = Math.round((hx0 + hx1) / 2);
  const bcy = Math.round((hy0 + hy1) / 2);
  const br = Math.round((hx1 - hx0 + 1) / 2);
  const bs = br * 2 + 2;
  const left = bcx - br - 1;
  const top = bcy - br - 1;
  const bead = Buffer.from(raw.data);
  // lỗ khoan: các pixel tối ở phần đỉnh hạt → lấy lại pixel đối xứng qua trục dọc của hạt
  for (let y = top; y < top + Math.round(br * 0.3); y++)
    for (let x = bcx - Math.round(br * 0.25); x <= bcx + Math.round(br * 0.25); x++) {
      const c = at(x, y);
      if (Math.max(...c) / 255 > 0.5) continue;
      const m = at(2 * bcx - x + 6, y + 3);
      for (let k = 0; k < 3; k++) bead[(y * MW + x) * 3 + k] = m[k];
    }
  const beadBuf = await sharp(bead, { raw: { width: MW, height: raw.info.height, channels: 3 } })
    .extract({ left, top, width: bs, height: bs })
    .resize(128, 128, { kernel: 'lanczos3' })
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const beadOut = Buffer.alloc(128 * 128 * 4);
  for (let y = 0; y < 128; y++)
    for (let x = 0; x < 128; x++) {
      const d = Math.hypot(x + 0.5 - 64, y + 0.5 - 64);
      const a = Math.max(0, Math.min(1, (63 - d) / 2));
      const o = (y * 128 + x) * 4;
      beadOut[o] = beadBuf.data[(y * 128 + x) * 3];
      beadOut[o + 1] = beadBuf.data[(y * 128 + x) * 3 + 1];
      beadOut[o + 2] = beadBuf.data[(y * 128 + x) * 3 + 2];
      beadOut[o + 3] = Math.round(a * 255);
    }
  await sharp(beadOut, { raw: { width: 128, height: 128, channels: 4 } }).webp({ quality: 92, alphaQuality: 100 }).toFile(join(OUT, 'hat-day.webp'));
  console.log('hat-day.webp 128x128 · hạt trong ảnh gốc: tâm', bcx, bcy, 'bán kính', br);

  // 4b. tua cửa (nửa phải ảnh): tách nền trắng theo độ chênh lệch màu
  const [tx0, ty0, tx1, ty1] = [800, 80, 1200, 690];
  let mx0 = 1e9;
  let my0 = 1e9;
  let mx1 = -1e9;
  let my1 = -1e9;
  for (let y = ty0; y < ty1; y++)
    for (let x = tx0; x < tx1; x++)
      if (yel(x, y) > 40) {
        mx0 = Math.min(mx0, x);
        mx1 = Math.max(mx1, x);
        my0 = Math.min(my0, y);
        my1 = Math.max(my1, y);
      }
  const pad = 3;
  const tw = mx1 - mx0 + 1 + pad * 2;
  const th = my1 - my0 + 1 + pad * 2;
  // trước khi tách nền, phóng to 2× để những sợi chỉ mảnh giữ được nét khi thu về cỡ dùng trong app
  const K = 2;
  const big = await sharp(malaRaw).extract({ left: mx0 - pad, top: my0 - pad, width: tw, height: th }).resize(tw * K, th * K, { kernel: 'lanczos3' }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const bigW = big.info.width;
  const bigH = big.info.height;
  const tOut = Buffer.alloc(bigW * bigH * 4);
  for (let i = 0; i < bigW * bigH; i++) {
    const p = [big.data[i * 3], big.data[i * 3 + 1], big.data[i * 3 + 2]];
    const a = Math.max(0, Math.min(1, (p[0] - p[2] - 12) / 30));
    for (let k = 0; k < 3; k++) tOut[i * 4 + k] = Math.round(a > 0.02 ? clamp(white[k] + (p[k] - white[k]) / a) : p[k]);
    tOut[i * 4 + 3] = Math.round(a * 255);
  }
  const outW = tw;
  const outH = th;
  await sharp(tOut, { raw: { width: bigW, height: bigH, channels: 4 } }).resize(outW, outH, { kernel: 'lanczos3' }).webp({ quality: 92, alphaQuality: 100, effort: 6 }).toFile(join(OUT, 'tua-cua.webp'));
  // tâm nút tua: nút là phần phình ra ở đỉnh, bên dưới thu hẹp lại thành "cổ" – lấy giữa đoạn đỉnh → cổ
  const rowSpan = (y) => {
    let a = -1;
    let b = -1;
    for (let x = mx0; x <= mx1; x++)
      if (yel(x, y) > 40) {
        if (a < 0) a = x;
        b = x;
      }
    return [a, b];
  };
  let neckY = my0 + Math.round((my1 - my0) * 0.2);
  let prevW = 0;
  let shrinking = false;
  for (let y = my0; y < my0 + (my1 - my0) * 0.35; y++) {
    const [a, b] = rowSpan(y);
    if (a < 0) continue;
    const w = b - a;
    if (w < prevW - 2) shrinking = true;
    else if (shrinking && w > prevW + 2) {
      neckY = y;
      break;
    }
    prevW = w;
  }
  const [ka, kb] = rowSpan(my0 + Math.round((neckY - my0) * 0.5));
  const knot = { x: ((ka + kb) / 2 - (mx0 - pad)) / tw, y: ((my0 + neckY) / 2 - (my0 - pad)) / th };
  await writeFile(join(SRC, 'hat-tua.json'), JSON.stringify({ bead: { cx: bcx, cy: bcy, r: br }, tassel: { left: mx0 - pad, top: my0 - pad, w: tw, h: th, knot } }, null, 2));
  console.log('tua-cua.webp', `${outW}x${outH}`, '· tâm nút tua (tỉ lệ):', knot.x.toFixed(3), knot.y.toFixed(3));
}

async function exists(p) {
  try {
    await readFile(p);
    return true;
  } catch {
    return false;
  }
}
