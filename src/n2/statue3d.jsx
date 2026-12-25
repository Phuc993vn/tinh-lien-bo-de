// SÂN KHẤU TƯỢNG 3D dùng chung cho cả 3 mẫu (v2.1.0): tải mô hình GLB (Meshy, nén meshopt)
// rồi dựng bằng three.js — tượng hiện MÀU TỐI (đá thô), khi lá rơi xuống chạm đế (tiến trình
// +1) TOÀN THÂN tượng SÁNG DẦN một nấc về MÀU GỐC (v2.1.2: mỗi lá +1/108 độ sáng — không còn
// "phần trên đen kịt chờ mực tràn tới"), kèm lớp vàng tràn từ ĐÁY LÊN dẫn đầu (shader trộn theo
// độ cao world-Y — thay cho 2 lớp ảnh dark/color của bản 2D cũ). Kéo ngang để XOAY tượng;
// "Xoay xem tượng 3D" (màn xem3d) cho phép xoay cả dọc + thu phóng + tự quay chậm.
// three.js nạp động (code-split) để không làm nặng bundle chính; mô hình đã tải được lưu
// trong cache module để quay lại màn không parse lại.
import { useEffect, useRef } from 'react';
import { statueModel } from '../lib/gilding';

// ── three.js nạp 1 lần cho toàn app (module-level) ──
let MOD = null; // { THREE, GLTFLoader, MeshoptDecoder }
const GLTF_CACHE = new Map(); // id → gltf đã parse (scene gốc, dùng clone cho từng sân khấu)
const DARK = 0x2a2018; // màu "đá thô" tối ấm khi chưa dát vàng

async function ensureThree() {
  if (MOD) return MOD;
  const [THREE, { GLTFLoader }, { MeshoptDecoder }] = await Promise.all([
    import('three'),
    import('three/addons/loaders/GLTFLoader.js'),
    import('three/addons/libs/meshopt_decoder.module.js'),
  ]);
  MOD = { THREE, GLTFLoader, MeshoptDecoder };
  return MOD;
}

async function loadStatue(id) {
  const { THREE, GLTFLoader, MeshoptDecoder } = await ensureThree();
  if (GLTF_CACHE.has(id)) return GLTF_CACHE.get(id);
  const loader = new GLTFLoader();
  loader.setMeshoptDecoder(MeshoptDecoder);
  const gltf = await new Promise((res, rej) => loader.load(statueModel(id), res, undefined, rej));
  GLTF_CACHE.set(id, gltf);
  return gltf;
}

/** Vá shader CHUẨN của three.js: phần tượng TRÊN mực uRevealY còn màu thô tối, phần DƯỚI
 *  mực đã nguyên màu; VÀ toàn thân đồng thời SÁNG DẦN theo uDarkness (= 1 − tiến trình) —
 *  mỗi lá rơi chạm đế, cả tượng bừng lên một bước (v2.1.2: thay cho kiểu "đường cắt ngang,
 *  phần trên đen kịt tới khi mực tràn tới"). Vùng chuyển mượt theo uFeather. */
function patchMaterial(THREE, mat) {
  if (!mat.isMeshStandardMaterial) return null;
  const uni = {
    uRevealY: { value: 1e9 }, // mặc định toàn thân tối; applyReveal() chỉnh ngay sau khi dựng khung
    uFeather: { value: 1e-3 },
    uDarkness: { value: 1 }, // 1 = màu thô tối nhất → 0 = màu gốc (giảm dần theo tiến trình dát)
    uDark: { value: new THREE.Color(DARK) },
  };
  mat.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uni);
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vGWPos;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvGWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vGWPos;\nuniform float uRevealY;\nuniform float uFeather;\nuniform float uDarkness;\nuniform vec3 uDark;')
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
        { float gk = smoothstep(uRevealY - uFeather, uRevealY + uFeather, vGWPos.y) * uDarkness;
          diffuseColor.rgb = mix(diffuseColor.rgb, uDark, gk); }`
      )
      .replace(
        '#include <roughnessmap_fragment>',
        `#include <roughnessmap_fragment>
        { float gk = smoothstep(uRevealY - uFeather, uRevealY + uFeather, vGWPos.y) * uDarkness;
          roughnessFactor = mix(roughnessFactor, 0.9, gk); }`
      )
      .replace(
        '#include <metalnessmap_fragment>',
        `#include <metalnessmap_fragment>
        { float gk = smoothstep(uRevealY - uFeather, uRevealY + uFeather, vGWPos.y) * uDarkness;
          metalnessFactor *= (1.0 - gk); }`
      );
  };
  mat.customProgramCacheKey = () => 'gild-reveal';
  return uni;
}

/**
 * Sân khấu tượng 3D.
 * @param {string}   id      slug tượng (public/models/<id>.glb)
 * @param {number}   reveal  0..1 — tiến trình dát vàng (độ sáng toàn thân + mực vàng tràn từ đáy lên)
 * @param {number}   width/height kích thước hiển thị (px CSS)
 * @param {function} onTap   chạm nhanh (không kéo) — dùng cho "chọn tượng" ở Mẫu 2
 * @param {function} onRevealLine  gọi mỗi lần mực tràn màu đổi — trả về vị trí ranh giới
 *                                sáng/tối theo tỉ lệ chiều cao khung (0=đỉnh, 1=đáy)
 * @param {boolean}  full    true = chế độ màn "Xoay xem tượng 3D": xoay dọc + thu phóng + tự quay chậm
 */
export function Statue3DStage({ id, reveal = 0, width, height, onTap, onRevealLine, full = false, style, placeholder }) {
  const hostRef = useRef(null);
  const revealPropRef = useRef(reveal);
  revealPropRef.current = reveal;
  const onLineRef = useRef(onRevealLine);
  onLineRef.current = onRevealLine;

  useEffect(() => {
    const host = hostRef.current;
    if (!host || !width || !height) return undefined;
    let disposed = false;
    let stop = null;

    ensureThree().then(({ THREE }) =>
      loadStatue(id)
        .then((gltf) => {
          if (disposed) return;

          // ── dựng cảnh ──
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

          const pivot = new THREE.Group();
          const model = gltf.scene.clone(true);
          // riêng hoá material từng mesh (texture vẫn dùng chung qua cache) để gắn uniform dát vàng
          const uniList = [];
          model.traverse((o) => {
            if (!o.isMesh) return;
            o.material = Array.isArray(o.material) ? o.material.map((m) => m.clone()) : o.material.clone();
            const mats = Array.isArray(o.material) ? o.material : [o.material];
            for (const m of mats) {
              const uni = patchMaterial(THREE, m);
              if (uni) uniList.push(uni);
            }
          });
          pivot.add(model);
          scene.add(pivot);

          // khung nhìn: canh theo hình cầu ngoại (bền vững khi xoay)
          const box = new THREE.Box3().setFromObject(model);
          const size = box.getSize(new THREE.Vector3());
          const center = box.getCenter(new THREE.Vector3());
          const radius = (size.length() / 2) * 1.04;
          const fovV = (32 * Math.PI) / 180;
          const aspect = width / height;
          const fovMin = aspect < 1 ? Math.min(fovV, 2 * Math.atan(Math.tan(fovV / 2) * aspect)) : fovV;
          const dist = radius / Math.sin(fovMin / 2);
          const az = (24 * Math.PI) / 180;
          const el = (12 * Math.PI) / 180;
          const camera = new THREE.PerspectiveCamera(32, aspect, 0.01, 100);
          const setCam = (zoom) =>
            camera.position.set(
              center.x + dist * zoom * Math.sin(az) * Math.cos(el),
              center.y + dist * zoom * Math.sin(el),
              center.z + dist * zoom * Math.cos(az) * Math.cos(el)
            );
          setCam(1);
          camera.lookAt(center);

          const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
          renderer.setClearColor(0x000000, 0);
          const dpr = Math.min(2, window.devicePixelRatio || 1);
          renderer.setPixelRatio(dpr);
          renderer.setSize(width, height, false);
          renderer.outputColorSpace = THREE.SRGBColorSpace;
          renderer.toneMapping = THREE.ACESFilmicToneMapping;
          renderer.toneMappingExposure = 1.05;
          renderer.domElement.style.width = '100%';
          renderer.domElement.style.height = '100%';
          renderer.domElement.style.display = 'block';
          renderer.domElement.style.touchAction = full ? 'none' : 'pan-y';
          host.appendChild(renderer.domElement);
          // 3D đã sẵn sàng → mờ dần ảnh placeholder đi
          const ph = host.querySelector('img[data-ph]');
          if (ph) {
            ph.style.transition = 'opacity .45s ease';
            ph.style.opacity = '0';
          }

          // ── mực tràn màu gốc: tween 900ms easeOutCubic như lớp clip-path của bản 2D cũ ──
          const spanY = box.max.y - box.min.y;
          const feather = Math.max(spanY * 0.015, 1e-4);
          for (const u of uniList) u.uFeather.value = feather;
          let revealCur = revealPropRef.current;
          let revealFrom = revealCur;
          let revealT0 = 0;
          const applyReveal = () => {
            const y = box.min.y + revealCur * spanY;
            for (const u of uniList) {
              u.uRevealY.value = y;
              // v2.1.2: toàn thân sáng dần theo tiến trình — mỗi lá +1/108 độ sáng,
              // phần trên mực không còn "đen kịt" mà nhạt dần về màu gốc.
              u.uDarkness.value = 1 - revealCur;
            }
            // vị trí ranh giới chiếu lên màn (theo tỉ lệ chiều cao khung) để UI vẽ vệt sáng đúng chỗ
            const p = new THREE.Vector3(center.x, y, center.z).project(camera);
            onLineRef.current?.(Math.min(1, Math.max(0, 1 - (p.y + 1) / 2)));
          };
          applyReveal();

          // ── xoay bằng kéo + thu phóng (full) + tự quay chậm (full) ──
          let dragging = null; // { x0, y0, moved, t0 }
          let yaw = 0;
          let pitch = 0;
          let zoom = 1;
          let lastAct = performance.now();
          const el2 = renderer.domElement;
          const down = (e) => {
            if (e.pointerType === 'mouse' && e.button !== 0) return;
            dragging = { x0: e.clientX, y0: e.clientY, moved: 0, t0: performance.now(), n: 1, cx: e.clientX, cy: e.clientY, d0: zoom };
            el2.setPointerCapture?.(e.pointerId);
          };
          const move = (e) => {
            if (!dragging) return;
            const dx = e.clientX - dragging.cx;
            const dy = e.clientY - dragging.cy;
            dragging.cx = e.clientX;
            dragging.cy = e.clientY;
            dragging.moved += Math.abs(dx) + Math.abs(dy);
            if (dragging.moved > 4 && !full && Math.abs(dx) < Math.abs(dy)) return; // (không full) kéo dọc → để cuộn trang
            if (dragging.moved > 4 && !full && e.cancelable) e.preventDefault?.();
            yaw += dx * 0.008;
            if (full) pitch = Math.max(-0.55, Math.min(0.55, pitch + dy * 0.006));
            pivot.rotation.set(pitch, yaw, 0, 'YXZ');
            lastAct = performance.now();
            needs();
          };
          const up = (e) => {
            if (!dragging) return;
            const quick = performance.now() - dragging.t0 < 400 && dragging.moved < 6;
            dragging = null;
            if (quick && onTap) onTap();
            lastAct = performance.now();
            needs();
            void e;
          };
          const wheel = (e) => {
            if (!full) return;
            e.preventDefault();
            zoom = Math.max(0.7, Math.min(1.6, zoom * (1 + e.deltaY * 0.0012)));
            setCam(zoom);
            lastAct = performance.now();
            needs();
          };
          el2.addEventListener('pointerdown', down);
          el2.addEventListener('pointermove', move);
          el2.addEventListener('pointerup', up);
          el2.addEventListener('pointercancel', up);
          el2.addEventListener('wheel', wheel, { passive: false });
          // chụm 2 ngón thu phóng (full)
          const pinch = (e) => {
            if (!full || !dragging) return;
            if (e.touches?.length === 2) {
              const d = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
              zoom = Math.max(0.7, Math.min(1.6, dragging.d0 * (dragging.n / d)));
              dragging.n = d;
              setCam(zoom);
              lastAct = performance.now();
              needs();
            }
          };
          el2.addEventListener('touchmove', pinch, { passive: true });
          const twoDown = (e) => {
            if (!full) return;
            if (e.touches?.length === 2 && dragging)
              dragging.n = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
          };
          el2.addEventListener('touchstart', twoDown, { passive: true });

          // ── vòng khung hình: chạy khi đang tween mực màu / kéo / (full) tự quay ──
          let raf = 0;
          let lastT = performance.now();
          const REVEAL_MS = 900;
          const needs = () => {
            if (!raf) raf = requestAnimationFrame(frame);
          };
          const frame = (now) => {
            raf = 0;
            const dt = Math.min(0.05, (now - lastT) / 1000);
            lastT = now;
            let busy = false;
            // tween mực màu về revealProp
            const target = revealPropRef.current;
            if (Math.abs(target - revealCur) > 1e-4) {
              if (Math.abs(target - revealFrom) > 1e-4 || !revealT0) {
                revealFrom = revealCur;
                revealT0 = now;
              }
              const u = Math.min(1, (now - revealT0) / REVEAL_MS);
              revealCur = revealFrom + (target - revealFrom) * (1 - Math.pow(1 - u, 3));
              if (u >= 1) revealCur = target;
              applyReveal();
              busy = true;
            }
            // (full) tự quay chậm sau 4 giây không chạm
            if (full && !dragging && now - lastAct > 4000) {
              yaw += dt * 0.12;
              pivot.rotation.y = yaw;
              busy = true;
            }
            renderer.render(scene, camera);
            if (busy || dragging || raf) raf = requestAnimationFrame(frame);
          };
          needs();

          stop = () => {
            cancelAnimationFrame(raf);
            el2.removeEventListener('pointerdown', down);
            el2.removeEventListener('pointermove', move);
            el2.removeEventListener('pointerup', up);
            el2.removeEventListener('pointercancel', up);
            el2.removeEventListener('wheel', wheel);
            el2.removeEventListener('touchmove', pinch);
            el2.removeEventListener('touchstart', twoDown);
            renderer.dispose();
            for (const m of uniList) m.uDark.value?.dispose?.();
            el2.remove();
          };
        })
        .catch(() => {
          /* bỏ qua — placeholder ảnh vẫn hiện */
        })
    );

    return () => {
      disposed = true;
      stop?.();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, width, height, full]);

  return (
    <div ref={hostRef} style={{ position: 'relative', width, height, ...style }}>
      {/* ảnh xem trước hiện trong lúc mô hình 3D đang tải */}
      {placeholder && (
        <img
          data-ph=""
          src={placeholder}
          alt=""
          draggable={false}
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'contain', pointerEvents: 'none' }}
        />
      )}
    </div>
  );
}
