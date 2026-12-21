// Quét Lá Đa – Tĩnh Tâm (khu Tự Viện – Công đức)
import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Music } from 'lucide-react';
import CourtyardArt from '../components/CourtyardArt';
import { GoldLeaf } from '../components/Icons';
import { Modal, ProgressRing, SubHeader, mmss } from '../components/ui';
import { GOLD_LEAF_RATE, store, useStore } from '../lib/store';
import { HOI_HUONG_KE, SWEEP_LEVELS } from '../data/content';
import { playBell, playSwish } from '../lib/audio';
import { vibrate } from '../lib/haptics';
import { go } from '../lib/router';
import { toast } from '../lib/toast';

const SW = 360;
const SH = 300;
const BRUSH_R = 25;
const REST = { x: 236, y: 262 };
const LEAF_COLORS = ['#DFAE45', '#E7BC58', '#D39C33', '#EACB7C', '#D8A43B'];

function makeLeaves(total) {
  const leaves = [];
  let guard = 0;
  while (leaves.length < total && guard++ < 20000) {
    const x = 14 + Math.random() * 244;
    const y = 225 + Math.random() * 66;
    if (leaves.some((l) => (l.tx - x) ** 2 + (l.ty - y) ** 2 < 74)) continue;
    leaves.push({
      tx: x,
      ty: y,
      x: x + (Math.random() - 0.5) * 70,
      y: -34 + Math.random() * 54,
      rot: Math.random() * 360,
      s: 0.85 + Math.random() * 0.5,
      color: LEAF_COLORS[Math.floor(Math.random() * LEAF_COLORS.length)],
      delay: Math.random() * 0.9,
      t: 0,
      dur: 0.9 + Math.random() * 0.7,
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
  const s = 1.05;
  ctx.save();
  ctx.globalAlpha = l.alpha;
  ctx.translate(l.x, l.y);
  ctx.rotate((l.rot * Math.PI) / 180);
  ctx.scale(l.s, l.s);
  const shape = () => {
    ctx.beginPath();
    ctx.moveTo(0, -6 * s);
    ctx.bezierCurveTo(-8 * s, -10 * s, -10 * s, 0, -4 * s, 4 * s);
    ctx.quadraticCurveTo(-1.2 * s, 6 * s, 0, 9.5 * s);
    ctx.quadraticCurveTo(1.2 * s, 6 * s, 4 * s, 4 * s);
    ctx.bezierCurveTo(10 * s, 0, 8 * s, -10 * s, 0, -6 * s);
    ctx.closePath();
  };
  if (l.phase !== 'swept' || l.gold) {
    ctx.beginPath();
    ctx.ellipse(0.8, 2, 7.5, 6, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(40,28,14,0.17)';
    ctx.fill();
  }
  shape();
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

function drawBroom(ctx, bx, by) {
  const ox = bx + 7;
  const oy = by - 9;
  const dir = Math.atan2(66, -40);
  ctx.save();
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.ellipse(bx - 5, by + 8, 21, 5, 0, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(40,28,14,0.2)';
  ctx.fill();
  for (let i = 0; i < 17; i++) {
    const a = dir + (i / 16 - 0.5) * 1.25;
    const len = 27 + (i % 3) * 3;
    ctx.beginPath();
    ctx.moveTo(ox, oy);
    ctx.quadraticCurveTo(ox + Math.cos(a) * len * 0.55 + Math.cos(dir) * 3, oy + Math.sin(a) * len * 0.55 + Math.sin(dir) * 3, ox + Math.cos(a) * len, oy + Math.sin(a) * len);
    ctx.strokeStyle = i % 3 === 0 ? '#A97B42' : i % 2 ? '#D2AC72' : '#C3985B';
    ctx.lineWidth = 1.35;
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(ox - 4, oy - 2);
  ctx.lineTo(ox + 5, oy + 4);
  ctx.strokeStyle = '#6E4220';
  ctx.lineWidth = 3.6;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(ox - 4, oy - 1.2);
  ctx.lineTo(ox + 5, oy + 4.8);
  ctx.strokeStyle = '#C8A252';
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(ox, oy);
  ctx.lineTo(bx + 58, by - 92);
  ctx.strokeStyle = '#A67C45';
  ctx.lineWidth = 3.4;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(ox - 0.6, oy - 1);
  ctx.lineTo(bx + 57, by - 93);
  ctx.strokeStyle = 'rgba(255,236,196,0.55)';
  ctx.lineWidth = 0.9;
  ctx.stroke();
  ctx.restore();
}

function makeState(total) {
  return {
    total,
    leaves: makeLeaves(total),
    swept: 0,
    gold: 0,
    startAt: 0,
    stopAt: 0,
    brush: { ...REST },
    target: { ...REST },
    dragging: false,
    lastSwish: 0,
  };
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

  // Đồng hồ thời gian tĩnh tâm
  useEffect(() => {
    const t = setInterval(() => {
      if (!st.startAt) return;
      setElapsed(Math.floor(((st.stopAt || performance.now()) - st.startAt) / 1000));
    }, 250);
    return () => clearInterval(t);
  }, [st]);

  // Vòng lặp vẽ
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
          l.t = Math.min(1, l.t + dt / l.dur);
          const k = l.t * l.t;
          l.x = l.tx + (1 - k) * (l.x0 ?? l.x - l.tx) + Math.sin(l.t * 6 + l.ty) * 6 * (1 - l.t);
          if (l.x0 === undefined) l.x0 = l.x - l.tx;
          l.y = -34 + (l.ty + 34) * k;
          l.rot += dt * 90;
          if (l.t >= 1) {
            l.phase = 'idle';
            l.x = l.tx;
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
      // chổi bám theo ngón tay
      const k = Math.min(1, dt * 16);
      st.brush.x += (st.target.x - st.brush.x) * k;
      st.brush.y += (st.target.y - st.brush.y) * k;
    };

    const draw = () => {
      const scale = canvas.width / SW;
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      ctx.clearRect(0, 0, SW, SH);
      for (const l of st.leaves) if (l.phase === 'fall' || l.phase === 'idle' || l.phase === 'swept') if (!(l.phase === 'fall' && l.delay > 0)) drawLeaf(ctx, l);
      drawBroom(ctx, st.brush.x, st.brush.y);
    };

    const loop = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      // quét dọc theo đoạn chổi vừa đi
      const p0 = { ...st.brush };
      step(dt);
      if (st.dragging) sweepAlong(p0, st.brush);
      draw();
      raf = requestAnimationFrame(loop);
    };

    /** Lá nằm trong bán kính chổi trên đoạn p0→p1 sẽ bị quét dạt. */
    function sweepAlong(p0, p1) {
      const dx = p1.x - p0.x;
      const dy = p1.y - p0.y;
      const len2 = dx * dx + dy * dy;
      for (const l of st.leaves) {
        if (l.phase !== 'idle') continue;
        let t = len2 ? ((l.x - p0.x) * dx + (l.y - p0.y) * dy) / len2 : 0;
        t = Math.max(0, Math.min(1, t));
        const qx = p0.x + dx * t;
        const qy = p0.y + dy * t;
        if ((l.x - qx) ** 2 + (l.y - qy) ** 2 > BRUSH_R * BRUSH_R) continue;
        sweepLeaf(l, len2 ? dx / Math.sqrt(len2) : l.x - p0.x, len2 ? dy / Math.sqrt(len2) : l.y - p0.y);
      }
    }

    function sweepLeaf(l, nx, ny) {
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
        store.set((s) => ({ ...s, today: { ...s.today, leaves: s.today.leaves + 1 } }));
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
    }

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
    st.total = total;
    st.leaves = makeLeaves(total);
    st.swept = 0;
    st.gold = 0;
    st.startAt = 0;
    st.stopAt = 0;
    setStat({ swept: 0, total, gold: 0 });
    setElapsed(0);
    setDone(false);
  };

  const dedicate = () => {
    playBell(0.55, 440);
    setTimeout(() => playBell(0.5, 523.25), 700);
    const sec = elapsed;
    store.update('sweep', (s) => ({
      sessions: s.sessions + 1,
      totalLeaves: s.totalLeaves + st.total,
      bestTime: s.bestTime ? Math.min(s.bestTime, sec) : sec,
    }));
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

  return (
    <div className="h-full overflow-y-auto no-scrollbar overscroll-contain pb-4">
      <SubHeader
        title="Quét Lá Đa - Tĩnh Tâm"
        subtitle="Quét lá sân chùa, gột rửa phiền não"
        onBack={() => go('home', { replace: true })}
        right={
          <button
            type="button"
            onClick={() => store.update('sweep', { music: !sweep.music })}
            aria-label="Nhạc thiền"
            aria-pressed={sweep.music}
            className={`relative flex h-10 w-10 items-center justify-center rounded-full transition hover:bg-gold/10 active:scale-95 ${sweep.music ? 'text-gold-text' : 'text-muted'}`}
          >
            <Music size={19} strokeWidth={1.7} />
            {!sweep.music && <span className="absolute h-[22px] w-px rotate-45 bg-muted" />}
          </button>
        }
      />

      {/* Sân chùa */}
      <div className="relative mx-4 overflow-hidden rounded-[18px] border border-gold/35 bg-[#E3E8D8] shadow-card">
        <CourtyardArt className="block w-full" />
        <canvas
          ref={canvasRef}
          className="absolute inset-0 block h-full w-full touch-none select-none"
          style={{ cursor: 'grab' }}
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture?.(e.pointerId);
            const p = toScene(e);
            st.dragging = true;
            st.target = p;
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
        {/* Lá vàng nhặt được bay lên */}
        {floaters.map((f) => (
          <span key={f.id} className="pointer-events-none absolute flex animate-rise-fade items-center gap-1 whitespace-nowrap rounded-full bg-[rgba(30,18,12,0.72)] px-2.5 py-1 text-[11.5px] font-semibold text-[#FFF3CF]" style={{ left: `${(f.x / SW) * 100}%`, top: `${(f.y / SH) * 100}%` }}>
            <GoldLeaf size={13} /> +1 lá vàng
          </span>
        ))}
        {!touched && (
          <>
            <span className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-[rgba(30,18,12,0.62)] px-4 py-1.5 text-[12.5px] font-medium text-[#FFF7E2]">
              Vuốt để quét
            </span>
            <svg viewBox="0 0 80 44" className="pointer-events-none absolute bottom-9 right-6 h-[44px] w-[80px] text-[#FFF7E2]" aria-hidden="true">
              <path d="M6 30c14-20 40-24 66-12" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
              <path d="M62 10l12 7l-15 5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </>
        )}
        {/* Kho lá vàng */}
        <div className="pointer-events-none absolute right-3 top-3 flex items-center gap-1.5 rounded-full bg-[rgba(255,252,244,0.9)] px-3 py-1.5 text-[12.5px] font-medium text-wood shadow-card">
          <GoldLeaf size={16} />
          <span className="tabular">{leavesInStock}</span> lá vàng
        </div>
      </div>

      {/* Tiến độ & thời gian */}
      <div className="mx-4 mt-3 grid grid-cols-2 gap-3">
        <div className="card flex items-center gap-3 p-3">
          <ProgressRing value={stat.swept} max={stat.total} size={50} stroke={4.5}>
            <span className="tabular text-[12px] font-semibold text-gold-text">{pctDone}%</span>
          </ProgressRing>
          <div className="min-w-0">
            <p className="text-[11px] text-muted">Tiến độ:</p>
            <p className="tabular text-[15px] font-semibold leading-tight text-wood">
              {stat.swept} / {stat.total} <span className="text-[12px] font-medium">lá đa</span>
            </p>
          </div>
        </div>
        <div className="card p-3">
          <p className="text-[11px] text-muted">Thời gian tĩnh tâm:</p>
          <p className="tabular mt-0.5 text-[24px] font-semibold leading-none tracking-tight text-wood">{mmss(elapsed)}</p>
        </div>
      </div>

      {/* Lá vàng nhặt được trong phiên */}
      <div className="mx-4 mt-3 flex items-center justify-center gap-2 rounded-[14px] border border-gold/40 bg-[#FBF4E4] py-2.5 text-[13px] font-medium text-wood dark:bg-[#2E2718]">
        <GoldLeaf size={20} />
        Lá vàng tâm thành nhặt được:
        <span className="tabular text-[15px] font-bold text-gold-text">{stat.gold}</span> lá
      </div>

      {/* Lời nhắc */}
      <p className="serif mx-4 mt-3 rounded-[14px] border border-line bg-card px-4 py-3 text-center text-[13.5px] italic leading-relaxed text-ink shadow-card">
        “Quét sạch rác sân, quét sạch phiền não trong tâm.”
      </p>

      {/* Nhạc thiền & mức độ */}
      <div className="relative mx-4 mt-3 grid grid-cols-2 gap-3">
        <button type="button" role="switch" aria-checked={sweep.music} onClick={() => store.update('sweep', { music: !sweep.music })} className="card flex h-[38px] items-center justify-center gap-1.5 text-[12.5px] font-semibold text-wood transition hover:border-gold/50 active:scale-[0.97]">
          Nhạc Thiền: <span className={sweep.music ? 'text-gold-text' : 'text-muted'}>{sweep.music ? 'Bật' : 'Tắt'}</span>
          <Music size={15} strokeWidth={1.8} className={sweep.music ? 'text-gold-text' : 'text-muted'} />
        </button>
        <button type="button" onClick={() => setLevelOpen((v) => !v)} aria-haspopup="listbox" aria-expanded={levelOpen} className="card flex h-[38px] items-center justify-center gap-1 text-[12.5px] font-semibold text-wood transition hover:border-gold/50 active:scale-[0.97]">
          Mức độ: <span className="text-gold-text">{sweep.level}</span>
          <ChevronDown size={15} strokeWidth={1.8} className={`transition-transform ${levelOpen ? 'rotate-180' : ''}`} />
        </button>
        {levelOpen && (
          <>
            <div className="fixed inset-0 z-20" onClick={() => setLevelOpen(false)} />
            <ul role="listbox" className="card absolute bottom-[46px] right-0 z-30 w-[170px] overflow-hidden p-1.5 animate-pop-in">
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
      <div className="mx-4 mt-3 flex justify-center">
        <button type="button" onClick={finish} className={`gold-btn h-[42px] rounded-full px-8 text-[14px] font-semibold tracking-wide ${done ? 'animate-pulse-soft' : ''}`}>
          Hoàn Thành Công Quả
        </button>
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
                go('gild');
              }}
              className="outline-btn h-[38px] w-full rounded-full text-[13px] font-semibold"
            >
              Đi dát vàng tượng Phật
            </button>
          </div>
        }
      >
        <p className="text-center text-[13px] leading-relaxed text-ink">
          Đã quét sạch <span className="tabular font-semibold text-wood">{st.total} lá đa</span> trong{' '}
          <span className="tabular font-semibold text-wood">{mmss(elapsed)}</span>.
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
