// Chuẩn bị tư liệu cho màn "Dát Vàng Tượng Phật" từ ảnh tôn tượng (public/scenes/tuong-phat.jpg):
//  1. tìm vùng da (màu ngà) của thân tượng – nơi lá vàng được dát lên
//  2. public/scenes/tuong-phat-vang.jpg : tôn tượng sau khi dát trọn vẹn (vùng da phủ vàng)
//  3. public/scenes/tuong-phat-mat-na.png: mặt nạ vùng da (390×407) để lá vàng không tràn ra ngoài
//  4. src/data/gild-spots.json        : 108 vị trí lá vàng, dát từ dưới lên (chân, tay → mặt)
// Chạy: node scripts/gild-statue.mjs   (thêm biến DEBUG_SKIN=1 để xuất ảnh chẩn đoán vào assets/gemini/.tmp)
import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import sharp from 'sharp';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const SRC = join(root, 'public', 'scenes', 'tuong-phat.jpg');
const OUT = join(root, 'public', 'scenes');
const TOTAL = 108;
const SCENE_W = 390;
const SCENE_H = 407;

// Hộp quét quanh thân tượng (tọa độ ảnh 864×902)
const X0 = 170;
const Y0 = 50;
const X1 = 700;
const Y1 = 720;

const { data, info } = await sharp(SRC).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const W = info.width;
const H = info.height;
const px = (x, y) => {
  const i = (y * W + x) * 3;
  return [data[i], data[i + 1], data[i + 2]];
};
const hsv = (x, y) => {
  const [r, g, b] = px(x, y).map((v) => v / 255);
  const mx = Math.max(r, g, b);
  const mn = Math.min(r, g, b);
  const d = mx - mn;
  return [mx ? d / mx : 0, mx];
};
const inBox = (x, y) => x >= X0 && x < X1 && y >= Y0 && y < Y1;

// ── 1. Nét vẽ (tối) ngăn cách các vùng, phồng 1px để bịt khe hở ──────────────
const INK = 0.5;
const blocked = new Uint8Array(W * H);
for (let y = Y0; y < Y1; y++) for (let x = X0; x < X1; x++) if (hsv(x, y)[1] < INK) blocked[y * W + x] = 1;
const ink = new Uint8Array(W * H);
for (let y = Y0 + 1; y < Y1 - 1; y++) for (let x = X0 + 1; x < X1 - 1; x++) if (blocked[y * W + x]) for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) ink[(y + dy) * W + x + dx] = 1;

// ── 2. Thành phần liên thông (4 hướng) ──────────────────────────────────────
const lab = new Int32Array(W * H);
const comps = [];
for (let y0 = Y0; y0 < Y1; y0++) {
  for (let x0 = X0; x0 < X1; x0++) {
    const k0 = y0 * W + x0;
    if (ink[k0] || lab[k0]) continue;
    const id = comps.length + 1;
    const stack = [k0];
    lab[k0] = id;
    const cells = [];
    while (stack.length) {
      const c = stack.pop();
      cells.push(c);
      const cx = c % W;
      const cy = (c - cx) / W;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nx = cx + dx;
        const ny = cy + dy;
        if (!inBox(nx, ny)) continue;
        const nk = ny * W + nx;
        if (!ink[nk] && !lab[nk]) {
          lab[nk] = id;
          stack.push(nk);
        }
      }
    }
    comps.push({ id, cells });
  }
}

// Mầm: mỗi bộ phận da được nhận qua các điểm chạm chắc chắn nằm trong bộ phận đó.
const SEEDS = {
  'mặt': [[432, 230], [420, 205], [450, 250]],
  'tai trái': [[376, 250], [375, 265]],
  'tai phải': [[488, 240], [494, 255]],
  'ngực, vai, cánh tay, bàn tay trái': [[335, 440], [380, 480], [300, 400], [290, 500], [345, 350]],
  'bàn tay': [[470, 585], [455, 568], [488, 578]],
  'bàn chân trái': [[320, 594], [300, 592]],
  'bàn chân phải': [[540, 600], [520, 610]],
};
const picked = new Map();
for (const [name, pts] of Object.entries(SEEDS)) {
  for (const [x, y] of pts) {
    const id = lab[y * W + x];
    // thành phần quá lớn là nền chánh điện quanh tượng (bức tường, hào quang) – bỏ qua
    if (id && comps[id - 1].cells.length > 60000) continue;
    if (id && !picked.has(id)) picked.set(id, name);
  }
}

// ── 3. Trong các thành phần đã chọn: da = pixel màu ngà + lỗ kín bên trong ──
const isIvory = (x, y) => {
  const [s, v] = hsv(x, y);
  return s < 0.52 && v > 0.66;
};
const region = new Uint8Array(W * H);
// đôi tai là dải da hẹp (nét vẽ trong tai chia nhỏ) nên không đưa vào bước "thu nhỏ – phóng ra"
const thin = new Uint8Array(W * H);
for (const [id, name] of picked)
  for (const c of comps[id - 1].cells) {
    region[c] = 1;
    if (name.startsWith('tai')) thin[c] = 1;
  }
let skin = new Uint8Array(W * H);
for (let y = Y0; y < Y1; y++) for (let x = X0; x < X1; x++) if (region[y * W + x] && isIvory(x, y)) skin[y * W + x] = 1;

// thu nhỏ rồi phóng ra (2px) để loại bỏ các vệt sáng lấp lánh trên lớp áo nằm chung thành phần
// (toán tử hình thái tách trục: ngoài mép ảnh được coi là nền)
const pass = (src, r, want) => {
  const a = new Uint8Array(W * H);
  const b = new Uint8Array(W * H);
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      let m = want === 'min' ? 1 : 0;
      for (let d = -r; d <= r; d++) {
        const yy = y + d;
        const v = yy < 0 || yy >= H ? 0 : src[yy * W + x];
        if (want === 'min') m = Math.min(m, v);
        else m = Math.max(m, v);
      }
      a[y * W + x] = m;
    }
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      let m = want === 'min' ? 1 : 0;
      for (let d = -r; d <= r; d++) {
        const xx = x + d;
        const v = xx < 0 || xx >= W ? 0 : a[y * W + xx];
        if (want === 'min') m = Math.min(m, v);
        else m = Math.max(m, v);
      }
      b[y * W + x] = m;
    }
  return b;
};
const erode = (src, r) => pass(src, r, 'min');
const dilate = (src, r) => pass(src, r, 'max');
{
  const ear = new Uint8Array(W * H);
  for (let k = 0; k < skin.length; k++) if (thin[k] && skin[k]) ear[k] = 1;
  const opened = dilate(erode(skin, 2), 2);
  const earFull = dilate(ear, 1);
  for (let k = 0; k < skin.length; k++) skin[k] = opened[k] || (earFull[k] && thin[k]) ? 1 : 0;
}

// lỗ kín: pixel không ngà nhưng bị da bao quanh (lá vàng có sẵn, mắt, môi, ngực…)
{
  const outside = new Uint8Array(W * H);
  const stack = [];
  for (let y = Y0; y < Y1; y++)
    for (let x = X0; x < X1; x++) {
      const k = y * W + x;
      if (!region[k] || skin[k]) continue;
      const edge = !region[k - 1] || !region[k + 1] || !region[k - W] || !region[k + W];
      if (edge) {
        outside[k] = 1;
        stack.push(k);
      }
    }
  while (stack.length) {
    const c = stack.pop();
    const cx = c % W;
    const cy = (c - cx) / W;
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nk = (cy + dy) * W + cx + dx;
      if (region[nk] && !skin[nk] && !outside[nk]) {
        outside[nk] = 1;
        stack.push(nk);
      }
    }
  }
  for (let k = 0; k < skin.length; k++) if (region[k] && !outside[k]) skin[k] = 1;
}
// bỏ đảo nhỏ, làm tròn mép
{
  const seen = new Uint8Array(W * H);
  for (let y0 = Y0; y0 < Y1; y0++)
    for (let x0 = X0; x0 < X1; x0++) {
      const k0 = y0 * W + x0;
      if (!skin[k0] || seen[k0]) continue;
      const stack = [k0];
      const cells = [];
      seen[k0] = 1;
      while (stack.length) {
        const c = stack.pop();
        cells.push(c);
        const cx = c % W;
        const cy = (c - cx) / W;
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const nk = (cy + dy) * W + cx + dx;
          if (skin[nk] && !seen[nk]) {
            seen[nk] = 1;
            stack.push(nk);
          }
        }
      }
      if (cells.length < 250) for (const c of cells) skin[c] = 0;
    }
}
skin = erode(dilate(skin, 1), 1);

// ── 4. Thống kê + ảnh chẩn đoán ─────────────────────────────────────────────
let area = 0;
for (let k = 0; k < skin.length; k++) area += skin[k];
const kx = W / SCENE_W;
const ky = H / SCENE_H;
console.log('vùng da:', [...picked.values()].join(' · '));
console.log('diện tích da (px ảnh):', area, '| quy đổi khung cảnh:', Math.round(area / (kx * ky)), 'px²');

if (process.env.DEBUG_SKIN) {
  const tmp = join(root, 'assets', 'gemini', '.tmp');
  await mkdir(tmp, { recursive: true });
  const out = Buffer.from(data);
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      const k = y * W + x;
      if (!skin[k]) continue;
      const i = k * 3;
      out[i] = Math.round(out[i] * 0.3);
      out[i + 1] = Math.round(out[i + 1] * 0.3 + 200 * 0.7);
      out[i + 2] = Math.round(out[i + 2] * 0.3 + 60 * 0.7);
    }
  await sharp(out, { raw: { width: W, height: H, channels: 3 } }).extract({ left: 170, top: 50, width: 530, height: 670 }).jpeg({ quality: 86 }).toFile(join(tmp, 'statue-skin.jpg'));
  console.log('đã xuất ảnh chẩn đoán', join(tmp, 'statue-skin.jpg'));
}

// ── 5. Ảnh tôn tượng dát vàng trọn vẹn: vùng da đổi sang vàng lá, giữ nguyên nếp sáng tối ──
// Cổ nằm trong bóng râm (không còn màu ngà) nên chỉ phủ vàng khi dát trọn vẹn.
const neck = new Uint8Array(W * H);
{
  const poly = [[398, 274], [466, 274], [461, 303], [403, 303]];
  for (let y = 274; y < 303; y++)
    for (let x = 398; x < 466; x++) {
      let hit = false;
      for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
        const [xi, yi] = poly[i];
        const [xj, yj] = poly[j];
        if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) hit = !hit;
      }
      if (hit && hsv(x, y)[1] >= 0.42) neck[y * W + x] = 1;
    }
}
const gold = Buffer.from(data);
for (let y = 0; y < H; y++)
  for (let x = 0; x < W; x++) {
    const k = y * W + x;
    const isNeck = !skin[k] && neck[k];
    if (!skin[k] && !isNeck) continue;
    const [r, g, b] = px(x, y);
    const v = Math.max(r, g, b) / 255;
    if (v < (isNeck ? 0.42 : 0.58)) continue; // nét vẽ, mắt, môi giữ nguyên
    const t = Math.max(0, Math.min(1, (v - 0.62) / 0.32));
    const s = 0.8 - 0.38 * t;
    const vv = 0.72 + 0.27 * t;
    // đổi HSV (sắc 41° – vàng lá) sang RGB
    const n = (41 / 360) * 6;
    const f = (o) => {
      const m = ((n + o) % 6 + 6) % 6;
      return vv - vv * s * Math.max(0, Math.min(m, 4 - m, 1));
    };
    const i = k * 3;
    gold[i] = Math.round(f(5) * 255);
    gold[i + 1] = Math.round(f(3) * 255);
    gold[i + 2] = Math.round(f(1) * 255);
  }
await sharp(gold, { raw: { width: W, height: H, channels: 3 } }).jpeg({ quality: 88, mozjpeg: true }).toFile(join(OUT, 'tuong-phat-vang.jpg'));

// ── 6. Mặt nạ vùng da trong khung cảnh 390×407 (phồng nhẹ 1px để lá phủ kín mép) ──
const cover = dilate(skin, 2);
const mask = Buffer.alloc(SCENE_W * SCENE_H * 4);
for (let y = 0; y < SCENE_H; y++)
  for (let x = 0; x < SCENE_W; x++) {
    let n = 0;
    let hit = 0;
    for (let yy = Math.floor(y * ky); yy < Math.floor((y + 1) * ky); yy++)
      for (let xx = Math.floor(x * kx); xx < Math.floor((x + 1) * kx); xx++) {
        n++;
        if (cover[yy * W + xx]) hit++;
      }
    const o = (y * SCENE_W + x) * 4;
    mask[o] = 255;
    mask[o + 1] = 255;
    mask[o + 2] = 255;
    mask[o + 3] = Math.round((hit / n) * 255);
  }
await sharp(mask, { raw: { width: SCENE_W, height: SCENE_H, channels: 4 } }).png({ compressionLevel: 9 }).toFile(join(OUT, 'tuong-phat-mat-na.png'));

// ── 7. Chia 108 vị trí lá vàng trên vùng da ──────────────────────────────────
// Lấy mẫu "điểm xa nhất" (mỗi bước chọn ô da cách các vị trí đã chọn xa nhất) để 108 lá
// trải đều khắp vùng da; chỉ đặt trên nền ngà (chưa có sẵn vàng).
const skinGrid = new Uint8Array(SCENE_W * SCENE_H);
for (let y = 0; y < SCENE_H; y++) for (let x = 0; x < SCENE_W; x++) skinGrid[y * SCENE_W + x] = skin[Math.round(y * ky) * W + Math.round(x * kx)];
const at = (x, y) => (x < 0 || y < 0 || x >= SCENE_W || y >= SCENE_H ? 0 : skinGrid[y * SCENE_W + x]);
const cand = [];
for (let y = 0; y < SCENE_H; y++)
  for (let x = 0; x < SCENE_W; x++) {
    // ô da có ít nhất 3 trong 4 ô kề cũng là da (dải tai hẹp vẫn có vị trí)
    if (!at(x, y) || at(x - 1, y) + at(x + 1, y) + at(x, y - 1) + at(x, y + 1) < 3) continue;
    cand.push({ x: x + 0.5, y: y + 0.5 });
  }
if (cand.length < TOTAL) throw new Error(`Vùng da quá nhỏ: chỉ có ${cand.length} ô cho ${TOTAL} lá`);
// xuất phát từ ô thấp nhất (gần chân tượng), gần trục giữa nhất
let first = 0;
for (let i = 1; i < cand.length; i++) {
  const a = cand[i];
  const b = cand[first];
  if (a.y > b.y + 0.5 || (Math.abs(a.y - b.y) <= 0.5 && Math.abs(a.x - 196.5) < Math.abs(b.x - 196.5))) first = i;
}
const chosen = [first];
const used = new Uint8Array(cand.length);
used[first] = 1;
const dmin = new Float64Array(cand.length);
for (let i = 0; i < cand.length; i++) dmin[i] = Math.hypot(cand[i].x - cand[first].x, cand[i].y - cand[first].y);
while (chosen.length < TOTAL) {
  let best = -1;
  for (let i = 0; i < cand.length; i++) if (!used[i] && (best < 0 || dmin[i] > dmin[best])) best = i;
  used[best] = 1;
  chosen.push(best);
  const p = cand[best];
  for (let i = 0; i < cand.length; i++) {
    const d = Math.hypot(cand[i].x - p.x, cand[i].y - p.y);
    if (d < dmin[i]) dmin[i] = d;
  }
}
// thứ tự dát: từ dưới lên (chân, tay, bụng → ngực → vai → mặt), cùng mức thì từ ngoài vào giữa
const pts = chosen
  .map((i) => ({ x: +cand[i].x.toFixed(1), y: +cand[i].y.toFixed(1) }))
  .sort((a, b) => (Math.abs(a.y - b.y) < 7 ? Math.abs(b.x - 196.5) - Math.abs(a.x - 196.5) : b.y - a.y));
const rotOf = (id) => ((id * 37) % 28) - 14;

// Cỡ lá: lá dát sau nằm dưới lá dát trước nên mỗi lá chỉ lộ phần da mới; chọn cỡ nhỏ nhất
// để 108 lá phủ gần kín vùng da (dát trọn vẹn thì chuyển sang ảnh tượng vàng trọn bộ).
const skinCells = skinGrid.reduce((a, b) => a + b, 0);
const coverage = (size) => {
  const hit = new Uint8Array(SCENE_W * SCENE_H);
  pts.forEach((p, id) => {
    const a = (rotOf(id) * Math.PI) / 180;
    const r = size / 2;
    const reach = Math.ceil(r * 1.5);
    for (let yy = Math.max(0, Math.floor(p.y - reach)); yy <= Math.min(SCENE_H - 1, Math.ceil(p.y + reach)); yy++)
      for (let xx = Math.max(0, Math.floor(p.x - reach)); xx <= Math.min(SCENE_W - 1, Math.ceil(p.x + reach)); xx++) {
        const dx = xx + 0.5 - p.x;
        const dy = yy + 0.5 - p.y;
        const lx = dx * Math.cos(a) + dy * Math.sin(a);
        const ly = -dx * Math.sin(a) + dy * Math.cos(a);
        if (Math.abs(lx) <= r && Math.abs(ly) <= r) hit[yy * SCENE_W + xx] = 1;
      }
  });
  let n = 0;
  for (let k = 0; k < hit.length; k++) if (hit[k] && skinGrid[k]) n++;
  return n / skinCells;
};
let size = 8;
while (size < 24 && coverage(size) < 0.985) size += 0.5;
console.log('cỡ lá', size, '· độ phủ sau 108 lá:', (coverage(size) * 100).toFixed(1) + '%', '· khoảng cách nhỏ nhất giữa 2 lá:', Math.min(...pts.flatMap((a, i) => pts.slice(i + 1).map((b) => Math.hypot(a.x - b.x, a.y - b.y)))).toFixed(1), 'px');

if (process.env.DEBUG_SKIN) {
  // ảnh chẩn đoán: các lá xếp chồng (lá sau nằm dưới lá trước) trên nền tượng góc
  const scene = await sharp(SRC).resize(SCENE_W, SCENE_H).removeAlpha().raw().toBuffer();
  const order = pts.map((_, id) => id).sort((a, b) => b - a);
  for (const id of order) {
    const p = pts[id];
    const a = (rotOf(id) * Math.PI) / 180;
    const r = size / 2;
    const reach = Math.ceil(r * 1.5);
    for (let yy = Math.max(0, Math.floor(p.y - reach)); yy <= Math.min(SCENE_H - 1, Math.ceil(p.y + reach)); yy++)
      for (let xx = Math.max(0, Math.floor(p.x - reach)); xx <= Math.min(SCENE_W - 1, Math.ceil(p.x + reach)); xx++) {
        const dx = xx + 0.5 - p.x;
        const dy = yy + 0.5 - p.y;
        const lx = dx * Math.cos(a) + dy * Math.sin(a);
        const ly = -dx * Math.sin(a) + dy * Math.cos(a);
        if (Math.abs(lx) > r || Math.abs(ly) > r || !skinGrid[yy * SCENE_W + xx]) continue;
        const i = (yy * SCENE_W + xx) * 3;
        const t = 0.55 + 0.45 * (id / (TOTAL - 1));
        scene[i] = Math.round(scene[i] * (1 - t) + 250 * t);
        scene[i + 1] = Math.round(scene[i + 1] * (1 - t) + 205 * t);
        scene[i + 2] = Math.round(scene[i + 2] * (1 - t) + 70 * t);
      }
  }
  await sharp(scene, { raw: { width: SCENE_W, height: SCENE_H, channels: 3 } }).resize(SCENE_W * 2, SCENE_H * 2).jpeg({ quality: 86 }).toFile(join(root, 'assets', 'gemini', '.tmp', 'gild-spots.jpg'));
}

const spots = pts.map((p, id) => ({ id, x: p.x, y: p.y, size, rot: rotOf(id) }));
await mkdir(join(root, 'src', 'data'), { recursive: true });
await writeFile(join(root, 'src', 'data', 'gild-spots.json'), JSON.stringify(spots));
console.log(`đã sinh tuong-phat-vang.jpg, tuong-phat-mat-na.png và ${spots.length} vị trí lá vàng`);
