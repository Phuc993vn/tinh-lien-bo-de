// Quét Lá Đa – Tĩnh Tâm (khu Tự Viện) – bố cục, cỡ chữ, khoảng cách theo đúng ảnh mẫu 2.
// Lá đa nhặt được lá vàng tâm thành (tỉ lệ GOLD_LEAF_RATE) dùng để dát vàng tôn tượng.
import { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import CourtyardArt from '../components/CourtyardArt';
import { GoldLeaf, MusicNoteIcon } from '../components/Icons';
import { Modal, ProgressRing, SubHeader, mmss } from '../components/ui';
import { GOLD_LEAF_RATE, store, useStore } from '../lib/store';
import { HOI_HUONG_KE, SWEEP_LEVELS } from '../data/content';
import { playBell, playSwish } from '../lib/audio';
import { vibrate } from '../lib/haptics';
import { go } from '../lib/router';
import { toast } from '../lib/toast';

const SW = 360;
const SH = 376;
const BRUSH_R = 36;
const REST = { x: 262, y: 296 };
const LEAF_COLORS = ['#DFAE45', '#E7BC58', '#D39C33', '#EACB7C', '#D8A43B'];
const gauss = () => (Math.random() + Math.random() + Math.random() - 1.5) / 1.5;

function makeLeaves(total) {
  const leaves = [];
  let guard = 0;
  const pileN = Math.round(total * 0.42);
  while (leaves.length < total && guard++ < 20000) {
    const inPile = leaves.length < pileN;
    const x = inPile ? Math.min(290, Math.max(128, 206 + gauss() * 40)) : 12 + Math.random() * 290;
    const y = inPile ? Math.min(358, Math.max(316, 336 + gauss() * 12)) : 262 + Math.random() * 106;
    // không rơi vào vườn cây (bể trồng cây bên phải)
    if (!inPile && x > 236 && y < 316) continue;
    if (leaves.some((l) => (l.tx - x) ** 2 + (l.ty - y) ** 2 < (inPile ? 52 : 84))) continue;
    leaves.push({
      tx: x,
      ty: y,
      x: x + (Math.random() - 0.5) * 90,
      y: 120 + Math.random() * 70,
      rot: Math.random() * 360,
      s: 0.78 + Math.random() * 0.38,
      color: LEAF_COLORS[Math.floor(Math.random() * LEAF_COLORS.length)],
      delay: Math.random() * 0.8,
      t: 0,
      dur: 1 + Math.random() * 0.8,
      phase: 'fall',
      alpha: 1,
      vx: 0,
      vy: 0,
      vr: 0,
      gold: false,
    });
  }
  return leaves;
}

function drawLeaf(ctx, l) {
  const s = 1.15;
  ctx.save();
  ctx.globalAlpha = l.alpha;
  ctx.translate(l.x, l.y);
  ctx.rotate((l.rot * Math.PI) / 180);
  ctx.scale(l.s, l.s);
  if (l.phase !== 'swept') {
    ctx.beginPath();
    ctx.ellipse(0.8, 2, 7.5, 6, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(40,28,14,0.18)';
    ctx.fill();
  }
  ctx.beginPath();
  ctx.moveTo(0, -6 * s);
  ctx.bezierCurveTo(-8 * s, -10 * s, -10 * s, 0, -4 * s, 4 * s);
  ctx.quadraticCurveTo(-1.2 * s, 6 * s, 0, 9.5 * s);
  ctx.quadraticCurveTo(1.2 * s, 6 * s, 4 * s, 4 * s);
  ctx.bezierCurveTo(10 * s, 0, 8 * s, -10 * s, 0, -6 * s);
  ctx.closePath();
  ctx.fillStyle = l.gold ? '#FFE48A' : l.color;
  ctx.fill();
  if (l.gold) {
    ctx.shadowColor = 'rgba(255,214,110,0.95)';
    ctx.shadowBlur = 10;
    ctx.fill();
    ctx.shadowBlur = 0;
  }
  ctx.strokeStyle = l.gold ? 'rgba(150,100,10,0.55)' : 'rgba(120,78,20,0.5)';
  ctx.lineWidth = 0.5;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(0, -5.5 * s);
  ctx.lineTo(0, 8.5 * s);
  ctx.moveTo(0, -1 * s);
  ctx.lineTo(-3.6 * s, -4.2 * s);
  ctx.moveTo(0, -1 * s);
  ctx.lineTo(3.6 * s, -4.2 * s);
  ctx.moveTo(0, 2.5 * s);
  ctx.lineTo(-3.2 * s, 0.4 * s);
  ctx.moveTo(0, 2.5 * s);
  ctx.lineTo(3.2 * s, 0.4 * s);
  ctx.moveTo(0, -6 * s);
  ctx.lineTo(0.7 * s, -9 * s);
  ctx.strokeStyle = l.gold ? 'rgba(150,100,10,0.6)' : 'rgba(120,78,20,0.42)';
  ctx.lineWidth = 0.45;
  ctx.stroke();
  ctx.restore();
}

/** Chổi tre: chổi cầm tay to, cán nghiêng lên bên phải như ảnh mẫu. */
function drawBroom(ctx, bx, by) {
  const kx = bx + 8;
  const ky = by - 52;
  ctx.save();
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.ellipse(bx - 6, by + 46, 50, 7, 0, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(40,28,14,0.2)';
  ctx.fill();
  for (let i = 0; i < 25; i++) {
    const t = i / 24 - 0.5;
    const ex = bx + t * 92;
    const ey = by + 44 - Math.abs(t) * 12;
    ctx.beginPath();
    ctx.moveTo(kx, ky);
    ctx.quadraticCurveTo(kx + t * 52, ky + 52, ex, ey);
    ctx.strokeStyle = i % 3 === 0 ? '#B98A4B' : i % 2 ? '#DDB877' : '#CDA25B';
    ctx.lineWidth = 2.3;
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(kx - 15, ky + 14);
  ctx.lineTo(kx + 17, ky + 17);
  ctx.strokeStyle = '#B5462A';
  ctx.lineWidth = 4.2;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(kx - 13, ky + 1);
  ctx.lineTo(kx + 15, ky + 3);
  ctx.strokeStyle = '#8A5A2B';
  ctx.lineWidth = 5.4;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(kx + 1, ky - 2);
  ctx.lineTo(bx + 76, by - 244);
  ctx.strokeStyle = '#B98A4B';
  ctx.lineWidth = 5.6;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(kx, ky - 3);
  ctx.lineTo(bx + 74, by - 245);
  ctx.strokeStyle = 'rgba(255,236,196,0.6)';
  ctx.lineWidth = 1.4;
  ctx.stroke();
  ctx.restore();
}

function makeState(total) {
  return { total, leaves: makeLeaves(total), swept: 0, gold: 0, startAt: 0, stopAt: 0, brush: { ...REST }, target: { ...REST }, dragging: false, lastSwish: 0 };
}

export default function SweepScreen() {
  const sweep = useStore((s) => s.sweep);
  const leavesInStock = useStore((s) => s.gild.leaves);
  const levelDef = SWEEP_LEVELS.find((l) => l.id === sweep.level) || SWEEP_LEVELS[0];
  const canvasRef = useRef(null);
  const stRef = useRef(null);
  if (!stRef.current) stRef.current = makeState(levelDef.leaves);
  const st = stRef.current;
  const [stat, setStat] = useState({ swept: 0, total: st.total, gold: 0 });
  const [elapsed, setElapsed] = useState(0);
  const [touched, setTouched] = useState(false);
  const [done, setDone] = useState(false);
  const [finishOpen, setFinishOpen] = useState(false);
  const [levelOpen, setLevelOpen] = useState(false);
  const [floaters, setFloaters] = useState([]);
  const seq = useRef(0);

  useEffect(() => {
    const t = setInterval(() => {
      if (st.startAt) setElapsed(Math.floor(((st.stopAt || performance.now()) - st.startAt) / 1000));
    }, 250);
    return () => clearInterval(t);
  }, [st]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let raf = 0;
    let last = performance.now();
    const fit = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
      canvas.width = Math.max(1, Math.round(rect.width * dpr));
      canvas.height = Math.max(1, Math.round(rect.height * dpr));
    };
    fit();
    window.addEventListener('resize', fit);

    const step = (dt) => {
      for (const l of st.leaves) {
        if (l.phase === 'fall') {
          if (l.delay > 0) {
            l.delay -= dt;
            continue;
          }
          if (l.y0 === undefined) {
            l.y0 = l.y;
            l.x0 = l.x;
          }
          l.t = Math.min(1, l.t + dt / l.dur);
          const k = l.t * l.t;
          l.x = l.tx + (l.x0 - l.tx) * (1 - k) + Math.sin(l.t * 6 + l.ty) * 7 * (1 - l.t);
          l.y = l.y0 + (l.ty - l.y0) * k;
          l.rot += dt * 110;
          if (l.t >= 1) {
            l.phase = 'idle';
            l.x = l.tx;
            l.y = l.ty;
            l.rot = Math.random() * 360;
          }
        } else if (l.phase === 'swept') {
          l.x += l.vx * dt;
          l.y += l.vy * dt;
          l.rot += l.vr * dt;
          l.alpha -= dt / (l.gold ? 1 : 0.55);
          if (l.gold) l.vy -= 60 * dt;
          if (l.alpha <= 0) l.phase = 'gone';
        }
      }
      const k = Math.min(1, dt * 16);
      st.brush.x += (st.target.x - st.brush.x) * k;
      st.brush.y += (st.target.y - st.brush.y) * k;
    };

    const draw = () => {
      const scale = canvas.width / SW;
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      ctx.clearRect(0, 0, SW, SH);
      for (const l of st.leaves) if ((l.phase === 'fall' && l.delay <= 0) || l.phase === 'idle') drawLeaf(ctx, l);
      drawBroom(ctx, st.brush.x, st.brush.y);
      for (const l of st.leaves) if (l.phase === 'swept') drawLeaf(ctx, l);
    };

    const sweepAlong = (p0, p1) => {
      const dx = p1.x - p0.x;
      const dy = p1.y - p0.y;
      const len2 = dx * dx + dy * dy;
      const len = Math.sqrt(len2);
      for (const l of st.leaves) {
        if (l.phase !== 'idle') continue;
        let t = len2 ? ((l.x - p0.x) * dx + (l.y - p0.y) * dy) / len2 : 0;
        t = Math.max(0, Math.min(1, t));
        const qx = p0.x + dx * t;
        const qy = p0.y + dy * t;
        if ((l.x - qx) ** 2 + (l.y - qy) ** 2 > BRUSH_R * BRUSH_R) continue;
        sweepLeaf(l, len ? dx / len : l.x - p0.x, len ? dy / len : l.y - p0.y);
      }
    };

    const sweepLeaf = (l, nx, ny) => {
      l.phase = 'swept';
      l.gold = Math.random() < GOLD_LEAF_RATE;
      st.swept += 1;
      if (!st.startAt) st.startAt = performance.now();
      if (l.gold) {
        l.vx = nx * 30 + (Math.random() - 0.5) * 20;
        l.vy = -70 - Math.random() * 30;
        l.vr = (Math.random() - 0.5) * 120;
        st.gold += 1;
        playBell(0.22, 1567.98);
        vibrate([12, 40, 12]);
        store.update('gild', (g) => ({ leaves: g.leaves + 1, goldFound: g.goldFound + 1 }));
        const id = ++seq.current;
        setFloaters((f) => [...f, { id, x: l.x, y: l.y }]);
        setTimeout(() => setFloaters((f) => f.filter((x) => x.id !== id)), 1400);
      } else {
        const speed = 150 + Math.random() * 130;
        l.vx = nx * speed + (Math.random() - 0.5) * 70;
        l.vy = ny * speed * 0.55 + (Math.random() - 0.5) * 50;
        l.vr = (Math.random() - 0.5) * 560;
        const now = performance.now();
        if (now - st.lastSwish > 90) {
          st.lastSwish = now;
          playSwish();
          vibrate(6);
        }
      }
      setStat({ swept: st.swept, total: st.total, gold: st.gold });
      if (st.swept >= st.total) {
        st.stopAt = performance.now();
        setDone(true);
        playBell(0.5, 523.25);
        setTimeout(() => playBell(0.45, 659.25), 700);
        toast('Đã quét sạch sân chùa. Hãy Hoàn Thành Công Quả.', { duration: 3000 });
      }
    };

    const loop = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const p0 = { ...st.brush };
      step(dt);
      if (st.dragging) sweepAlong(p0, st.brush);
      draw();
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', fit);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const toScene = (e) => {
    const rect = canvasRef.current.getBoundingClientRect();
    return { x: ((e.clientX - rect.left) / rect.width) * SW, y: ((e.clientY - rect.top) / rect.height) * SH };
  };

  const newSession = () => {
    const total = (SWEEP_LEVELS.find((l) => l.id === store.get().sweep.level) || SWEEP_LEVELS[0]).leaves;
    Object.assign(st, makeState(total));
    setStat({ swept: 0, total, gold: 0 });
    setElapsed(0);
    setDone(false);
    setTouched(false);
  };

  const dedicate = () => {
    playBell(0.55, 440);
    setTimeout(() => playBell(0.5, 523.25), 700);
    const sec = elapsed;
    store.update('sweep', (s) => ({ sessions: s.sessions + 1, totalLeaves: s.totalLeaves + st.total, bestTime: s.bestTime ? Math.min(s.bestTime, sec) : sec }));
    setFinishOpen(false);
    toast(`Đã hồi hướng công đức quét ${st.total} lá đa`);
    newSession();
  };

  const finish = () => {
    if (!done) {
      toast(`Còn ${st.total - st.swept} lá đa chưa quét`);
      return;
    }
    setFinishOpen(true);
  };

  const pctDone = Math.round((stat.swept / stat.total) * 100);
  const BTN = 'h-[35px] rounded-[8px] border border-[#E3D9CC] bg-card text-[14px] text-title transition active:scale-[0.97] hover:border-gold/50 dark:border-line';

  return (
    <div className="flex h-full flex-col">
      <SubHeader title="Quét Lá Đa - Tĩnh Tâm" subtitle="Quét lá sân chùa, gột rửa phiền não" onBack={() => go('home', { replace: true })} />

      <div className="no-scrollbar min-h-0 flex-1 overflow-y-auto overscroll-contain">
        {/* Sân chùa */}
        <div className="relative h-[407px] w-full shrink-0 overflow-hidden bg-[#E3E8D8]">
          <CourtyardArt className="absolute inset-0 block h-full w-full" />
          <canvas
            ref={canvasRef}
            className="absolute inset-0 block h-full w-full touch-none select-none"
            style={{ cursor: 'grab' }}
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture?.(e.pointerId);
              st.dragging = true;
              st.target = toScene(e);
              if (!st.startAt) st.startAt = performance.now();
              setTouched(true);
            }}
            onPointerMove={(e) => {
              if (!st.dragging) return;
              st.target = toScene(e);
            }}
            onPointerUp={() => {
              st.dragging = false;
            }}
            onPointerCancel={() => {
              st.dragging = false;
            }}
            aria-label="Vuốt để quét lá đa"
          />
          {floaters.map((f) => (
            <span key={f.id} className="anim-rise-fade pointer-events-none absolute flex items-center gap-1 whitespace-nowrap rounded-full bg-[rgba(30,18,12,0.72)] px-2.5 py-1 text-[11.5px] font-semibold text-[#FFF3CF]" style={{ left: `${(f.x / SW) * 100}%`, top: `${(f.y / SH) * 100}%` }}>
              <GoldLeaf size={13} /> +1 lá vàng
            </span>
          ))}
          {!touched && (
            <>
              <span className="pointer-events-none absolute bottom-[14px] left-1/2 -translate-x-1/2 rounded-[6px] bg-[rgba(250,246,236,0.82)] px-[14px] py-[6px] text-[14px] text-[#2f2620]">Vuốt để quét</span>
              <svg viewBox="0 0 90 60" className="pointer-events-none absolute bottom-[52px] right-[62px] h-[60px] w-[90px] text-white" style={{ filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.35))' }} aria-hidden="true">
                <path d="M84 8C70 34 46 50 14 50" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
                <path d="M24 40L13 50l14 5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </>
          )}
          {/* Kho lá vàng tâm thành */}
          <div className="pointer-events-none absolute right-[12px] top-[12px] flex items-center gap-[6px] rounded-full bg-[rgba(250,246,236,0.92)] px-[12px] py-[5px] text-[13px] font-medium text-[#2f2620] shadow-[0_2px_8px_rgba(40,28,14,0.18)]">
            <GoldLeaf size={16} />
            <span className="tabular">{leavesInStock}</span> lá vàng
          </div>
        </div>

        <div className="px-[17px] pb-[18px] pt-[17px]">
          {/* Tiến độ & thời gian */}
          <div className="flex gap-[15px]">
            <div className="flex min-w-0 flex-1 items-center justify-between gap-2 rounded-[12px] border border-[#efe6d6] bg-card px-[14px] py-[10px] shadow-[0_2px_10px_rgba(74,59,50,0.06)] dark:border-line">
              <div className="min-w-0">
                <p className="text-[13px] leading-tight text-[#4f4a44] dark:text-muted">Tiến độ:</p>
                <p className="tabular mt-[2px] whitespace-nowrap text-[15px] leading-tight text-[#5b4a3a] dark:text-ink">
                  <span className="text-[19px] font-bold">{stat.swept}</span> / {stat.total} lá đa
                </p>
              </div>
              <ProgressRing value={stat.swept} max={stat.total} size={47} stroke={4} track="#EFE8DC" bar="#C9A24F">
                <span className="tabular text-[12px] font-medium text-[#2f2620] dark:text-wood">{pctDone}%</span>
              </ProgressRing>
            </div>
            <div className="w-[147px] shrink-0 rounded-[12px] border border-[#efe6d6] bg-card px-[12px] py-[10px] shadow-[0_2px_10px_rgba(74,59,50,0.06)] dark:border-line">
              <p className="whitespace-nowrap text-[12.5px] leading-tight text-[#4f4a44] dark:text-muted">Thời gian tĩnh tâm:</p>
              <p className="tabular mt-[2px] text-[24px] font-bold leading-tight text-[#5a4632] dark:text-wood">{mmss(elapsed)}</p>
            </div>
          </div>

          {/* Lời nhắc */}
          <p className="mt-[16px] rounded-[6px] bg-[#F3EDE3] py-[8px] text-center text-[14px] leading-snug text-[#2f2620] dark:bg-paper-2 dark:text-ink">Quét sạch rác sân, quét sạch phiền não trong tâm.</p>

          {/* Nhạc thiền & mức độ */}
          <div className="relative mt-[14px] flex gap-[15px]">
            <button type="button" role="switch" aria-checked={sweep.music} onClick={() => store.update('sweep', { music: !sweep.music })} className={`flex flex-1 items-center justify-center gap-[6px] ${BTN}`}>
              Nhạc Thiền: <span className="font-bold">{sweep.music ? 'Bật' : 'Tắt'}</span>
              <MusicNoteIcon size={17} className="text-[#2f2620] dark:text-wood" />
            </button>
            <button type="button" onClick={() => setLevelOpen((v) => !v)} aria-haspopup="listbox" aria-expanded={levelOpen} className={`flex flex-1 items-center justify-center gap-[4px] ${BTN}`}>
              Mức độ: <span className="font-bold text-[#A98434]">{sweep.level}</span>
              <ChevronDown size={15} strokeWidth={1.8} className={`transition-transform ${levelOpen ? 'rotate-180' : ''}`} />
            </button>
            {levelOpen && (
              <>
                <div className="fixed inset-0 z-20" onClick={() => setLevelOpen(false)} />
                <ul role="listbox" className="card absolute bottom-[44px] right-0 z-30 w-[170px] overflow-hidden p-1.5 animate-pop-in">
                  {SWEEP_LEVELS.map((l) => (
                    <li key={l.id}>
                      <button
                        type="button"
                        role="option"
                        aria-selected={l.id === sweep.level}
                        onClick={() => {
                          store.update('sweep', { level: l.id });
                          setLevelOpen(false);
                          toast(`Mức độ “${l.id}” áp dụng cho phiên quét tiếp theo (${l.leaves} lá đa)`);
                        }}
                        className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-[13px] transition active:scale-95 ${
                          l.id === sweep.level ? 'bg-gold/15 font-semibold text-gold-text' : 'text-ink hover:bg-gold/8'
                        }`}
                      >
                        {l.id}
                        <span className="tabular text-[11.5px] text-muted">{l.leaves} lá</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>

          {/* Hoàn thành */}
          <div className="mt-[17px] flex justify-center">
            <button type="button" onClick={finish} className={`flex h-[35px] w-[189px] items-center justify-center rounded-[8px] border border-gold bg-card text-[16px] font-bold text-[#B08A3C] transition active:scale-[0.97] ${done ? 'animate-pulse-soft' : ''}`}>
              Hoàn Thành Công Quả
            </button>
          </div>
        </div>
      </div>

      {/* Phiên quét đã xong */}
      <Modal
        open={finishOpen}
        onClose={() => setFinishOpen(false)}
        title="Công Quả Hoàn Thành"
        footer={
          <div className="space-y-2">
            <button type="button" onClick={dedicate} className="gold-btn h-[44px] w-full rounded-full text-[14px] font-semibold">
              Hồi Hướng Công Đức
            </button>
            <button
              type="button"
              onClick={() => {
                setFinishOpen(false);
                go('gild', { replace: true });
              }}
              className="outline-btn h-[38px] w-full rounded-full text-[13px] font-semibold"
            >
              Đi dát vàng tượng Phật
            </button>
          </div>
        }
      >
        <p className="text-center text-[13px] leading-relaxed text-ink">
          Đã quét sạch <span className="tabular font-semibold text-wood">{st.total} lá đa</span> trong <span className="tabular font-semibold text-wood">{mmss(elapsed)}</span>.
          <br />
          Nhặt được <span className="tabular font-semibold text-gold-text">{st.gold} lá vàng tâm thành</span> để dát vàng tôn tượng.
        </p>
        <ol className="mt-3 space-y-2 rounded-2xl bg-paper-2 p-4">
          {HOI_HUONG_KE.map((l) => (
            <li key={l.han}>
              <p className="serif text-[14px] font-semibold leading-snug text-wood">{l.han}</p>
              <p className="text-[11.5px] italic leading-snug text-muted">{l.vi}</p>
            </li>
          ))}
        </ol>
      </Modal>
    </div>
  );
}
