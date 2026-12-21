// Hình học tôn tượng (hệ tọa độ cảnh 360×330) và cách chia 108 vị trí lá vàng.
/** Các phần của tượng tính là "được dát vàng". e = ellipse, p = polygon, r = rect */
export const STATUE_SHAPES = [
  { t: 'r', x: 130, y: 286, w: 100, h: 16 },
  { t: 'p', pts: [[180, 252], [208, 254], [230, 262], [242, 273], [234, 285], [216, 290], [180, 291], [144, 290], [126, 285], [118, 273], [130, 262], [152, 254]] },
  { t: 'p', pts: [[118, 236], [126, 222], [150, 210], [180, 207], [210, 210], [234, 222], [242, 236], [238, 246], [216, 253], [180, 255], [144, 253], [122, 246]] },
  { t: 'p', pts: [[147, 130], [161, 138], [172, 180], [179, 206], [167, 213], [157, 198], [144, 160]] },
  { t: 'p', pts: [[213, 130], [199, 138], [188, 180], [181, 206], [193, 213], [203, 198], [216, 160]] },
  { t: 'p', pts: [[146, 128], [214, 128], [218, 150], [208, 188], [203, 210], [157, 210], [152, 188], [142, 150]] },
  { t: 'e', cx: 180, cy: 138, rx: 39, ry: 15 },
  { t: 'e', cx: 180, cy: 212, rx: 23, ry: 8 },
  { t: 'r', x: 171.5, y: 112, w: 17, h: 18 },
  { t: 'e', cx: 180, cy: 92, rx: 26, ry: 30 },
  { t: 'e', cx: 153.5, cy: 99, rx: 4.5, ry: 11.5 },
  { t: 'e', cx: 206.5, cy: 99, rx: 4.5, ry: 11.5 },
];

/** Phần không dát vàng: mái tóc. */
const HAIR = { t: 'e', cx: 180, cy: 73, rx: 26, ry: 15 };

export function inShape(s, x, y) {
  if (s.t === 'e') return ((x - s.cx) / s.rx) ** 2 + ((y - s.cy) / s.ry) ** 2 <= 1;
  if (s.t === 'r') return x >= s.x && x <= s.x + s.w && y >= s.y && y <= s.y + s.h;
  let inside = false;
  const p = s.pts;
  for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
    const [xi, yi] = p[i];
    const [xj, yj] = p[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

export const inStatue = (x, y) => STATUE_SHAPES.some((s) => inShape(s, x, y)) && !inShape(HAIR, x, y);

const BBOX = { x0: 116, x1: 244, y0: 62, y1: 303 };

/**
 * Chia tôn tượng thành đúng `total` ô lá vàng, phủ kín hình dáng.
 * Thứ tự: từ bệ sen lên trên, mỗi hàng từ ngoài vào giữa.
 */
export function computeSpots(total = 108) {
  // Ô càng lớn càng đẹp: thử từ to đến nhỏ, dừng ở cỡ đầu tiên đủ 108 ô
  for (let size = 24; size >= 8; size -= 0.25) {
    const cells = [];
    const nx = Math.ceil((180 - BBOX.x0) / size);
    const ny = Math.ceil((BBOX.y1 - BBOX.y0) / size);
    for (let r = 0; r < ny; r++) {
      const y = BBOX.y1 - (r + 0.5) * size;
      for (let c = -nx; c < nx; c++) {
        const x = 180 + (c + 0.5) * size;
        let inside = 0;
        for (let sy = -1; sy <= 1; sy++) for (let sx = -1; sx <= 1; sx++) if (inStatue(x + sx * size * 0.3, y + sy * size * 0.3)) inside++;
        if (inside >= 6) cells.push({ x, y, size, inside });
      }
    }
    if (cells.length < total) continue;
    cells.sort((a, b) => b.inside - a.inside || b.y - a.y).length = total;
    cells.sort((a, b) => (Math.abs(a.y - b.y) < 0.01 ? Math.abs(b.x - 180) - Math.abs(a.x - 180) : b.y - a.y));
    return cells.map((c, i) => ({ id: i, x: +c.x.toFixed(2), y: +c.y.toFixed(2), size: c.size }));
  }
  return [];
}
