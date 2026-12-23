// Vị trí 108 lá vàng trên thân tôn tượng trong khung cảnh "Dát Vàng" (khung 390×407).
// Danh sách do scripts/gild-statue.mjs sinh từ chính ảnh tôn tượng (public/scenes/tuong-phat.jpg):
// các lá trải đều trên vùng da màu ngà, xếp theo thứ tự dát từ dưới lên (chân, tay → ngực → mặt).
import spots from '../data/gild-spots.json';

export const SCENE_W = 390;
export const SCENE_H = 407;

/** Mỗi lá: { id, x, y, size, rot } – toạ độ theo khung cảnh. */
export const SPOTS = spots;

// Hình dáng thân tượng (khoanh gần đúng theo ảnh) – chỉ dùng để nhận biết chạm lên tượng.
export const ELLIPSES = [
  { cx: 196.5, cy: 96, rx: 31, ry: 33 }, // mặt
  { cx: 196.5, cy: 63, rx: 23, ry: 24 }, // tóc
  { cx: 196.5, cy: 42, rx: 9, ry: 10 }, // nhục ut
  { cx: 196, cy: 274, rx: 112, ry: 30 }, // hai chân xếp bằng
];
export const POLYS = [
  [
    [183, 124],
    [210, 124],
    [210, 152],
    [183, 152],
  ], // cổ
  [
    [131, 186],
    [262, 165],
    [272, 215],
    [300, 270],
    [118, 276],
    [114, 236],
    [122, 205],
  ], // thân, hai vai và hai tay
];

export const inEllipse = (e, x, y) => ((x - e.cx) / e.rx) ** 2 + ((y - e.cy) / e.ry) ** 2 <= 1;

export function inPoly(pts, x, y) {
  let inside = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const [xi, yi] = pts[i];
    const [xj, yj] = pts[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

/** Điểm (x, y) trong khung cảnh có nằm trên thân tượng không. */
export const inStatue = (x, y) => ELLIPSES.some((e) => inEllipse(e, x, y)) || POLYS.some((p) => inPoly(p, x, y));
