// TAB 3 — DÁT VÀNG (mẫu 3, port của lib/m3/gilding.dart): nền nắng mai, TƯỢNG 3D (Meshy, v2.1.0 —
// kéo ngang xoay, toàn thân sáng dần từng lá + mực vàng tràn từ đáy lên trong shader, v2.1.2)
// với hào quang +
// lá vàng bay, thẻ tiến trình, thẻ gieo duyên (+1 lá / +5 lá), nút dát vàng, hồi hướng công đức;
// phía dưới là Đặt lại. Cơ chế: thả lá → lá rơi từ trên xuống → chạm đế → tiến trình +1
// (useGilding: target = 108 lá cho một tượng).
import { useEffect, useRef, useState } from 'react';
import { spendLeaves } from '../../lib/economy';
import { useGilding } from '../data';
import { useShell } from '../shell';
import { dialog } from '../overlay';
import { Illus } from '../illus';
import { MIcon } from '../icons';
import { Haptic } from '../ds';
import { M3C, kM3, clamp, useM3, Tap, M3Card, M3Pill, toast, m3Confirm, M3Star, M3Sparkles, m3Rng, M3_ICON, sowShadow, ctaShadow } from './parts';
import { Statue3DStage } from '../statue3d';
import { statueThumb } from '../../lib/gilding';
import { showStatueSheet } from '../gilding-ui';

const REVEAL_MS = 900; // lớp vàng tràn lên trong 0.9 giây

/** Lá vàng tĩnh quanh tượng (vị trí + kích thước phần nhìn thấy, px mockup). */
const STATIC_LEAVES = [
  { x: 118, y: 232, w: 28, h: 30, rot: -0.5 },
  { x: 348, y: 190, w: 50, h: 46, rot: 0.5 },
  { x: 383, y: 288, w: 30, h: 32, rot: 0.9 },
  { x: 82, y: 372, w: 42, h: 38, rot: -0.8 },
];

export default function Gilding() {
  const { top, bottom } = useShell();
  const { n2, s, m3, m3y, dx, t } = useM3();
  const g = useGilding();
  const gRef = useRef(g);
  gRef.current = g;

  const [now, setNow] = useState(0); // mốc thời gian của khung hình đang vẽ
  const [lineFrac, setLineFrac] = useState(null); // vị trí vệt sáng mực tràn màu (tỉ lệ khung tượng 3D)
  const fallingRef = useRef([]); // các lá đang rơi
  const revealRef = useRef(g.progress / g.target); // giá trị hiện tại của lớp tràn (0..1)
  const revealAnim = useRef(null); // { from, to, t0 }
  const completedShown = useRef(g.progress >= g.target);
  const statueIdRef = useRef(g.statue.id);
  const rng = useRef(null);
  const tickRef = useRef(0);

  // ── Vòng lặp khung hình: lá rơi chạm đế → tiến trình +1; lớp vàng tràn lên ──
  const step = () => {
    const st = gRef.current;
    const nowMs = performance.now();
    let landed = 0;
    const keep = [];
    for (const l of fallingRef.current) {
      if ((nowMs - l.born) / (l.fallSec * 1000) >= 1) landed++;
      else keep.push(l);
    }
    if (landed > 0) {
      fallingRef.current = keep;
      // Lá chạm đế tượng → tiến trình +1 → lớp tràn màu theo tiến trình mới.
      const after = Math.min(st.progress + landed, st.target);
      st.appendFlakes(st.statue.id, landed);
      Haptic.selection();
      if (after >= st.target && !completedShown.current) {
        completedShown.current = true;
        showCompletion();
      }
    }
    const ra = revealAnim.current;
    if (ra) {
      const u = clamp((nowMs - ra.t0) / REVEAL_MS, 0, 1);
      revealRef.current = ra.from + (ra.to - ra.from) * u;
      if (u >= 1) revealAnim.current = null;
    }
    setNow(nowMs);
    if (fallingRef.current.length || revealAnim.current) tickRef.current = requestAnimationFrame(step);
    else tickRef.current = 0;
  };
  const ensureLoop = () => {
    if (!tickRef.current) tickRef.current = requestAnimationFrame(step);
  };
  useEffect(() => () => cancelAnimationFrame(tickRef.current), []);

  // Đổi tượng → nhảy ngay tới tiến trình của tượng đó (như _load() của Dart: lá đang rơi vẫn tiếp tục
  // rơi và đáp lên tượng mới); tiến trình đổi → lớp vàng tràn dần lên.
  useEffect(() => {
    const target = clamp(g.progress / g.target, 0, 1);
    if (g.statue.id !== statueIdRef.current) {
      statueIdRef.current = g.statue.id;
      completedShown.current = g.progress >= g.target;
      revealAnim.current = null;
      revealRef.current = target;
      setNow(performance.now());
      return;
    }
    if (Math.abs(target - revealRef.current) > 1e-6) {
      revealAnim.current = { from: revealRef.current, to: target, t0: performance.now() };
      ensureLoop();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [g.progress, g.target, g.statue.id]);

  // ── Thả 1 lá vàng: tiêu ví 1 lá, lá rơi từ trên xuống chạm đế tượng ──
  const gildOneLeaf = () => {
    Haptic.light();
    if (g.progress >= g.target) {
      toast(n2, `Tôn tượng đã được dát đủ ${g.target} lá vàng`);
      return;
    }
    if (g.wallet <= 0) {
      toast(n2, 'Hết lá vàng — Quét lá Cây Đa hoặc hoàn thành tràng hạt 108 để có thêm lá');
      return;
    }
    if (!spendLeaves(1)) return;
    rng.current ??= m3Rng(20261217);
    const r = rng.current;
    fallingRef.current.push({
      xFrac: 0.08 + r() * 0.84,
      swayAmp: 22 + r() * 22,
      swayFreq: 1.1 + r() * 0.9,
      phase: r() * Math.PI * 2,
      fallSec: 3.2 + r() * 1.2, // 3.2–4.4 giây
      size: 26 + r() * 10,
      born: performance.now(),
    });
    ensureLoop();
  };

  // ── Nhận 5 lá từ tràng hạt: chỉ khi niệm đủ 108 hôm nay và chưa nhận hôm nay ──
  const claimFromBeads = () => {
    if (!g.canClaim) {
      toast(n2, g.beadsDone ? 'Đã nhận 5 lá vàng từ tràng hạt hôm nay' : 'Cần hoàn thành vòng tràng hạt 108 hôm nay để nhận');
      return;
    }
    Haptic.light();
    if (g.claimBeadsReward()) toast(n2, 'Đã nhận 5 lá vàng từ tràng hạt');
  };

  const confirmReset = async () => {
    Haptic.selection();
    const ok = await m3Confirm(n2, {
      title: 'Đặt lại tiến trình?',
      body: `Tôn tượng ${g.statue.name} sẽ quay về màu thô ban đầu — toàn bộ ${g.progress}/${g.target} lá đã dát được xoá, lá đã dùng không hoàn lại.`,
      ok: 'Đặt lại',
    });
    if (!ok) return;
    g.resetStatue(g.statue.id);
    fallingRef.current = [];
    revealAnim.current = null;
    revealRef.current = 0;
    completedShown.current = false;
    setNow(performance.now());
  };

  // ── Dialog chúc mừng trang trọng khi đủ lá ──
  function showCompletion() {
    const st = gRef.current;
    dialog({
      dismissible: false,
      background: M3C.card,
      style: { borderRadius: n2.dx(18) },
      title: <div style={{ fontSize: 17 * s, fontWeight: 700, color: M3C.ink, textAlign: 'center', lineHeight: 1.265 }}>Công Đức Viên Mãn</div>,
      body: (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <Illus name="gen/g_m3_lotus_bloom" w={96} h={96} />
          <div style={{ height: 14 * s }} />
          <div style={{ fontSize: 13.5 * s, color: M3C.primaryDark, fontWeight: 700, lineHeight: 1.5, textAlign: 'center' }}>Chúc mừng Quý đạo hữu đã hoàn thành dát đủ {st.target} lá vàng</div>
          <div style={{ height: 8 * s }} />
          <div style={{ fontSize: 12.5 * s, color: M3C.inkSub, lineHeight: 1.55, textAlign: 'center' }}>Tôn tượng {st.statue.name} đã trùng tu nguyên màu cổ tự — nguyện công đức vô lượng, tâm tư an yên.</div>
        </div>
      ),
      actions: [{ label: 'Cảm ơn', textStyle: { fontSize: 14 * s, fontWeight: 700, color: M3C.primaryDark } }],
      actionsStyle: { marginTop: 24, marginBottom: -10, justifyContent: 'flex-end' },
    });
  }

  // ── Hồi hướng công đức: nội dung + chia sẻ ──
  const dedicate = () => {
    Haptic.light();
    const pct = clamp(Math.trunc((g.progress * 100) / g.target), 0, 100);
    const text =
      `Hồi hướng công đức\n` +
      `Con nguyện đem công đức dát ${g.progress} lá vàng (${pct}%) lên tôn tượng ${g.statue.name}, ` +
      'dâng lên chư Phật, Bồ Tát và hồi hướng cho cha mẹ, thân bằng, quyến thuộc cùng tất cả chúng sinh đều được an lạc, tuệ giác khai mở.\n\n' +
      'Nam Mô A Di Đà Phật';
    dialog({
      background: M3C.card,
      style: { borderRadius: n2.dx(18) },
      title: (
        <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
          <Illus name="gen/g_m3_pray_lotus" w={25} h={29} />
          <div style={{ width: 8 * s }} />
          <span style={{ fontSize: 17 * s, fontWeight: 700, color: M3C.ink, lineHeight: 1.265 }}>Hồi hướng công đức</span>
        </div>
      ),
      body: <div style={{ fontSize: 13.5 * s, color: M3C.inkSub, lineHeight: 1.55, whiteSpace: 'pre-line' }}>{text}</div>,
      actions: [
        { label: 'Đóng', textStyle: { fontSize: 14 * s, fontWeight: 600, color: M3C.inkSub } },
        {
          label: (
            <span style={{ display: 'inline-flex', flexDirection: 'row', alignItems: 'center' }}>
              <svg viewBox="0 0 24 24" width={18 * s} height={18 * s} style={{ fill: M3C.primaryDark }} aria-hidden="true">
                <path d={M3_ICON.share_outlined} />
              </svg>
              <span style={{ marginLeft: 6 * s }}>Chia sẻ</span>
            </span>
          ),
          textStyle: { fontSize: 14 * s, fontWeight: 700, color: M3C.primaryDark },
          onPress: () => shareText(text),
        },
      ],
      actionsStyle: { marginTop: 24, marginBottom: -10 },
    });
  };

  const shareText = async (text) => {
    const full = `${text}\n— Tịnh Liên Bồ Đề`;
    try {
      if (navigator.share) {
        await navigator.share({ text: full });
        return;
      }
    } catch (e) {
      if (e && e.name === 'AbortError') return;
    }
    try {
      await navigator.clipboard.writeText(full);
      toast(n2, 'Đã sao chép lời hồi hướng');
    } catch (e) {
      /* không chia sẻ được */
    }
  };

  const pct = clamp(Math.trunc((g.progress * 100) / g.target), 0, 100);
  const textW = (size, color, weight, ls = 0) => t(size, { color, weight, height: 1.265, letterSpacing: ls, maxLines: 1, overflow: 'ellipsis' });

  // ── Khung tượng (px mockup: vùng 514×326, tượng 280×326 tại x=126) ──
  const W = m3(514);
  const H = m3(326);
  const bx = m3(126);
  const bw = m3(280);
  const bh = m3(326);
  const v = clamp(revealRef.current, 0, 1);

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        background: `linear-gradient(180deg, #F0D38D 0%, #F4D793 14%, #F5DFA6 27%, #FAE9BC 43%, #FCF1CF 59%, #FEF5D9 82%, #FEF4DB 100%)`,
      }}
    >
      <MorningLight />
      <div className="n2-scroll" style={{ position: 'absolute', inset: 0, overflowY: 'auto', overflowX: 'hidden', paddingTop: top, paddingBottom: bottom }}>
        {/* ═══ Phần nhìn thấy trong mockup (toạ độ px) ═══ */}
        <div style={{ position: 'relative', height: m3y(980) }}>
          <div style={{ position: 'absolute', left: m3(26), top: m3y(110) - dx(20), ...textW(20, M3C.ink, 700) }}>Dát vàng</div>
          <div style={{ position: 'absolute', left: m3(26), top: m3y(141) - dx(14), ...textW(14, M3C.inkSubGold, 400) }}>Gieo duyên tạo phước tôn tượng</div>
          {/* Badge ví lá góc phải tiêu đề */}
          <div style={{ position: 'absolute', left: 0, right: m3(25), top: m3(92), display: 'flex', justifyContent: 'flex-end' }}>
            <M3Pill
              label={`${g.wallet} lá`}
              onTap={() => toast(n2, `Ví lá vàng: ${g.wallet} lá — quét lá Cây Đa hoặc hoàn thành nhiệm vụ để có thêm`)}
              iconWidget={<Illus name="m1_leaf" w={15} h={18} />}
              bg="rgba(255,247,225,0.8)"
              line={M3C.goldLine}
              color={M3C.inkGold}
              weight={600}
              size={12.5}
              paddingH={10}
              paddingV={5}
            />
          </div>

          {/* Khung tượng: hào quang, lá tĩnh, lấp lánh, tượng 3D sáng dần từng lá + mực vàng tràn từ đáy (v2.1.2), lá đang rơi */}
          <div style={{ position: 'absolute', left: 0, right: 0, top: m3y(178), height: H, pointerEvents: 'none' }}>
            <div
              style={{
                position: 'absolute',
                left: bx + m3(132) - m3(120),
                top: m3(62) - m3(120),
                width: m3(240),
                height: m3(240),
                borderRadius: '50%',
                // RadialGradient của Flutter: alpha giảm tuyến tính từ 0.45 ở tâm về 0 đúng tại mép khối
                // (đo từ golden) → CSS dùng `circle closest-side` (mặc định farthest-corner sẽ rộng hơn √2 lần)
                background: 'radial-gradient(circle closest-side, rgba(255,255,255,0.45) 0%, rgba(255,255,255,0) 100%)',
              }}
            />
            {STATIC_LEAVES.map((l, i) => (
              <div key={i} style={{ position: 'absolute', left: m3(l.x + l.w / 2 - (l.h * 1.06 * 0.7) / 2), top: m3(l.y - 178 + l.h / 2 - (l.h * 1.06) / 2), transform: `rotate(${l.rot}rad)` }}>
                <Illus name="gen/g_m3_leaf_big" w={l.h * 1.06 * 0.7 * kM3} h={l.h * 1.06 * kM3} />
              </div>
            ))}
            <M3Sparkles width={W} height={H} />
            {/* Tượng 3D (v2.1.0): kéo ngang xoay được (cha pointerEvents:none nên phải bật lại) */}
            <div style={{ position: 'absolute', left: bx, top: 0, width: bw, height: bh, pointerEvents: 'auto' }}>
              <Statue3DStage
                id={g.statue.id}
                reveal={v}
                width={bw}
                height={bh}
                placeholder={statueThumb(g.statue.id)}
                onRevealLine={setLineFrac}
                style={{ position: 'absolute', left: 0, top: 0 }}
              />
              {/* vệt sáng mực tràn màu — bám đúng ranh giới sáng/tối đang chạy trên tượng 3D */}
              {lineFrac != null && v > 0 && v < 1 && (
                <div
                  style={{
                    position: 'absolute',
                    left: 0,
                    right: 0,
                    top: bh * lineFrac - dx(2),
                    height: dx(4),
                    background: `linear-gradient(90deg, #FFF3C7, ${M3C.primary})`,
                    boxShadow: `0 0 ${dx(14)}px ${dx(1)}px rgba(233,162,70,0.55)`,
                    pointerEvents: 'none',
                    transition: 'top .35s ease-out',
                  }}
                />
              )}
            </div>
            {fallingRef.current.map((l, i) => {
              const lt = clamp((now - l.born) / (l.fallSec * 1000), 0, 1);
              const secs = (now - l.born) / 1000;
              const sway = Math.sin(secs * l.swayFreq * 2 * Math.PI + l.phase) * l.swayAmp;
              const size = l.size * kM3;
              const fallTop = H - dx(20) - size * 0.72;
              const left = clamp(l.xFrac * W + sway * s - size / 2, 0, W - size);
              const rot = Math.sin(secs * l.swayFreq * 2 * Math.PI + l.phase + 0.8) * 0.7;
              return (
                <div key={l.born + '-' + i} style={{ position: 'absolute', left, top: lt * fallTop - size * 0.3, transform: `rotate(${rot}rad)` }}>
                  <Illus name="gen/g_m3_leaf_big" w={(size * 0.78) / s} h={(size * 0.78 * 1.42) / s} />
                </div>
              );
            })}
          </div>

          {/* Thẻ trắng: tên tượng · % dát vàng · thanh tiến độ · tổng lá */}
          <M3Card onTap={() => showStatueSheet()} radius={20} style={{ position: 'absolute', left: m3(25), top: m3y(495), width: m3(465), height: m3(159), overflow: 'hidden' }}>
            <div style={{ position: 'absolute', left: m3(24), top: m3(44) - dx(18), ...textW(18, M3C.ink, 700) }}>Tôn tượng {g.statue.name}</div>
            <div style={{ position: 'absolute', left: m3(24), top: m3(77) - dx(14), ...textW(14, M3C.inkGrey, 400) }}>Đã dát vàng {pct}%</div>
            <div style={{ position: 'absolute', left: m3(24), top: m3(92), width: m3(416), height: m3(12), borderRadius: 999, backgroundColor: M3C.gildBarTrack, overflow: 'hidden' }}>
              <div style={{ width: `${clamp(pct / 100, 0, 1) * 100}%`, height: '100%', borderRadius: 999, background: `linear-gradient(90deg, ${M3C.gildBarFillA}, ${M3C.gildBarFillB})` }} />
            </div>
            <div style={{ position: 'absolute', left: m3(24), top: m3(131) - dx(14), ...textW(14, M3C.inkBody, 400) }}>{g.totalGilded} lá vàng đã được gieo duyên</div>
          </M3Card>

          {/* Thẻ vàng gradient: gieo duyên + chip +1 lá / +5 lá + lá lớn */}
          <div
            style={{
              position: 'absolute',
              left: m3(25),
              top: m3y(679),
              width: m3(465),
              height: m3(127),
              borderRadius: m3(20),
              background: `linear-gradient(90deg, ${M3C.goldCardA} 0%, ${M3C.goldCardB} 50%, ${M3C.goldCardC} 100%)`,
              border: `${dx(2)}px solid ${M3C.goldLine}`,
              boxShadow: sowShadow,
              overflow: 'hidden',
              boxSizing: 'border-box',
            }}
          >
            <Illus name="gen/g_m3_leaf_big" w={114 * 1.06 * 0.7 * kM3} h={114 * 1.06 * kM3} style={{ position: 'absolute', left: m3(367.2 - (114 * 1.06 * 0.7) / 2), top: m3(52 - (114 * 1.06) / 2) }} />
            <M3Star sizePx={16} style={{ position: 'absolute', left: m3(345), top: m3(22) }} />
            <M3Star sizePx={10} style={{ position: 'absolute', left: m3(398), top: m3(98) }} />
            <div style={{ position: 'absolute', left: m3(24), top: m3(44) - dx(16.5), ...textW(16.5, M3C.ink, 700) }}>Gieo duyên dát lá vàng</div>
            <div style={{ position: 'absolute', left: m3(23), top: m3(64), display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
              <LeafChip label="+1 lá" onTap={gildOneLeaf} enabled />
              <div style={{ width: m3(13) }} />
              <LeafChip label="+5 lá" onTap={claimFromBeads} enabled={g.canClaim} />
            </div>
          </div>

          {/* Nút dát vàng */}
          <Tap
            onTap={gildOneLeaf}
            style={{
              position: 'absolute',
              left: m3(25),
              top: m3y(832),
              width: m3(465),
              height: m3(66),
              borderRadius: m3(20),
              background: 'linear-gradient(180deg, #E7A044 0%, #ECA347 100%)',
              boxShadow: ctaShadow,
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Illus name="gen/g_m1_leaf_white" w={20} h={26} />
            <div style={{ width: dx(8) }} />
            <span style={textW(16.5, M3C.ctaText, 700)}>Dát vàng tôn tượng</span>
          </Tap>

          {/* Nút hồi hướng công đức */}
          <Tap
            onTap={dedicate}
            style={{
              position: 'absolute',
              left: m3(25),
              top: m3y(915),
              width: m3(465),
              height: m3(66),
              borderRadius: m3(20),
              backgroundColor: M3C.creamBtnBg,
              border: `${dx(1.5)}px solid ${M3C.creamBtnLine}`,
              boxSizing: 'border-box',
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Illus name="gen/g_m3_pray_lotus" w={20} h={24} />
            <div style={{ width: dx(8) }} />
            <span style={textW(16.5, M3C.inkRust, 700)}>Hồi hướng công đức</span>
          </Tap>
        </div>

        {/* ═══ Phần bổ sung (cuộn xuống mới thấy) ═══ */}
        <div style={{ padding: `${m3(74)}px ${m3(25)}px ${m3(16)}px` }}>
          <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
            <Illus name="m1_leaf" w={16} h={20} />
            <div style={{ width: 8 * s }} />
            <div style={{ flex: 1, ...t(12.5, { color: M3C.inkSubGold, height: 1.265 }) }}>Mỗi lá gieo duyên +1% tiến trình · ví hiện có {g.wallet} lá</div>
          </div>
          <div style={{ height: m3(14) }} />
          <Tap
            onTap={g.progress > 0 ? confirmReset : undefined}
            style={{
              height: m3(50),
              backgroundColor: M3C.card,
              borderRadius: m3(20),
              border: `${dx(1.5)}px solid ${M3C.outlineLine}`,
              boxSizing: 'border-box',
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <MIcon name="restart_alt" size={18 * s} color={M3C.inkBtnOutline} />
            <div style={{ width: 6 * s }} />
            <span style={textW(14.5, M3C.inkBtnOutline, 600)}>Đặt lại</span>
          </Tap>
        </div>
      </div>
    </div>
  );
}

/** Chip pill cỡ cố định 74×40px (mockup), chữ giữa. */
function LeafChip({ label, onTap, enabled }) {
  const { m3, dx, t } = useM3();
  return (
    <Tap onTap={onTap} style={{ width: m3(74), height: m3(40), borderRadius: 999, border: `${dx(1.5)}px solid ${M3C.goldLine}`, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: enabled ? 1 : 0.45, boxSizing: 'border-box' }}>
      <span style={t(15, { color: M3C.inkGold, weight: 600, height: 1.265 })}>{label}</span>
    </Tap>
  );
}

/** Nắng mai: quầng sáng góc phải trên + các tia sáng chéo (_MorningLightPainter). */
function MorningLight() {
  const ref = useRef(null);
  const [size, setSize] = useState({ w: 390, h: 844 });
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const upd = () => setSize({ w: el.clientWidth || 390, h: el.clientHeight || 844 });
    upd();
    const ro = typeof ResizeObserver === 'function' ? new ResizeObserver(upd) : null;
    ro?.observe(el);
    return () => ro?.disconnect();
  }, []);
  const { w, h } = size;
  const sun = { x: w * 0.99, y: -h * 0.03 };
  const R = w * 0.62;
  const len = w * 1.5;
  const rays = [0, 1, 2, 3].map((i) => {
    const a1 = 2.0 + i * 0.2; // rad, hướng xuống trái
    const a2 = a1 + 0.12;
    return `M${sun.x} ${sun.y} L${sun.x + Math.cos(a1) * len} ${sun.y + Math.sin(a1) * len} L${sun.x + Math.cos(a2) * len} ${sun.y + Math.sin(a2) * len} Z`;
  });
  return (
    <svg ref={ref} width="100%" height="100%" viewBox={`0 0 ${w} ${h}`} style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }} aria-hidden="true">
      <defs>
        <radialGradient id="m3-sun" gradientUnits="userSpaceOnUse" cx={sun.x} cy={sun.y} r={R}>
          <stop offset="0" stopColor="#FDFDF0" />
          <stop offset="0.4" stopColor="#FFFFFF" stopOpacity="0.55" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="m3-ray" gradientUnits="userSpaceOnUse" x1={w} y1={0} x2={0} y2={h}>
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.2" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
      </defs>
      <circle cx={sun.x} cy={sun.y} r={R} fill="url(#m3-sun)" />
      {rays.map((d, i) => (
        <path key={i} d={d} fill="url(#m3-ray)" />
      ))}
    </svg>
  );
}
