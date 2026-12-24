// MẪU 2 · s3 — DÁT VÀNG TƯỢNG PHẬT (port của lib/m2/gilding.dart): nền trắng ngọc + hào quang vàng
// champagne sau tượng; thẻ tiến độ (thanh gradient teal→vàng + mốc 0/⅓/⅔/100%), thẻ phát tâm (nút +
// chip 1/5/10/Tùy tâm), hiệu ứng lá vàng rơi → chạm đáy → tiến trình +1 → lớp nguyên màu tràn từ đáy lên.
// Số lá dát trọn một tượng = useGilding().target (108) thay 100 của bản Dart.
import { Fragment, useEffect, useRef, useState } from 'react';
import { useN2, Haptic } from '../ds';
import { useShell } from '../shell';
import { back, go } from '../../lib/router';
import { dateKey, useStore } from '../../lib/store';
import { spendLeaves } from '../../lib/economy';
import { useGilding } from '../data';
import { dialog } from '../overlay';
import { Illus, ThemeIllus } from '../illus';
import { MIcon } from '../icons';
import { M2C, M2Card, M2Icon, m2Buddha, m2Toast, kM2, useM2Text, lerpColor } from './parts';

/** Đốm sáng nhỏ (sparkle) quanh tượng: x, y (px mockup, toạ độ sân khấu), bán kính. */
const SPARKLES = [
  [132, 217, 3.5], [147, 275, 2.5], [95, 275, 2.0], [345, 285, 3.0], [370, 265, 2.5], [355, 325, 2.5], [395, 310, 2.0], [80, 350, 3.0],
  [72, 420, 2.5], [345, 360, 2.5], [305, 220, 2.0], [240, 215, 1.8], [150, 180, 2.0], [300, 420, 2.5], [110, 440, 2.0], [400, 400, 2.0],
];
const MS_TEAL = '#47958A';
const MS_GOLD = '#EBC876';
const MS_GRAY = '#D9DDE0';
const CHOICES = [
  [1, '1 lá vàng'],
  [5, '5 lá vàng'],
  [10, '10 lá vàng'],
];

/** Hàm ngẫu nhiên có hạt giống (thay math.Random(20261222) của Dart — chỉ cần ổn định). */
function mulberry32(a) {
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
/** Tiến độ rơi 0..1 (đến 1 là chạm đế tượng). */
const leafT = (leaf, nowSec) => clamp((nowSec - leaf.born - leaf.delaySec) / leaf.fallSec, 0, 1);

export default function Gilding() {
  const n2 = useN2();
  const s = n2.s;
  const m = n2.m2;
  const t = useM2Text();
  const { top, bottom } = useShell();
  const g = useGilding();
  const { statue, progress, wallet, target, canClaim } = g;
  const claimedToday = useStore((st) => st.gilding.claimDay) === dateKey();

  // ── trạng thái hiệu ứng ──
  const [reveal, setReveal] = useState(() => clamp(progress / target, 0, 1)); // mực tràn màu 0..1
  const revealRef = useRef(reveal);
  const revealRaf = useRef(0);
  const [falling, setFalling] = useState([]); // lá đang rơi
  const fallingRef = useRef([]);
  const [now, setNow] = useState(0);
  const tickerRef = useRef(0);
  const [pick, setPick] = useState(-1); // -1 = chưa chọn chip (thả 1 lá) · 1/5/10 · 0 = Tùy tâm
  const [completedShown, setCompletedShown] = useState(progress >= target);
  const completedRef = useRef(completedShown);
  const progressRef = useRef(progress);
  const rngRef = useRef(mulberry32(20261222));
  const seqRef = useRef(0);
  const gRef = useRef(g);
  gRef.current = g;

  useEffect(() => {
    progressRef.current = progress;
  }, [progress]);

  // Đổi tượng (bảng chọn tượng) → nạp mực tràn màu trực tiếp, không chạy hiệu ứng
  useEffect(() => {
    const gg = gRef.current;
    progressRef.current = gg.progress;
    setRevealNow(clamp(gg.progress / gg.target, 0, 1));
    completedRef.current = gg.progress >= gg.target;
    setCompletedShown(completedRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [statue.id]);

  useEffect(
    () => () => {
      cancelAnimationFrame(tickerRef.current);
      cancelAnimationFrame(revealRaf.current);
    },
    []
  );

  function setRevealNow(v) {
    cancelAnimationFrame(revealRaf.current);
    revealRef.current = v;
    setReveal(v);
  }
  /** Mực tràn màu chạy tới `to` trong 900ms (easeOutCubic) như AnimationController.animateTo. */
  function animateReveal(to) {
    cancelAnimationFrame(revealRaf.current);
    const from = revealRef.current;
    const t0 = performance.now();
    const ms = 900;
    const step = (nw) => {
      const p = Math.min(1, (nw - t0) / ms);
      const v = from + (to - from) * (1 - Math.pow(1 - p, 3));
      revealRef.current = v;
      setReveal(v);
      if (p < 1) revealRaf.current = requestAnimationFrame(step);
    };
    revealRaf.current = requestAnimationFrame(step);
  }

  function ensureTicker() {
    if (tickerRef.current) return;
    const tick = () => {
      const nowSec = performance.now() / 1000;
      let landed = 0;
      const rest = [];
      for (const leaf of fallingRef.current) {
        if (leafT(leaf, nowSec) >= 1) landed++;
        else rest.push(leaf);
      }
      fallingRef.current = rest;
      setFalling(rest);
      setNow(nowSec);
      if (landed > 0) onLanded(landed);
      if (rest.length) tickerRef.current = requestAnimationFrame(tick);
      else tickerRef.current = 0;
    };
    tickerRef.current = requestAnimationFrame(tick);
  }
  function stopTicker() {
    cancelAnimationFrame(tickerRef.current);
    tickerRef.current = 0;
  }

  /** Lá chạm đế tượng → tiến trình +landed → lớp tràn màu vẽ lại → ghi lá vào kho. */
  function onLanded(landed) {
    const gg = gRef.current;
    const np = Math.min(progressRef.current + landed, gg.target);
    progressRef.current = np;
    animateReveal(clamp(np / gg.target, 0, 1));
    gg.appendFlakes(gg.statue.id, landed);
    Haptic.selection();
    if (np >= gg.target && !completedRef.current) {
      completedRef.current = true;
      setCompletedShown(true);
      showCompletion(gg.statue.name, gg.target);
    }
  }

  // ── Thả n lá: tiêu ví, lá rơi từ trên xuống chạm đế tượng ──
  function drop(n) {
    Haptic.light();
    const gg = gRef.current;
    const prog = progressRef.current;
    if (prog >= gg.target) {
      m2Toast(`Tôn tượng đã được dát đủ ${gg.target} lá vàng`);
      return;
    }
    if (gg.wallet <= 0) {
      suggestLeaves();
      return;
    }
    // Số lá thả thực tế: không vượt ví, không vượt chỗ còn lại của tượng (tính cả lá đang rơi)
    const room = gg.target - prog - fallingRef.current.length;
    const count = Math.min(Math.min(n, gg.wallet), room);
    if (count <= 0) {
      m2Toast(`Tôn tượng chỉ còn nhận ${room} lá vàng nữa`);
      return;
    }
    if (count < n) {
      m2Toast(n > gg.wallet ? `Ví chỉ còn ${gg.wallet} lá — đã thả hết ${count} lá` : `Tôn tượng chỉ còn nhận ${room} lá — đã thả ${count} lá`);
    }
    const rnd = rngRef.current;
    const nowSec = performance.now() / 1000;
    const add = Array.from({ length: count }, (_, i) => ({
      id: ++seqRef.current,
      xFrac: 0.2 + rnd() * 0.6,
      swayAmp: 14 + rnd() * 14,
      swayFreq: 0.8 + rnd() * 0.6,
      phase: rnd() * Math.PI * 2,
      fallSec: 3.0 + rnd() * 1.2, // 3.0–4.2 giây
      size: 16 + rnd() * 6,
      delaySec: i * 0.22,
      born: nowSec,
    }));
    fallingRef.current = [...fallingRef.current, ...add];
    setFalling(fallingRef.current);
    setNow(nowSec);
    spendLeaves(count);
    ensureTicker();
  }

  const btnText = (color, weight) => ({ ...t(15, { weight, color }) });

  // ── Tùy tâm: nhập số lá ──
  async function pickCustom() {
    let value = pick > 0 ? String(pick) : '';
    const gg = gRef.current;
    const i = await dialog({
      title: <div style={t(19, { weight: 700 })}>Tùy tâm — số lá vàng</div>,
      body: <CustomBody initial={value} leaves={gg.wallet} onChange={(v) => (value = v)} />,
      actions: [
        { label: 'Hủy', textStyle: btnText(M2C.ink2, 700) },
        { label: 'Phát tâm', textStyle: btnText(M2C.teal, 800) },
      ],
    });
    if (i !== 1) return;
    const nValue = parseInt(value, 10);
    if (!nValue || nValue <= 0) return;
    drop(nValue);
  }

  // ── Hết lá: gợi ý cách nhận thêm lá ──
  async function suggestLeaves() {
    const gg = gRef.current;
    const i = await dialog({
      title: <div style={t(19, { weight: 700 })}>Hết lá vàng</div>,
      body: <div style={t(15, { color: M2C.ink2, height: 1.5 })}>Quét lá Cây Đa ở Trang chủ hoặc hoàn thành vòng tràng hạt 108 hôm nay để nhận thêm lá vàng.</div>,
      actions: [{ label: 'Đóng', textStyle: btnText(M2C.ink2, 700) }, ...(gg.canClaim ? [{ label: 'Nhận 5 lá (tràng hạt)', textStyle: btnText(M2C.teal, 800) }] : [])],
    });
    if (i === 1) claimFromBeads();
  }

  // ── Nhận 5 lá từ tràng hạt: chỉ khi beads_today ≥ 108 và chưa nhận hôm nay ──
  function claimFromBeads() {
    const gg = gRef.current;
    if (!gg.canClaim) return;
    Haptic.light();
    if (gg.claimBeadsReward()) m2Toast('Đã nhận 5 lá vàng từ tràng hạt');
  }

  async function confirmReset() {
    Haptic.light();
    const gg = gRef.current;
    const i = await dialog({
      title: <div style={t(19, { weight: 700 })}>Đặt lại tiến trình?</div>,
      body: (
        <div style={t(15, { color: M2C.ink2, height: 1.5 })}>
          {`Tôn tượng ${gg.statue.name} sẽ quay về màu thô ban đầu — toàn bộ ${progressRef.current}/${gg.target} lá đã dát được xoá, lá đã dùng không hoàn lại.`}
        </div>
      ),
      actions: [
        { label: 'Hủy', textStyle: btnText(M2C.ink2, 700) },
        { label: 'Đặt lại', textStyle: btnText(M2C.teal, 800) },
      ],
    });
    if (i !== 1) return;
    gg.resetStatue(gg.statue.id);
    fallingRef.current = [];
    setFalling([]);
    stopTicker();
    progressRef.current = 0;
    setRevealNow(0);
    completedRef.current = false;
    setCompletedShown(false);
  }

  function share() {
    Haptic.light();
    const text = `Dát vàng Tượng Phật — ${statue.name}: đã dát ${progress}/${target} lá vàng · Tịnh Liên Bồ Đề`;
    if (navigator.share) navigator.share({ text }).catch(() => {});
    else if (navigator.clipboard?.writeText) navigator.clipboard.writeText(text).then(() => m2Toast('Đã sao chép nội dung chia sẻ'), () => {});
  }

  function pickStatueScreen() {
    Haptic.light();
    go('tuong');
  }

  // ── Kích thước tượng / sân khấu ──
  const w = 374 * kM2 * s;
  const h = 342 * kM2 * s;
  const full = n2.width;
  const pct = Math.min(100, Math.round((progress / target) * 100));
  const frac = target > 0 ? clamp(progress / target, 0, 1) : 0;
  const barW = full - 2 * m(25) - 2 * m(19); // chiều rộng hàng mốc (trong thẻ tiến độ)

  return (
    <div className="n2-scroll" style={{ position: 'absolute', inset: 0, backgroundColor: M2C.bg, overflowY: 'auto', overflowX: 'hidden', paddingBottom: bottom + m(24) }}>
      {/* ── Sân khấu: nền gradient ngọc + hào quang + tượng + header ── */}
      <div style={{ position: 'relative', background: `linear-gradient(180deg, ${M2C.stageTop} 0%, ${M2C.stageMid} 100%)` }}>
        {/* hào quang tròn sau đầu tượng */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            background: `radial-gradient(circle ${56 * s}px at ${195.8 * s}px ${178 * s}px, #FFFEF0 0%, #FFFAE0 82%, rgba(255,250,224,0) 100%), radial-gradient(circle ${150 * s}px at ${195.8 * s}px ${178 * s}px, rgba(247,237,203,0.85) 0%, rgba(247,237,203,0) 100%)`,
          }}
        />
        {/* đốm sáng nhỏ quanh tượng */}
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
          {SPARKLES.map((p, i) => {
            const sk = full / 492;
            const cx = p[0] * sk;
            const cy = p[1] * sk;
            const r = p[2] * 1.5 * sk;
            return (
              <Fragment key={i}>
                <div style={{ position: 'absolute', left: cx - r * 1.8, top: cy - r * 1.8, width: r * 3.6, height: r * 3.6, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,255,255,0.6) 0%, rgba(255,255,255,0) 100%)' }} />
                <div style={{ position: 'absolute', left: cx - r * 0.45, top: cy - r * 0.45, width: r * 0.9, height: r * 0.9, borderRadius: '50%', background: 'rgba(255,255,255,0.9)' }} />
              </Fragment>
            );
          })}
        </div>

        <div style={{ position: 'relative' }}>
          <div style={{ height: top + m(15) }} />
          {/* ── Header: back · tiêu đề · chia sẻ ── */}
          <div style={{ height: m(56), paddingLeft: m(10), paddingRight: m(10), display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
            <button type="button" onClick={() => back()} aria-label="Quay lại" style={{ width: 44, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <MIcon name="chevron_left" size={m(42)} color={M2C.ink} />
            </button>
            <div style={{ flex: 1, minWidth: 0, ...t(24, { weight: 700, align: 'center', maxLines: 1 }), whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>Dát vàng Tượng Phật</div>
            <button type="button" onClick={share} aria-label="Chia sẻ" style={{ width: 44, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <MIcon name="share" size={m(34)} color={M2C.ink} />
            </button>
          </div>
          <div style={{ height: m(41.3) }} />

          {/* ── Tượng: bản thô (dark) + lớp nguyên màu tràn từ đáy + lá rơi ── */}
          <div style={{ position: 'relative', height: h }}>
            <button type="button" onClick={pickStatueScreen} aria-label="Chọn tôn tượng" style={{ position: 'absolute', left: m(68), top: 0, width: w, height: h, padding: 0, display: 'block' }}>
              <div style={{ position: 'absolute', inset: 0 }}>{m2Buddha(true)}</div>
              <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: `${reveal * 100}%`, overflow: 'hidden' }}>
                <div style={{ position: 'absolute', left: 0, bottom: 0 }}>{m2Buddha(false)}</div>
              </div>
            </button>
            {/* Lá vàng đang rơi từ trên xuống chạm đế tượng */}
            {falling.map((leaf) => {
              const secs = now - leaf.born;
              if (secs < leaf.delaySec) return null;
              const tt = leafT(leaf, now);
              const elapsed = secs - leaf.delaySec;
              const sway = Math.sin(elapsed * leaf.swayFreq * 2 * Math.PI + leaf.phase) * leaf.swayAmp * kM2 * s;
              const size = leaf.size * kM2 * s;
              const fallTop = h - size * 1.2;
              const left = clamp(leaf.xFrac * full + sway - size / 2, 0, full - size);
              const top = tt * fallTop - size * 0.4;
              const angle = Math.sin(elapsed * leaf.swayFreq * 2 * Math.PI + leaf.phase + 0.8) * 0.7;
              return (
                <div key={leaf.id} style={{ position: 'absolute', left, top, transform: `rotate(${angle}rad)`, pointerEvents: 'none' }}>
                  <Illus name="m1_leaf" w={leaf.size * 1.1 * kM2} h={leaf.size * 1.3 * kM2} />
                </div>
              );
            })}
            {/* Tên tượng (bấm → chọn tượng) */}
            <button
              type="button"
              onClick={pickStatueScreen}
              style={{
                position: 'absolute',
                left: m(25),
                top: m(4),
                height: m(30),
                padding: `0 ${m(12)}px`,
                backgroundColor: 'rgba(255,255,255,0.72)',
                borderRadius: 999,
                border: '1px solid rgba(255,255,255,0.9)',
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'center',
                boxSizing: 'border-box',
              }}
            >
              <span style={{ ...t(14, { weight: 600, color: M2C.tealDeep, maxLines: 1 }), whiteSpace: 'nowrap' }}>{statue.name}</span>
              <div style={{ width: m(4) }} />
              <M2Icon name="keyboard_arrow_down" size={m(16)} color={M2C.tealDeep} />
            </button>
          </div>
          <div style={{ height: m(14.7) }} />
        </div>
      </div>

      {/* ── Thẻ 1: Tiến độ dát vàng + thanh gradient + mốc ── */}
      <div style={{ paddingLeft: m(25), paddingRight: m(25) }}>
        <M2Card radiusPx={12} padding={[19, 15.4, 19, 17]} style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
          <div style={{ alignSelf: 'stretch', display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
            <div style={{ flex: 1, minWidth: 0, ...t(20, { weight: 700 }) }}>Tiến độ dát vàng: {pct}%</div>
            <LeafBadge leaves={wallet} />
          </div>
          <div style={{ height: m(15.4) }} />
          {/* Thanh pill gradient teal→vàng, chữ trắng "x / target lá vàng" */}
          <div style={{ alignSelf: 'stretch', height: m(31), backgroundColor: M2C.barGray, borderRadius: 999, overflow: 'hidden', position: 'relative', display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
            <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: `${frac * 100}%`, background: `linear-gradient(90deg, ${M2C.barTeal} 0%, ${M2C.gold} 100%)` }} />
            <div style={{ position: 'relative', paddingLeft: m(14), ...t(16, { color: '#FFFFFF', whiteSpace: 'nowrap' }) }}>{progress} / {target} lá vàng</div>
          </div>
          <div style={{ height: m(12) }} />
          <Milestones progress={frac} width={barW} height={m(22)} />
        </M2Card>
      </div>

      <div style={{ height: m(21) }} />

      {/* ── Thẻ 2: Phát tâm cúng dường — nút + chip 1/5/10/Tùy tâm ── */}
      <div style={{ paddingLeft: m(25), paddingRight: m(25) }}>
        <M2Card radiusPx={12} padding={[15, 17, 15, 24.5]} style={{ display: 'flex', flexDirection: 'column', alignItems: 'stretch' }}>
          <div style={{ ...t(17), textAlign: 'center' }}>Phát tâm cúng dường lá vàng, tô điểm tôn tượng</div>
          <div style={{ height: m(17) }} />
          {/* Nút "Phát tâm công đức" (vùng chạm ≥44dp: đệm trong suốt) */}
          <button type="button" onClick={() => (pick === 0 ? pickCustom() : drop(pick < 0 ? 1 : pick))} className="n2-press" style={{ padding: `${m(4)}px 0`, display: 'block' }}>
            <div style={{ height: m(49), backgroundColor: M2C.teal, borderRadius: m(8), display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={t(20, { weight: 600, color: '#FFFFFF' })}>Phát tâm công đức</span>
            </div>
          </button>
          <div style={{ height: m(9.7) }} />
          <div style={{ display: 'flex', flexDirection: 'row' }}>
            {CHOICES.map(([value, label], i) => (
              <Fragment key={label}>
                {i > 0 && <div style={{ width: m(11) }} />}
                <PickChip label={label} selected={pick === value} onTap={() => setPick(value)} />
              </Fragment>
            ))}
            <div style={{ width: m(11) }} />
            <PickChip label="Tùy tâm" selected={pick === 0} onTap={() => setPick(0)} />
          </div>
        </M2Card>
      </div>

      <div style={{ height: m(16) }} />

      {/* ── Phần dưới (cuộn): Nhận 5 lá (tràng hạt) · Đặt lại ── */}
      <div style={{ paddingLeft: m(25), paddingRight: m(25), display: 'flex', flexDirection: 'column', alignItems: 'stretch' }}>
        {/* khoảng đệm như mockup (dưới thẻ 2 là khoảng trống tới nav) */}
        <div style={{ height: m(70) }} />
        <div style={{ display: 'flex', flexDirection: 'row' }}>
          <BigButton label="Nhận 5 lá (tràng hạt)" filled={canClaim} onTap={canClaim ? claimFromBeads : null} />
          <div style={{ width: m(12) }} />
          <BigButton label="Đặt lại" filled={false} onTap={progress > 0 ? confirmReset : null} />
        </div>
        {!canClaim && (
          <div style={{ paddingTop: m(8), ...t(13, { color: M2C.ink2 }), textAlign: 'center' }}>{claimedToday ? 'Đã nhận 5 lá vàng từ tràng hạt hôm nay' : 'Cần hoàn thành vòng tràng hạt 108 hôm nay để nhận'}</div>
        )}
      </div>
    </div>
  );
}

/** Badge ví lá "N lá" cạnh tiêu đề thẻ tiến độ. */
function LeafBadge({ leaves }) {
  const n2 = useN2();
  const m = n2.m2;
  const t = useM2Text();
  return (
    <div style={{ height: m(24), padding: `0 ${m(9)}px`, backgroundColor: M2C.chipSelBg, borderRadius: 999, display: 'flex', flexDirection: 'row', alignItems: 'center', flexShrink: 0, boxSizing: 'border-box' }}>
      <Illus name="m1_leaf" w={12} h={15} />
      <div style={{ width: m(3) }} />
      <span style={t(14, { weight: 600, color: M2C.tealDeep, whiteSpace: 'nowrap' })}>{leaves} lá</span>
    </div>
  );
}

/** Dòng mốc 0 / ⅓ / ⅔ / 100% — 4 chấm tròn trên track: đoạn đã đạt nền gradient teal→vàng liền, đoạn chưa đạt nét đứt xám. */
function Milestones({ progress, width, height }) {
  const cy = height / 2;
  const r = height * 0.32; // chấm thường
  const n = 4;
  const x = (i) => r + ((width - 2 * r) * i) / (n - 1);
  const reached = Array.from({ length: n }, (_, i) => progress + 1e-6 >= i / (n - 1));
  let last = -1;
  reached.forEach((v, i) => {
    if (v) last = i;
  });
  const sw = height * 0.12;
  const on = width * 0.014;
  const off = width * 0.011;
  const segs = [];
  for (let i = 0; i < n - 1; i++) {
    const a = x(i) + r;
    const b = x(i + 1) - r;
    if (reached[i + 1]) segs.push(<line key={i} x1={a} y1={cy} x2={b} y2={cy} stroke={`url(#m2msg${i})`} strokeWidth={sw} strokeLinecap="round" />);
    else segs.push(<line key={i} x1={a} y1={cy} x2={b} y2={cy} stroke={MS_GRAY} strokeWidth={sw} strokeLinecap="round" strokeDasharray={`${on} ${off}`} />);
  }
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ flexShrink: 0, display: 'block', overflow: 'visible' }} aria-hidden="true">
      <defs>
        {[0, 1, 2].map((i) => (
          <linearGradient key={i} id={`m2msg${i}`} gradientUnits="userSpaceOnUse" x1={x(i) + r} y1={cy} x2={x(i + 1) - r} y2={cy}>
            <stop offset="0" stopColor={lerpColor(MS_TEAL, MS_GOLD, i / (n - 1))} />
            <stop offset="1" stopColor={lerpColor(MS_TEAL, MS_GOLD, (i + 1) / (n - 1))} />
          </linearGradient>
        ))}
      </defs>
      {segs}
      {reached.map((ok, i) => {
        const big = ok && i === last;
        return <circle key={i} cx={x(i)} cy={cy} r={big ? r * 1.3 : r} fill={ok ? lerpColor(MS_TEAL, MS_GOLD, i / (n - 1)) : MS_GRAY} />;
      })}
    </svg>
  );
}

/** Chip 1 lá vàng / 5 lá vàng / 10 lá vàng / Tùy tâm. */
function PickChip({ label, selected, onTap }) {
  const n2 = useN2();
  const m = n2.m2;
  const t = useM2Text();
  return (
    <button
      type="button"
      onClick={() => {
        Haptic.selection();
        onTap();
      }}
      style={{
        flex: 1,
        minWidth: 0,
        height: m(37),
        backgroundColor: selected ? M2C.chipSelBg : '#FFFFFF',
        borderRadius: 999,
        border: `1px solid ${selected ? 'transparent' : M2C.chipBorder3}`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxSizing: 'border-box',
      }}
    >
      <span style={t(16, { color: selected ? M2C.chipSelText : M2C.ink, maxLines: 1, overflow: 'ellipsis' })}>{label}</span>
    </button>
  );
}

/** Nút lớn dưới cùng (Nhận 5 lá / Đặt lại). */
function BigButton({ label, filled, onTap }) {
  const n2 = useN2();
  const m = n2.m2;
  const t = useM2Text();
  const enabled = !!onTap;
  return (
    <button
      type="button"
      disabled={!enabled}
      onClick={() => {
        Haptic.light();
        onTap();
      }}
      className="n2-press"
      style={{
        flex: 1,
        minWidth: 0,
        height: 48,
        opacity: enabled ? 1 : 0.55,
        backgroundColor: filled ? M2C.teal : '#FFFFFF',
        borderRadius: m(12),
        border: filled ? 0 : `1px solid ${M2C.chipBorder3}`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxSizing: 'border-box',
      }}
    >
      <span style={{ ...t(15, { weight: 700, color: filled ? '#FFFFFF' : M2C.tealDeep, maxLines: 1, overflow: 'ellipsis' }), maxWidth: '100%' }}>{label}</span>
    </button>
  );
}

/** Nội dung hộp thoại "Tùy tâm": số lá trong ví + ô nhập số. */
function CustomBody({ initial, leaves, onChange }) {
  const n2 = useN2();
  const m = n2.m2;
  const t = useM2Text();
  const [focus, setFocus] = useState(false);
  return (
    <div>
      <div style={t(15, { color: M2C.ink2 })}>Ví hiện có {leaves} lá vàng.</div>
      <div style={{ height: m(12) }} />
      <input
        type="text"
        inputMode="numeric"
        autoFocus
        defaultValue={initial}
        onChange={(e) => {
          const val = e.target.value.replace(/\D/g, '');
          e.target.value = val;
          onChange(val);
        }}
        onFocus={() => setFocus(true)}
        onBlur={() => setFocus(false)}
        aria-label="Số lá vàng"
        style={{
          width: '100%',
          boxSizing: 'border-box',
          padding: `${m(12)}px ${m(14)}px`,
          ...t(17),
          lineHeight: 'normal',
          border: focus ? `1.4px solid ${M2C.teal}` : `1px solid ${M2C.chipBorder3}`,
          borderRadius: m(12),
          outline: 'none',
          background: 'transparent',
        }}
      />
    </div>
  );
}

// ── Dialog chúc mừng trang trọng khi đủ target/target lá ──
function CompletionTitle() {
  const t = useM2Text();
  return <div style={{ ...t(19, { weight: 700 }), textAlign: 'center' }}>Công Đức Viên Mãn</div>;
}
function CompletionAction() {
  const t = useM2Text();
  return <span style={t(15, { weight: 800, color: M2C.teal })}>Cảm ơn</span>;
}
function showCompletion(name, target) {
  dialog({
    dismissible: false,
    title: <CompletionTitle />,
    body: <CompletionBody name={name} target={target} />,
    actions: [{ label: <CompletionAction /> }],
  });
}
function CompletionBody({ name, target }) {
  const n2 = useN2();
  const m = n2.m2;
  const t = useM2Text();
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      {/* minh họa HOÀN THÀNH = ảnh hoa sen nở */}
      <ThemeIllus subject="lotus_bloom" h={96} />
      <div style={{ height: m(14) }} />
      <div style={{ ...t(16, { weight: 700, height: 1.5, color: M2C.tealDeep }), textAlign: 'center' }}>Chúc mừng Quý đạo hữu đã hoàn thành dát đủ {target} lá vàng</div>
      <div style={{ height: m(8) }} />
      <div style={{ ...t(15, { color: M2C.ink2, height: 1.5 }), textAlign: 'center' }}>{`Tôn tượng ${name} đã trùng tu nguyên màu cổ tự — nguyện công đức vô lượng, tâm tư an yên.`}</div>
    </div>
  );
}
