// TAB 3 · MẪU 1 — DÁT VÀNG TÔN TƯỢNG (port của lib/m1/gilding.dart, mockup mau1/s3.png): nền gradient
// vàng kem hào quang + tia sáng + lá vàng bay, TƯỢNG 3D (Meshy, v2.1.0 — thay cho 2 lớp ảnh
// m1_buddha_dark/m1_buddha) kéo ngang xoay được, toàn thân sáng dần theo từng lá + mực
// vàng tràn từ đáy lên (v2.1.2);
// tên tượng (bấm → chọn tượng), thẻ mờ "Tiến độ dát vàng", nút "Gieo duyên dát vàng".
// Giữ nguyên cơ chế: thả lá vàng rơi từ trên xuống → chạm đế tượng → tiến trình +1, nhận 5 lá
// từ tràng hạt, đặt lại (xác nhận). target = 108 (useGilding).
import { useEffect, useRef, useState } from 'react';
import { useN2, Haptic } from '../ds';
import { alpha } from '../palette';
import { useShell } from '../shell';
import { useGilding } from '../data';
import { dateKey, useStore } from '../../lib/store';
import { go } from '../../lib/router';
import { spendLeaves } from '../../lib/economy';
import { appendFlakes, currentStatueId, progressOf, statueById } from '../../lib/gilding';
import { dialog, snack } from '../overlay';
import { Illus, ThemeIllus } from '../illus';
import { Statue3DStage } from '../statue3d';
import { statueThumb } from '../../lib/gilding';
import { M1, K1, M1_FONT, M1_LINE, m1t, mulberry32, useSize } from './parts';

/** Lá vàng bay trang trí (x, y, cỡ, góc — px mockup). */
const FLOATING = [
  [392.0, 215.0, 26.0, 0.35],
  [94.0, 405.0, 22.0, -0.5],
  [392.0, 415.0, 24.0, 0.9],
  [418.0, 300.0, 16.0, 0.2],
  [128.0, 285.0, 14.0, -0.3],
];
/** Đốm sáng nhỏ (tỉ lệ khung, bán kính dp). */
const DOTS = [
  [0.15, 0.3, 1.6],
  [0.78, 0.24, 1.4],
  [0.22, 0.55, 1.2],
  [0.82, 0.5, 1.6],
  [0.3, 0.12, 1.1],
  [0.66, 0.68, 1.3],
  [0.12, 0.78, 1.2],
  [0.9, 0.72, 1.0],
];

/** Tia sáng tỏa từ tâm hào quang + vài đốm lấp lánh (CustomPaint _RaysPainter của bản Dart). */
function M1Rays({ cx, cy, w, h }) {
  const n = 18;
  const maxR = w * 1.4;
  const paths = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + 0.12;
    const half = 0.045 + (i % 3) * 0.012;
    const x1 = cx + maxR * Math.cos(a - half);
    const y1 = cy + maxR * Math.sin(a - half);
    const x2 = cx + maxR * Math.cos(a + half);
    const y2 = cy + maxR * Math.sin(a + half);
    paths.push(`M${cx} ${cy}L${x1} ${y1}L${x2} ${y2}Z`);
  }
  // RadialGradient của bản Dart: Alignment tính theo TOÀN khung nhưng resolve trong hình vuông 2·maxR quanh tâm.
  const gx = cx - maxR + (cx / w) * 2 * maxR;
  const gy = cy - maxR + (cy / h) * 2 * maxR;
  return (
    <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }} aria-hidden="true">
      <defs>
        <radialGradient id="m1-rays" gradientUnits="userSpaceOnUse" cx={gx} cy={gy} r={maxR * 2}>
          <stop offset="0.05" stopColor="#FFFFFF" stopOpacity="0.22" />
          <stop offset="0.6" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>
      </defs>
      {paths.map((d, i) => (
        <path key={i} d={d} fill="url(#m1-rays)" />
      ))}
      {DOTS.map(([fx, fy, r], i) => (
        <circle key={i} cx={`${fx * 100}%`} cy={`${fy * 100}%`} r={r} fill="#FFFFFF" fillOpacity="0.85" />
      ))}
    </svg>
  );
}

/** Thanh tiến độ vàng lấp lánh, lá vàng ở đầu phần đã dát. */
function GildBar({ v }) {
  const n2 = useN2();
  const h = n2.m1(16);
  return (
    <div style={{ position: 'relative', height: h, width: '100%' }}>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: h, backgroundColor: M1.gildBarTrack, borderRadius: 999 }} />
      {v > 0 && (
        <>
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              height: h,
              width: `max(${h}px, ${v * 100}%)`,
              borderRadius: 999,
              background: `linear-gradient(90deg, ${M1.gildBarA} 0%, ${M1.gildBarB} 50%, ${M1.gildBarC} 100%)`,
              boxShadow: '0 0 8px 1px rgba(255,240,168,0.4)',
            }}
          />
          {/* Lá vàng ở đầu phần đã dát */}
          <div style={{ position: 'absolute', left: `calc(${v * 100}% - ${n2.m1(24)}px)`, top: -n2.m1(14), transform: 'rotate(-0.25rad)', pointerEvents: 'none' }}>
            <Illus name="m1_leaf" w={44 * K1} h={51 * K1} />
          </div>
        </>
      )}
    </div>
  );
}

function SecondaryButton({ label, enabled, onTap }) {
  const n2 = useN2();
  return (
    <button
      type="button"
      disabled={!enabled}
      onClick={() => {
        if (!enabled) return;
        Haptic.light();
        onTap();
      }}
      style={{
        flex: 1,
        minWidth: 0,
        height: n2.m1(48),
        borderRadius: n2.m1(12),
        backgroundColor: M1.white,
        border: `${n2.m1(1.2)}px solid ${M1.cardBorder}`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxSizing: 'border-box',
        cursor: enabled ? 'pointer' : 'default',
      }}
    >
      <span style={m1t(n2, 16.5, { weight: 700, color: enabled ? M1.gold : M1.textGrey2, maxLines: 1, overflow: 'ellipsis' })}>{label}</span>
    </button>
  );
}

export default function Gilding() {
  const n2 = useN2();
  const s = n2.s;
  const { top, bottom } = useShell();
  const gild = useGilding();
  const target = gild.target;
  const progress = gild.progress;
  const claimDay = useStore((st) => st.gilding.claimDay);
  const claimedToday = claimDay === dateKey();

  // Lớp nguyên màu tràn từ đáy lên theo tiến trình (TweenAnimationBuilder 900ms easeOutCubic; khung đầu không chạy).
  const ratio = target > 0 ? Math.min(1, progress / target) : 0;
  const [revealed, setRevealed] = useState(ratio);
  useEffect(() => {
    setRevealed(ratio);
  }, [ratio]);

  const rootRef = useRef(null);
  const sectionRef = useRef(null);
  const root = useSize(rootRef);
  const sec = useSize(sectionRef);
  const W = n2.width;
  const H = root.height;

  // ── Lá vàng đang rơi (ticker) ──
  const fallingRef = useRef([]);
  const rafRef = useRef(0);
  const seqRef = useRef(0);
  const completedRef = useRef(progress >= target);
  const rngRef = useRef(mulberry32(20261221));
  const [frame, setFrame] = useState({ now: 0 });

  const toast = (msg) => snack(msg, { bg: '#8C5E14', radius: 14, color: '#FFFFFF', fontSize: n2.m1(17.5), weight: 600, style: { fontFamily: M1_FONT } });

  // Dialog chúc mừng trang trọng khi đủ target/target lá
  const showCompletion = () =>
    dialog({
      dismissible: false,
      background: M1.white,
      title: <div style={{ ...m1t(n2, 24, { weight: 800, height: 1.27 }), textAlign: 'center' }}>Công Đức Viên Mãn</div>,
      body: (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', lineHeight: M1_LINE }}>
          {/* minh họa HOÀN THÀNH = ảnh hoa sen nở */}
          <ThemeIllus subject="lotus_bloom" w={96} h={96} />
          <div style={{ height: 14 * s }} />
          <div style={m1t(n2, 19, { weight: 700, height: 1.5, color: M1.gold })}>Chúc mừng Quý đạo hữu đã hoàn thành dát đủ {target} lá vàng</div>
          <div style={{ height: 8 * s }} />
          <div style={m1t(n2, 17.5, { height: 1.55, color: M1.textGrey })}>Tôn tượng {statueById(currentStatueId()).name} đã trùng tu nguyên màu cổ tự — nguyện công đức vô lượng, tâm tư an yên.</div>
        </div>
      ),
      actions: [{ label: 'Cảm ơn', textStyle: m1t(n2, 18.5, { weight: 800, color: M1.gold }) }],
    });

  const onTick = () => {
    const now = performance.now();
    const remain = [];
    let landed = 0;
    for (const l of fallingRef.current) {
      if (now - l.born >= l.fallSec * 1000) landed++;
      else remain.push(l);
    }
    fallingRef.current = remain;
    if (landed > 0) {
      const id = currentStatueId();
      appendFlakes(id, landed);
      Haptic.selection();
      if (progressOf(id) >= target && !completedRef.current) {
        completedRef.current = true;
        showCompletion();
      }
    }
    setFrame({ now });
    rafRef.current = remain.length ? requestAnimationFrame(tickRef.current) : 0;
  };
  const tickRef = useRef(onTick);
  tickRef.current = onTick;
  const stopTicker = () => {
    cancelAnimationFrame(rafRef.current);
    rafRef.current = 0;
  };
  useEffect(() => stopTicker, []);

  /** Thả 1 lá vàng: tiêu ví 1 lá, lá rơi từ trên xuống chạm đế tượng. */
  const gildOneLeaf = () => {
    if (progress >= target) {
      toast(`Tôn tượng đã được dát đủ ${target} lá vàng`);
      return;
    }
    if (gild.wallet <= 0 || !spendLeaves(1)) {
      toast('Hết lá vàng — Quét lá Cây Đa hoặc hoàn thành tràng hạt 108 để có thêm lá');
      return;
    }
    const r = rngRef.current;
    fallingRef.current.push({
      id: ++seqRef.current,
      xFrac: 0.12 + r() * 0.76,
      swayAmp: 26 + r() * 26,
      swayFreq: 1.1 + r() * 0.9,
      phase: r() * Math.PI * 2,
      fallSec: 3.2 + r() * 1.2,
      size: 25 + r() * 9,
      born: performance.now(),
    });
    if (!rafRef.current) rafRef.current = requestAnimationFrame(tickRef.current);
  };

  /** Nhận 5 lá từ tràng hạt: đủ 108 hạt hôm nay + chưa nhận hôm nay. */
  const claimFromBeads = () => {
    if (gild.claimBeadsReward()) toast('Đã nhận 5 lá vàng từ tràng hạt');
  };

  const confirmReset = async () => {
    const i = await dialog({
      background: M1.white,
      title: <div style={m1t(n2, 24, { weight: 800, height: 1.27 })}>Đặt lại tiến trình?</div>,
      body: <div style={m1t(n2, 19, { height: 1.55, color: M1.textGrey })}>Tôn tượng {gild.statue.name} sẽ quay về màu thô ban đầu — toàn bộ {progress}/{target} lá đã dát được xoá, lá đã dùng không hoàn lại.</div>,
      actions: [
        { label: 'Hủy', textStyle: m1t(n2, 18.5, { weight: 700, color: M1.textGrey }) },
        { label: 'Đặt lại', textStyle: m1t(n2, 18.5, { weight: 800, color: M1.gold }) },
      ],
    });
    if (i !== 1) return;
    fallingRef.current = [];
    stopTicker();
    completedRef.current = false;
    gild.resetStatue(gild.statue.id);
  };

  const pct = Math.round(ratio * 100);
  // Gradient vàng kem CỐ ĐỊNH theo màn (kéo cả dưới status bar), nội dung cuộn phía trên.
  const px = (y) => `${n2.m1(y)}px`;
  const bgLinear = `linear-gradient(180deg, #F2E4C6 ${px(0)}, #F2E4C6 ${px(60)}, #F5E8CB ${px(150)}, #F9EDD6 ${px(300)}, #FCF5E7 ${px(450)}, #FDF8EE ${px(600)}, #FDF8EE ${px(828)}, #FFFFFF 100%)`;
  const rFrac = Math.max(0.3, (n2.m1(230) / H) * 2.2);
  const bgRadial = `radial-gradient(circle ${rFrac * Math.min(W, H)}px at ${W / 2}px ${n2.m1(194.8) + top}px, rgba(255,247,214,0.5) 0%, rgba(255,247,214,0) 100%)`;

  const stageH = n2.m1(47) + n2.m1(366);
  const haloCy = n2.m1(194.8);
  const fallTop = n2.m1(47) + n2.m1(366) - n2.m1(12);
  const now = frame.now;

  return (
    <div ref={rootRef} style={{ position: 'absolute', inset: 0, background: `${bgRadial}, ${bgLinear}`, lineHeight: M1_LINE, display: 'flex', flexDirection: 'column', paddingTop: top, overflow: 'hidden' }}>
      <div className="n2-scroll" style={{ flex: 1, minHeight: 0, paddingBottom: bottom + n2.m1(10) }}>
        {/* ── Phần nền hào quang: tiêu đề, tượng, tên tượng, thẻ tiến độ ── */}
        <div ref={sectionRef} style={{ position: 'relative' }}>
          <M1Rays cx={W / 2} cy={haloCy} w={W} h={sec.height} />

          {/* Vài lá vàng bay */}
          {FLOATING.map(([x, y, sz, r], i) => (
            <div key={i} style={{ position: 'absolute', left: n2.m1(x) - n2.m1(sz) / 2, top: n2.m1(y) - n2.m1(sz) / 2, opacity: 0.92, transform: `rotate(${r}rad)`, pointerEvents: 'none' }}>
              <Illus name="m1_leaf" w={(sz * 48) / 33.5 * K1} h={(sz * 56) / 37.5 * K1} />
            </div>
          ))}

          <div style={{ padding: `${n2.m1(10.8)}px ${n2.m1(26)}px 0 ${n2.m1(26)}px`, display: 'flex', flexDirection: 'row', alignItems: 'flex-start' }}>
            <div style={m1t(n2, 31, { weight: 800 })}>Dát vàng tôn tượng</div>
            <div style={{ width: n2.m1(4) }} />
            <Illus name="m1_leaf" w={40 * K1} h={47 * K1} style={{ marginTop: n2.m1(0.5) }} />
            <div style={{ flex: 1 }} />
            {/* Badge nhỏ "N lá" — ví lá vàng của người dùng */}
            <button
              type="button"
              onClick={() => toast(`Ví lá vàng: ${gild.wallet} lá — quét lá Cây Đa hoặc hoàn thành nhiệm vụ ngày để nhận thêm`)}
              style={{ height: n2.m1(26), padding: `0 ${n2.m1(9)}px 0 ${n2.m1(6)}px`, backgroundColor: alpha('#FFFFFF', 0.7), borderRadius: 999, border: `1px solid ${M1.gildCardBorder}`, display: 'flex', flexDirection: 'row', alignItems: 'center', boxSizing: 'border-box' }}
            >
              <Illus name="m1_leaf" w={12 * K1} h={14 * K1} />
              <div style={{ width: n2.m1(2) }} />
              <span style={m1t(n2, 14.5, { weight: 600, color: M1.gold })}>{gild.wallet} lá</span>
            </button>
          </div>
          <div style={{ paddingLeft: n2.m1(M1.pagePad), ...m1t(n2, 18.5, { color: '#61553B' }) }}>Công đức viên mãn</div>

          {/* Sân khấu tượng: hào quang tròn + lớp chưa dát + lớp đã dát tràn lên */}
          <div style={{ position: 'relative', height: stageH }}>
            <div
              style={{
                position: 'absolute',
                left: W / 2 - n2.m1(75),
                top: n2.m1(47) + n2.m1(65) - n2.m1(75),
                width: n2.m1(150),
                height: n2.m1(150),
                borderRadius: '50%',
                background: 'radial-gradient(circle closest-side, rgba(255,251,226,0.9) 0%, rgba(255,249,218,0.85) 80%, rgba(255,255,250,0.95) 94%, rgba(255,255,250,0) 100%)',
                pointerEvents: 'none',
              }}
            />
            {/* Tượng 3D: kéo ngang để xoay; toàn thân sáng dần từng lá + mực vàng tràn từ đáy lên (v2.1.2) */}
            <div style={{ position: 'absolute', left: (W - n2.m1(304)) / 2, top: n2.m1(47), width: n2.m1(304), height: n2.m1(366) }}>
              <Statue3DStage
                id={gild.statue.id}
                reveal={revealed}
                width={n2.m1(304)}
                height={n2.m1(366)}
                placeholder={statueThumb(gild.statue.id)}
                style={{ position: 'absolute', left: 0, top: 0 }}
              />
            </div>
            {/* Lá vàng đang rơi (từ đỉnh phần nền → chạm đế tượng) */}
            {fallingRef.current.map((leaf) => {
              const secs = (now - leaf.born) / 1000;
              const t = Math.max(0, Math.min(1, secs / leaf.fallSec));
              const sway = Math.sin(secs * leaf.swayFreq * 2 * Math.PI + leaf.phase) * leaf.swayAmp;
              const size = n2.m1(leaf.size);
              const left = Math.min(Math.max(0, leaf.xFrac * W + n2.m1(sway) - size / 2), Math.max(0, W - size));
              const rot = Math.sin(secs * leaf.swayFreq * 2 * Math.PI + leaf.phase + 0.8) * 0.7;
              return (
                <div key={leaf.id} style={{ position: 'absolute', left, top: t * fallTop - size / 2, transform: `rotate(${rot}rad)`, pointerEvents: 'none' }}>
                  <Illus name="gen/g_m1_leaf_big" w={leaf.size * 0.72 * K1} h={leaf.size * K1} />
                </div>
              );
            })}
          </div>

          <div style={{ paddingTop: n2.m1(17.6), display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <button type="button" onClick={() => go('tuong')} style={m1t(n2, 29.5, { weight: 800, textAlign: 'center', paddingLeft: 0, paddingRight: 0, paddingBottom: 0 })}>
              Tôn tượng {gild.statue.name}
            </button>
            <div style={{ ...m1t(n2, 18.5, { color: '#5A564A', align: 'center' }), paddingLeft: n2.m1(20), paddingRight: n2.m1(20), paddingBottom: 0 }}>Thành tâm cúng dường dát vàng tôn tượng</div>
          </div>

          {/* ── Thẻ mờ trắng: tiến độ dát vàng + thanh lấp lánh + lượt gieo duyên ── */}
          <div
            style={{
              margin: n2.m1(25),
              padding: `${n2.m1(19)}px ${n2.m1(20)}px ${n2.m1(21)}px ${n2.m1(23)}px`,
              backgroundColor: alpha('#FFFFFF', 0.72),
              borderRadius: n2.m1(16),
              border: `${n2.m1(1.5)}px solid ${M1.gildCardBorder}`,
              boxSizing: 'border-box',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
            }}
          >
            <div style={m1t(n2, 20, { weight: 700 })}>Tiến độ dát vàng: {pct}%</div>
            <div style={{ height: n2.m1(9.5) }} />
            <GildBar v={ratio} />
            <div style={{ height: n2.m1(9.3) }} />
            <div style={m1t(n2, 16, { color: '#63605A' })}>{gild.totalGilded} lượt gieo duyên</div>
          </div>
        </div>

        {/* ── Phần đáy trắng: nút Gieo duyên dát vàng + hàng nút phụ ── */}
        <div style={{ backgroundColor: M1.white, borderTop: '1px solid #DFD9C9', padding: `${n2.m1(21)}px ${n2.m1(25)}px ${n2.m1(10)}px ${n2.m1(25)}px`, display: 'flex', flexDirection: 'column' }}>
          <button
            type="button"
            onClick={gildOneLeaf}
            className="n2-press"
            style={{ height: n2.m1(59), borderRadius: n2.m1(12), backgroundColor: M1.btnGold, boxShadow: `0 ${n2.m1(3)}px ${n2.m1(10)}px rgba(138,110,62,0.2)`, display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}
          >
            <Illus name="gen/g_m1_pray_white" w={38 * K1} h={42 * K1} />
            <div style={{ width: n2.m1(6) }} />
            <span style={m1t(n2, 21, { weight: 700, color: M1.white })}>Gieo duyên dát vàng</span>
          </button>
          {/* Khoảng đệm như mockup (dưới nút chính là vùng trắng trống tới nav) */}
          <div style={{ height: n2.m1(46) }} />
          <div style={{ display: 'flex', flexDirection: 'row', columnGap: n2.m1(10) }}>
            <SecondaryButton label="Nhận 5 lá (tràng hạt)" enabled={gild.canClaim} onTap={claimFromBeads} />
            <SecondaryButton label="Đặt lại" enabled={progress > 0} onTap={confirmReset} />
          </div>
          <div style={{ height: n2.m1(6) }} />
          <div style={{ ...m1t(n2, 14.5, { color: M1.textGrey, align: 'center' }) }}>{claimedToday ? 'Đã nhận 5 lá vàng từ tràng hạt hôm nay' : 'Cần hoàn thành vòng tràng hạt 108 hôm nay để nhận 5 lá'}</div>
        </div>
      </div>
    </div>
  );
}
