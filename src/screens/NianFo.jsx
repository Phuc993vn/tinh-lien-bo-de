// Niệm Phật & Lần Chuỗi – bố cục, cỡ chữ, khoảng cách theo đúng ảnh mẫu 1.
import { useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { Modal, ScreenHeading, fmt } from '../components/ui';
import { store, useStore } from '../lib/store';
import { BUDDHA_NAMES, GOAL_PRESETS, HOI_HUONG_KE } from '../data/content';
import { playBell, playMokugyo } from '../lib/audio';
import { vibrate } from '../lib/haptics';
import { toast } from '../lib/toast';

const SLOTS = 32; // số vị trí hạt trên vòng (gồm hạt đầu mang tua)
const STEP = 360 / SLOTS;
const MOTHER = 12; // vị trí hạt đầu: 135° theo chiều kim đồng hồ (phía dưới bên phải)
const CX = 160;
const CY = 158;
const R = 140;
const ANG = (i) => ((i * STEP * Math.PI) / 180);

const CARD = 'border border-[#F0E7DD] bg-card shadow-[0_4px_12px_rgba(74,59,50,0.04)] dark:border-line';

function SpeakerIcon({ size = 17 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
      <path d="M3.5 9.2h3.6L12 5.1v13.8l-4.9-4.1H3.5z" fill="#C8A252" stroke="#C8A252" strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M15.2 9a4.4 4.4 0 0 1 0 6M18 6.6a8 8 0 0 1 0 10.8" fill="none" stroke="#C8A252" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}
function BellIcon({ size = 17 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
      <path d="M12 3a6 6 0 0 0-6 6v3.6c0 .7-.3 1.4-.8 1.9L4 15.7c-.6.6-.2 1.6.6 1.6h14.8c.8 0 1.2-1 .6-1.6l-1.2-1.2a2.7 2.7 0 0 1-.8-1.9V9a6 6 0 0 0-6-6z" fill="#C8A252" stroke="#C8A252" strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M10 19.6a2.1 2.1 0 0 0 4 0" fill="none" stroke="#C8A252" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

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
  const wrapRef = useRef(null);

  const pct = Math.min(nianfo.count / nianfo.goal, 1);
  const arcLen = 2 * Math.PI * 90;
  const mx = CX + R * Math.sin(ANG(MOTHER));
  const my = CY - R * Math.cos(ANG(MOTHER));

  const count = (e) => {
    store.set((s) => ({
      ...s,
      nianfo: { ...s.nianfo, count: s.nianfo.count + 1, total: s.nianfo.total + 1 },
      today: { ...s.today, nianfo: s.today.nianfo + 1 },
    }));
    setSpin((v) => v + STEP);
    setBump((v) => v + 1);
    if (nianfo.sound) playMokugyo();
    vibrate(12);
    // hạt nảy nhẹ
    wrapRef.current?.animate?.(
      [
        { transform: 'scale(1)' },
        { transform: 'scale(1.022)', offset: 0.35 },
        { transform: 'scale(1)' },
      ],
      { duration: 190, easing: 'ease-out' }
    );

    const rect = e.currentTarget.getBoundingClientRect();
    const id = ++seq.current;
    setRipples((r) => [...r, { id, x: e.clientX - rect.left, y: e.clientY - rect.top }]);
    setTimeout(() => setRipples((r) => r.filter((x) => x.id !== id)), 650);

    const next = nianfo.count + 1;
    if (nianfo.bell && next % 108 === 0) {
      setTimeout(() => playBell(0.5, 392), 90);
      toast(`Hoàn thành ${fmt(next / 108)} vòng tràng hạt (108 câu)`);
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
    <div className="h-full overflow-y-auto no-scrollbar overscroll-contain pb-4">
      <ScreenHeading label="Niệm Phật" title="Niệm Phật & Lần Chuỗi" />
      <button
        type="button"
        onClick={() => setNameOpen(true)}
        className="serif mx-auto mt-[3px] flex items-center gap-1 rounded-full px-3 py-[2px] text-[14.5px] text-wood transition hover:bg-gold/10 active:scale-95 dark:text-ink"
        aria-label="Đổi danh hiệu niệm"
      >
        {nianfo.name}
        <ChevronDown size={14} className="text-gold-text" />
      </button>

      {/* Tràng hạt */}
      <div ref={wrapRef} className="relative mx-auto mt-[24px] w-[318px] max-w-[84vw] select-none" style={{ touchAction: 'manipulation' }}>
        <button
          type="button"
          onClick={count}
          onContextMenu={(e) => e.preventDefault()}
          aria-label="Chạm để niệm, lần hạt"
          className="relative block w-full cursor-pointer appearance-none rounded-full bg-transparent p-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold/60"
        >
          <svg viewBox="-15 -15 360 360" className="block w-full overflow-visible">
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
              <filter id="discShadow" x="-20%" y="-20%" width="140%" height="140%">
                <feDropShadow dx="0" dy="3" stdDeviation="6" floodColor="#8a6a45" floodOpacity="0.16" />
              </filter>
            </defs>
            {/* vòng hạt gỗ xoay từng bước */}
            <g style={{ transform: `rotate(${spin}deg)`, transformOrigin: `${CX}px ${CY}px`, transition: 'transform 130ms cubic-bezier(0.3, 0.9, 0.5, 1)' }}>
              {Array.from({ length: SLOTS }, (_, i) => i)
                .filter((i) => i !== MOTHER)
                .map((i) => (
                  <g key={i}>
                    <circle cx={CX + R * Math.sin(ANG(i))} cy={CY - R * Math.cos(ANG(i))} r={12} fill="url(#bead)" stroke="#4F3019" strokeWidth="0.6" />
                    <ellipse cx={CX + R * Math.sin(ANG(i)) - 3.5} cy={CY - R * Math.cos(ANG(i)) - 4.5} rx={3.2} ry={2.2} fill="#fff" fillOpacity="0.3" />
                  </g>
                ))}
            </g>
            {/* đĩa trắng + vòng tiến trình vàng */}
            <circle cx={CX} cy={CY} r={93} fill="var(--card)" stroke="#F1EAE0" strokeWidth="1" filter="url(#discShadow)" />
            <circle cx={CX} cy={CY} r={90} fill="none" stroke="#EDE6DE" strokeWidth="6.5" />
            <circle
              cx={CX}
              cy={CY}
              r={90}
              fill="none"
              stroke="#C8A252"
              strokeWidth="6.5"
              strokeLinecap="round"
              strokeDasharray={arcLen}
              strokeDashoffset={arcLen * (1 - pct)}
              transform={`rotate(-90 ${CX} ${CY})`}
              style={{ transition: 'stroke-dashoffset 0.3s ease-out' }}
            />
            {/* tua cửa */}
            <g strokeLinecap="round">
              <path d={`M${mx} ${my}l14 14`} stroke="#B8913E" strokeWidth="4" />
              <circle cx={mx} cy={my} r={15} fill="url(#beadHi)" stroke="#7A5A17" strokeWidth="0.9" />
              <path d={`M${mx - 11} ${my + 5}q11 7 22 0M${mx - 9} ${my - 7}q9 6 18 0`} fill="none" stroke="#7A5A17" strokeWidth="1" strokeOpacity="0.6" />
              <circle cx={mx + 19} cy={my + 19} r={6} fill="#E2B955" stroke="#9A742A" strokeWidth="0.8" />
              <path d={`M${mx + 22} ${my + 23}l12 12`} stroke="#C8A252" strokeWidth="7" />
              {Array.from({ length: 13 }, (_, k) => {
                const t = (k - 6) / 6;
                return <path key={k} d={`M${mx + 31} ${my + 32}q${6 + t * 12} ${16 + Math.abs(t) * 4} ${8 + t * 30} ${44 + t * 6}`} fill="none" stroke={k % 2 ? '#E0B656' : '#C7962F'} strokeWidth="2" />;
              })}
            </g>
          </svg>
          {/* Bộ đếm */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center" style={{ paddingBottom: 0 }}>
            <span key={bump} className="tabular animate-pop-in text-[50px] font-bold leading-none tracking-[-0.01em] text-title">
              {fmt(nianfo.count)}
            </span>
          </div>
          {ripples.map((r) => (
            <span key={r.id} className="anim-ring-out pointer-events-none absolute h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-gold" style={{ left: r.x, top: r.y }} />
          ))}
        </button>
      </div>

      {/* Nút lớn */}
      <button type="button" onClick={count} className="gold-btn mx-auto mt-[22px] flex h-[50px] w-[291px] max-w-full items-center justify-center rounded-full text-[16px] font-bold uppercase tracking-[0.02em]">
        Chạm để niệm / Lần hạt
      </button>

      {/* Âm thanh */}
      <div className="mt-[16px] flex items-center justify-center gap-[36px]">
        <button type="button" role="switch" aria-checked={nianfo.sound} onClick={() => store.update('nianfo', { sound: !nianfo.sound })} className="flex items-center gap-[7px] text-[13.5px] text-wood transition active:scale-95 dark:text-ink">
          <SpeakerIcon />
          Mõ: <span className="font-semibold">{nianfo.sound ? 'Bật' : 'Tắt'}</span>
        </button>
        <button type="button" role="switch" aria-checked={nianfo.bell} onClick={() => store.update('nianfo', { bell: !nianfo.bell })} className="flex items-center gap-[7px] text-[13.5px] text-wood transition active:scale-95 dark:text-ink">
          <BellIcon />
          Chuông: <span className="font-semibold">{nianfo.bell ? 'Bật' : 'Tắt'}</span>
        </button>
      </div>

      {/* Mục tiêu & Hồi hướng */}
      <section className={`mx-[17px] mt-[26px] rounded-[16px] p-[16px] ${CARD}`}>
        <div className="flex items-center justify-between">
          <p className="tabular text-[15px] font-bold text-title">
            Mục tiêu: {fmt(nianfo.goal)} câu
          </p>
          <button type="button" onClick={() => { setCustomGoal(''); setGoalOpen(true); }} className="flex items-center gap-1 text-[14px] text-sub transition hover:text-wood active:scale-95 dark:text-muted">
            Chỉnh sửa
          </button>
        </div>
        <div className="mt-[12px] h-[9px] overflow-hidden rounded-full bg-[#EEE8E1] dark:bg-gold/15">
          <div className="h-full rounded-full bg-[#C8A252] transition-[width] duration-300 ease-out" style={{ width: `${pct * 100}%` }} />
        </div>
        <button type="button" onClick={() => setDedicateOpen(true)} className="mt-[16px] h-[36px] w-full rounded-[8px] border border-gold bg-card text-[15px] font-bold text-title transition active:scale-[0.98]">
          Hồi Hướng Công Đức
        </button>
      </section>

      {/* Chọn danh hiệu */}
      <Modal open={nameOpen} onClose={() => setNameOpen(false)} title="Chọn danh hiệu niệm">
        <ul>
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
            className="min-w-0 flex-1 rounded-xl border border-line bg-paper-2 px-3 py-2 text-[14px] text-wood outline-none transition focus:border-gold"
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
