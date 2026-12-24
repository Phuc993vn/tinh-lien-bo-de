// Render ảnh xem trước 420×420 (nền trong suốt) cho 15 tượng 3D (public/models/*.glb)
// bằng three.js trong Chrome headless → public/n2/statues/<slug>.webp.
// Cách dùng (chạy từ gốc repo):
//   node scripts/render-thumbs.mjs                        render tất cả các tượng
//   node scripts/render-thumbs.mjs phat-thai quan-am-vang  render một số tượng
//   node scripts/render-thumbs.mjs --yaw phat-thai:180    xoay tượng đó thêm 180° (tượng quay lưng)
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
const require = createRequire(new URL('..', import.meta.url));
const { chromium } = require('playwright-core');
const sharp = require('sharp');

const ROOT = path.resolve(new URL('..', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'));
const MODELS = path.join(ROOT, 'public', 'models');
const OUT = path.join(ROOT, 'public', 'n2', 'statues');

const argv = process.argv.slice(2);
const yawArg = argv.find((a) => a.startsWith('--yaw='));
const YAW = yawArg
  ? Object.fromEntries(yawArg.slice(6).split(',').filter(Boolean).map((s) => s.split(':')).map(([k, v]) => [k, Number(v)]))
  : {};
const slugs = argv.filter((a) => !a.startsWith('--'));

const MODEL_LIST = slugs.length ? slugs : fs.readdirSync(MODELS).filter((f) => f.endsWith('.glb')).map((f) => f.slice(0, -4));
if (!MODEL_LIST.length) {
  console.log('Không tìm thấy .glb nào trong public/models.');
  process.exit(1);
}
fs.mkdirSync(OUT, { recursive: true });

// ---- Máy chủ tĩnh: /models/*, /three/*, /addons/* ----
const MIME = { '.glb': 'model/gltf-binary', '.js': 'text/javascript', '.mjs': 'text/javascript', '.webp': 'image/webp' };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]);
  let f = null;
  if (p.startsWith('/models/')) f = path.join(MODELS, p.slice(8));
  else if (p.startsWith('/three/')) f = path.join(ROOT, 'node_modules', 'three', 'build', p.slice(7));
  else if (p.startsWith('/addons/')) f = path.join(ROOT, 'node_modules', 'three', 'examples', 'jsm', p.slice(8));
  else if (p === '/') {
    res.writeHead(200, { 'content-type': 'text/html' });
    res.end(HTML);
    return;
  }
  if (!f || !fs.existsSync(f)) {
    res.writeHead(404);
    res.end('not found');
    return;
  }
  res.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const ORIGIN = `http://127.0.0.1:${server.address().port}`;

const HTML = `<!doctype html><html><body style="margin:0;background:rgba(0,0,0,0)">
<script type="importmap">
{"imports":{"three":"/three/three.module.js","three/addons/":"/addons/"}}
</script>
<script type="module">
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
const q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
renderer.setClearColor(0x000000, 0);
renderer.setPixelRatio(1);
renderer.setSize(840, 840, false);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
document.body.appendChild(renderer.domElement);
renderer.domElement.style.width = '840px';
renderer.domElement.style.height = '840px';
const scene = new THREE.Scene();
scene.add(new THREE.HemisphereLight(0xfff4e2, 0x40342a, 1.05));
const key = new THREE.DirectionalLight(0xffffff, 2.0);
key.position.set(2.6, 4.2, 3.4);
scene.add(key);
const fill = new THREE.DirectionalLight(0xffe6bd, 0.55);
fill.position.set(-3.0, 1.4, -2.2);
scene.add(fill);
const rim = new THREE.DirectionalLight(0xcfe0ff, 0.7);
rim.position.set(-0.5, 2.4, -4.0);
scene.add(rim);
const camera = new THREE.PerspectiveCamera(30, 1, 0.01, 100);
const loader = new GLTFLoader();
loader.setMeshoptDecoder(MeshoptDecoder);
loader.load('/models/' + q.get('model') + '.glb', (g) => {
  const model = g.scene;
  if (Number(q.get('yaw') || 0)) model.rotation.y = Number(q.get('yaw')) * Math.PI / 180;
  scene.add(model);
  const box = new THREE.Box3().setFromObject(model);
  const size = box.getSize(new THREE.Vector3());
  const center = box.getCenter(new THREE.Vector3());
  const radius = size.length() / 2 * 1.05; // hình cầu ngoại, chừa mép
  const dist = radius / Math.sin(15 * Math.PI / 180); // fov 30° → nửa góc 15°
  const az = 24 * Math.PI / 180, el = 12 * Math.PI / 180;
  camera.position.set(
    center.x + dist * Math.sin(az) * Math.cos(el),
    center.y + dist * Math.sin(el),
    center.z + dist * Math.cos(az) * Math.cos(el)
  );
  camera.lookAt(center);
  renderer.render(scene, camera);
  window.__ready = true;
}, undefined, (e) => { window.__err = String(e); });
</script></body></html>`;

const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
try {
  for (const slug of MODEL_LIST) {
    const ctx = await browser.newContext({ viewport: { width: 860, height: 880 }, deviceScaleFactor: 1 });
    const page = await ctx.newPage();
    let err = null;
    page.on('pageerror', (e) => (err = e.message));
    page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') console.log(`  [${slug}] ${m.type()}: ${m.text().slice(0, 200)}`); });
    page.on('requestfailed', (r) => console.log(`  [${slug}] REQFAIL ${r.url().slice(0, 120)} ${r.failure()?.errorText}`));
    await page.goto(`${ORIGIN}/?model=${slug}&yaw=${YAW[slug] || 0}`);
    try {
      await page.waitForFunction('window.__ready === true', null, { timeout: 60000 });
    } catch {
      console.log(`FAIL ${slug}: ${err || (await page.evaluate('window.__err')) || 'timeout'}`);
      await ctx.close();
      continue;
    }
    const buf = await page.screenshot({ clip: { x: 10, y: 10, width: 840, height: 840 } });
    await sharp(buf).resize(420, 420).webp({ quality: 82, alphaQuality: 90 }).toFile(path.join(OUT, slug + '.webp'));
    console.log(`OK   ${slug} -> n2/statues/${slug}.webp (${fs.statSync(path.join(OUT, slug + '.webp')).size} B)`);
    await ctx.close();
  }
} finally {
  await browser.close();
  server.close();
}
console.log('THUMBS-DONE');
