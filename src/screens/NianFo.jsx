// Niệm Phật & Lần Chuỗi
import { useRef, useState } from 'react';
import { Bell, Check, ChevronDown, Pencil, Vibrate } from 'lucide-react';
import { MokugyoIcon } from '../components/Icons';
import { Modal, fmt } from '../components/ui';
import { store, useStore } from '../lib/store';
import { BUDDHA_NAMES, GOAL_PRESETS, HOI_HUONG_KE } from '../data/content';
import { playBell, playMokugyo } from '../lib/audio';
import { vibrate } from '../lib/haptics';
import { toast } from '../lib/toast';

const BEADS = 48; // số hạt vẽ trên vòng (gồm hạt đầu có tua)
const STEP = 360 / BEADS;
const CX = 150;
const CY = 142;
const R = 120;
const MOTHER_ANGLE = 36; // hạt đầu (có tua) ở phía dưới bên phải

export default function NianFoScreen() {
  const nianfo = useStore((s) => s.nianfo);
  const [spin, setSpin] = useState(0);
  const [ripples, setRipples] = useState([]);
  const [bump, setBump] = useState(0);
  const [nameOpen, setNameOpen] = useState(false);
  const [goalOpen, setGoalOpen] = useState(false);
  const [dedicateOpen, setDedicateOpen] = useState(false);
  const [customGoal, setCustomGoal] = useState('');
  const reachedRef = useRef(false);
  const seq = useRef(0);

  const pct = Math.min(nianfo.count / nianfo.goal, 1);
  const arcLen = 2 * Math.PI * 98;

  const count = (e) => {
    // Thêm 1 câu niệm
    store.set((s) => ({
      ...s,
      nianfo: { ...s.nianfo, count: s.nianfo.count + 1, total: s.nianfo.total + 1 },
      today: { ...s.today, nianfo: s.today.nianfo + 1 },
    }));
    setSpin((v) => v + STEP);
    setBump((v) => v + 1);
    if (nianfo.sound) playMokugyo();
    if (nianfo.vibrate) vibrate(12);

    // Vòng tròn lan tỏa tại điểm chạm
    const rect = e.currentTarget.getBoundingClientRect();
    const id = ++seq.current;
    setRipples((r) => [...r, { id, x: e.clientX - rect.left, y: e.clientY - rect.top }]);
    setTimeout(() => setRipples((r) => r.filter((x) => x.id !== id)), 650);

    const next = nianfo.count + 1;
    if (nianfo.bell && next % 108 === 0) {
      setTimeout(() => playBell(0.5, 392), 90);
      toast(`Hoàn thành ${fmt(next / 108)} vòng tràng hạt (108 câu)`, { icon: <Bell size={15} /> });
    }
    if (next >= nianfo.goal && !reachedRef.current) {
      reachedRef.current = true;
      setTimeout(() => playBell(0.6, 523.25), 250);
      toast(`Đã tròn mục tiêu ${fmt(nianfo.goal)} câu.\nHãy Hồi Hướng Công Đức.`, { duration: 3200 });
    }
    if (next < nianfo.goal) reachedRef.current = false;
  };

  const dedicate = () => {
    const n = nianfo.count;
    if (!n) return;
    playBell(0.6, 440);
    setTimeout(() => playBell(0.5, 523.25), 700);
    setTimeout(() => playBell(0.45, 659.25), 1500);
    vibrate([20, 80, 20, 80, 20]);
    store.set((s) => ({ ...s, nianfo: { ...s.nianfo, count: 0, dedicated: s.nianfo.dedicated + 1 } }));
    reachedRef.current = false;
    setDedicateOpen(false);
    toast(`Đã hồi hướng công đức ${fmt(n)} câu niệm Phật`);
  };

  const saveGoal = () => {
    const parsed = Number.parseInt(customGoal, 10);
    if (parsed >= 10 && parsed <= 1000000) {
      store.update('nianfo', { goal: parsed });
      setGoalOpen(false);
    }
  };

  return (
    <div className="h-full overflow-y-auto no-scrollbar overscroll-contain px-4 pb-4">
      <p className="pt-3 text-center text-[10.5px] font-semibold tracking-[0.28em] text-gold-text">NIỆM PHẬT</p>
      <h1 className="serif mt-1 text-center text-[20px] font-bold leading-tight text-wood">Niệm Phật &amp; Lần Chuỗi</h1>
      <button
        type="button"
        onClick={() => setNameOpen(true)}
        className="serif mx-auto mt-0.5 flex items-center gap-1 rounded-full px-3 py-1 text-[14.5px] font-medium text-ink transition hover:bg-gold/10 active:scale-95"
        aria-label="Đổi danh hiệu niệm"
      >
        {nianfo.name}
        <ChevronDown size={14} className="text-gold-text" />
      </button>

      {/* Tràng hạt */}
      <div className="relative mx-auto mt-3 w-full max-w-[318px] select-none" style={{ touchAction: 'manipulation' }}>
        <button
          type="button"
          onClick={count}
          onContextMenu={(e) => e.preventDefault()}
          aria-label="Chạm để niệm, lần hạt"
          className="relative block w-full cursor-pointer appearance-none rounded-full bg-transparent p-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold/60"
        >
          <svg viewBox="0 0 300 320" className="block w-full overflow-visible">
            <defs>
              <radialGradient id="bead" cx="35%" cy="30%" r="75%">
                <stop offset="0" stopColor="#D7A478" />
                <stop offset="0.45" stopColor="#A96F42" />
                <stop offset="1" stopColor="#6F4223" />
              </radialGradient>
              <radialGradient id="beadHi" cx="35%" cy="30%" r="75%">
                <stop offset="0" stopColor="#FFF1D6" />
                <stop offset="0.4" stopColor="#E4BE6A" />
                <stop offset="1" stopColor="#9A742A" />
              </radialGradient>
            </defs>
            {/* quỹ đạo mảnh */}
            <circle cx={CX} cy={CY} r={R} fill="none" stroke="#D8C7AE" strokeWidth="1" strokeOpacity="0.7" />
            {/* vòng hạt gỗ xoay từng bước */}
            <g
              style={{
                transform: `rotate(${spin}deg)`,
                transformOrigin: `${CX}px ${CY}px`,
                transition: 'transform 130ms cubic-bezier(0.3, 0.9, 0.5, 1)',
              }}
            >
              {Array.from({ length: BEADS - 1 }, (_, i) => {
                const a = ((MOTHER_ANGLE + (i + 0.5) * STEP) * Math.PI) / 180;
                return (
                  <circle
                    key={i}
                    cx={CX + R * Math.cos(a)}
                    cy={CY + R * Math.sin(a)}
                    r={7.2}
                    fill="url(#bead)"
                    stroke="#4F3019"
                    strokeWidth="0.6"
                  />
                );
              })}
            </g>
            {/* hạt đầu + tua cửa */}
            <g>
              <circle
                cx={CX + R * Math.cos((MOTHER_ANGLE * Math.PI) / 180)}
                cy={CY + R * Math.sin((MOTHER_ANGLE * Math.PI) / 180)}
                r={9.6}
                fill="url(#beadHi)"
                stroke="#7A5A17"
                strokeWidth="0.8"
              />
              {[-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map((i) => (
                <path
                  key={i}
                  d={`M${CX + 104} ${CY + 81} q ${i * 2.1} 24 ${i * 3.1} 48`}
                  fill="none"
                  stroke={i % 2 ? '#C98F55' : '#B57A40'}
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
              ))}
              <rect x={CX + 96} y={CY + 79} width="16" height="7" rx="2.4" fill="#A86F3D" stroke="#7A4A22" strokeWidth="0.6" />
              <path d={`M${CX + 100.5} ${CY + 72} l3 8 l5 -2 l-3 -8z`} fill="#C98F55" stroke="#7A4A22" strokeWidth="0.6" />
            </g>
            {/* vòng tiến trình vàng */}
            <circle cx={CX} cy={CY} r={98} fill="var(--card)" stroke="#E6D4B0" strokeWidth="3.5" strokeOpacity="0.55" />
            <circle
              cx={CX}
              cy={CY}
              r={98}
              fill="none"
              stroke="var(--gold)"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeDasharray={arcLen}
              strokeDashoffset={arcLen * (1 - pct)}
              transform={`rotate(-90 ${CX} ${CY})`}
              style={{ transition: 'stroke-dashoffset 0.3s ease-out' }}
            />
          </svg>
          {/* Bộ đếm */}
          <div className="pointer-events-none absolute inset-x-0 top-[13%] flex h-[54%] flex-col items-center justify-center">
            <span key={bump} className="tabular animate-pop-in text-[44px] font-semibold leading-none text-wood">
              {fmt(nianfo.count)}
            </span>
            <span className="mt-1.5 text-[11.5px] tracking-[0.12em] text-muted">CÂU NIỆM</span>
          </div>
          {ripples.map((r) => (
            <span
              key={r.id}
              className="anim-ring-out pointer-events-none absolute h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-gold"
              style={{ left: r.x, top: r.y }}
            />
          ))}
        </button>
      </div>

      {/* Nút lớn */}
      <button type="button" onClick={count} className="gold-btn mt-3 h-[46px] w-full rounded-full text-[14px] font-bold tracking-[0.16em] active:scale-[0.97]">
        CHẠM ĐỂ NIỆM / LẦN HẠT
      </button>

      {/* Cài đặt nhanh */}
      <div className="mt-3 flex items-center justify-center gap-2">
        <Chip on={nianfo.sound} onClick={() => store.update('nianfo', { sound: !nianfo.sound })} icon={<MokugyoIcon size={14} />} label="Mõ" />
        <Chip on={nianfo.bell} onClick={() => store.update('nianfo', { bell: !nianfo.bell })} icon={<Bell size={13} />} label="Chuông" />
        <Chip on={nianfo.vibrate} onClick={() => store.update('nianfo', { vibrate: !nianfo.vibrate })} icon={<Vibrate size={14} />} label="Rung" />
      </div>

      {/* Mục tiêu & Hồi hướng */}
      <section className="card mt-3 p-4">
        <div className="flex items-center justify-between">
          <p className="text-[13.5px] font-semibold text-wood">
            Mục tiêu: <span className="tabular text-gold-text">{fmt(nianfo.goal)}</span> câu
          </p>
          <button
            type="button"
            onClick={() => {
              setCustomGoal('');
              setGoalOpen(true);
            }}
            className="flex items-center gap-1 text-[12px] font-medium text-muted transition hover:text-gold-text active:scale-95"
          >
            <Pencil size={12} /> Chỉnh sửa
          </button>
        </div>
        <div className="mt-2 flex items-center gap-3">
          <div className="h-[7px] flex-1 overflow-hidden rounded-full bg-gold/15">
            <div className="h-full rounded-full bg-gradient-to-r from-[#D9B765] to-[#B8913C] transition-[width] duration-300 ease-out" style={{ width: `${pct * 100}%` }} />
          </div>
          <span className="tabular text-[11.5px] text-muted">
            {fmt(nianfo.count)} / {fmt(nianfo.goal)}
          </span>
        </div>
        <button type="button" onClick={() => setDedicateOpen(true)} className="outline-btn mt-3 h-[40px] w-full rounded-full text-[13.5px] font-semibold">
          Hồi Hướng Công Đức
        </button>
      </section>

      {/* Chọn danh hiệu */}
      <Modal open={nameOpen} onClose={() => setNameOpen(false)} title="Chọn danh hiệu niệm">
        <ul className="max-h-[300px] overflow-y-auto no-scrollbar">
          {BUDDHA_NAMES.map((n) => (
            <li key={n}>
              <button
                type="button"
                onClick={() => {
                  store.update('nianfo', { name: n });
                  setNameOpen(false);
                }}
                className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-[14px] transition ${
                  n === nianfo.name ? 'bg-gold/15 font-semibold text-gold-text' : 'text-ink hover:bg-gold/8'
                }`}
              >
                {n}
                {n === nianfo.name && <Check size={16} />}
              </button>
            </li>
          ))}
        </ul>
      </Modal>

      {/* Chỉnh sửa mục tiêu */}
      <Modal open={goalOpen} onClose={() => setGoalOpen(false)} title="Mục tiêu số câu niệm">
        <div className="flex flex-wrap justify-center gap-2">
          {GOAL_PRESETS.map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => {
                store.update('nianfo', { goal: g });
                setGoalOpen(false);
              }}
              className={`tabular rounded-full border px-3.5 py-1.5 text-[13px] font-medium transition active:scale-95 ${
                g === nianfo.goal ? 'border-gold bg-gold/15 text-gold-text' : 'border-line text-ink hover:border-gold/50'
              }`}
            >
              {fmt(g)}
            </button>
          ))}
        </div>
        <div className="mt-4 flex gap-2">
          <input
            type="number"
            inputMode="numeric"
            min={10}
            value={customGoal}
            onChange={(e) => setCustomGoal(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && saveGoal()}
            placeholder="Nhập số câu khác…"
            className="min-w-0 flex-1 rounded-xl border border-line bg-paper px-3 py-2 text-[14px] text-wood outline-none transition focus:border-gold"
          />
          <button type="button" onClick={saveGoal} className="gold-btn rounded-xl px-4 text-[13px] font-semibold">
            Lưu
          </button>
        </div>
      </Modal>

      {/* Hồi hướng công đức */}
      <Modal
        open={dedicateOpen}
        onClose={() => setDedicateOpen(false)}
        title="Hồi Hướng Công Đức"
        footer={
          <button type="button" onClick={dedicate} disabled={!nianfo.count} className="gold-btn h-[44px] w-full rounded-full text-[14px] font-semibold tracking-wide">
            Hồi Hướng Công Đức
          </button>
        }
      >
        <p className="text-center text-[12.5px] text-muted">
          {nianfo.count ? (
            <>
              Công đức <span className="tabular font-semibold text-gold-text">{fmt(nianfo.count)}</span> câu <span className="font-medium text-ink">{nianfo.name}</span>
            </>
          ) : (
            'Chưa có câu niệm nào để hồi hướng.'
          )}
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

function Chip({ on, onClick, icon, label }) {
  return (
    <button
      type="button"
      onClick={onClick}
      role="switch"
      aria-checked={on}
      className={`flex h-[30px] items-center gap-1.5 rounded-full border px-3 text-[12px] font-medium transition active:scale-95 ${
        on ? 'border-gold/45 bg-gold/12 text-gold-text' : 'border-line bg-card text-muted'
      }`}
    >
      {icon}
      {label}: {on ? 'Bật' : 'Tắt'}
    </button>
  );
}
