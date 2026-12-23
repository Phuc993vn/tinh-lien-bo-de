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
// Hệ toạ độ khung tràng hạt 390×336 (đúng số đo ảnh mẫu): tâm vòng (195, 151),
// tâm hạt cách tâm vòng 135.5px, bán kính hạt 12.2px, đĩa trắng bán kính 98px, vòng tiến trình bán kính 93.5px.
const CX = 195;
const CY = 151;
const R = 135.5;
const ANG = (i) => ((i * STEP * Math.PI) / 180);

const BASE = import.meta.env.BASE_URL;
/** Hạt gỗ và tua lụa: ảnh Gemini chụp trên nền trắng, đã tách nền (scripts/build-scenes.mjs). */
const BEAD_SRC = `${BASE}scenes/hat-day.webp`;
const TASSEL_SRC = `${BASE}scenes/tua-cua.webp`;
/** Cỡ hiển thị của tua cửa và vị trí tâm nút tua trong ảnh (tỉ lệ 0–1, ghi trong assets/gemini/hat-tua.json). */
const TASSEL_W = 36;
const TASSEL_H = 71.4;
const TASSEL_KNOT = { x: 0.513, y: 0.104 };
/** Tua cửa nghiêng bao nhiêu độ so với phương thẳng đứng (rủ xuống phía bên phải như ảnh mẫu). */
const TASSEL_TILT = -39.5;
/** Bán kính hạt thường / hạt đầu, và toạ độ tâm nút tua tính từ tâm hạt đầu (trên trục nghiêng của tua). */
const BEAD_R = 12.2;
const MOTHER_R = 13;
const KNOT = { x: 25.6, y: 31.0 };

const CARD = 'border border-[#F0E7DD] bg-card shadow-[0_4px_12px_rgba(74,59,50,0.04)] dark:border-line';

function SpeakerIcon({ size = 19 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
      <path d="M3.5 9.2h3.6L12 5.1v13.8l-4.9-4.1H3.5z" fill="#C8A252" stroke="#C8A252" strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M15.2 9a4.4 4.4 0 0 1 0 6M18 6.6a8 8 0 0 1 0 10.8" fill="none" stroke="#C8A252" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}
function BellIcon({ size = 19 }) {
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
  const arcLen = 2 * Math.PI * 93.5;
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
        className="mx-auto mt-[6px] flex items-center gap-1 rounded-full px-3 py-[2px] text-[15px] text-[#4a4642] transition hover:bg-gold/10 active:scale-95 dark:text-ink"
        aria-label="Đổi danh hiệu niệm"
      >
        {nianfo.name}
        <ChevronDown size={14} className="text-gold-text" />
      </button>

      {/* Tràng hạt */}
      <div ref={wrapRef} className="relative mx-auto mt-[30px] w-full max-w-[390px] select-none" style={{ touchAction: 'manipulation' }}>
        <button
          type="button"
          onClick={count}
          onContextMenu={(e) => e.preventDefault()}
          aria-label="Chạm để niệm, lần hạt"
          className="relative block w-full cursor-pointer appearance-none rounded-[48%] bg-transparent p-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold/60"
        >
          <svg viewBox="0 0 390 336" className="block w-full overflow-visible">
            <defs>
              <filter id="discShadow" x="-15%" y="-15%" width="130%" height="130%">
                <feDropShadow dx="0" dy="2" stdDeviation="4" floodColor="#8a6a45" floodOpacity="0.22" />
              </filter>
              <filter id="beadShadow" x="-20%" y="-20%" width="140%" height="140%">
                <feDropShadow dx="0" dy="2" stdDeviation="1.3" floodColor="#5a3a28" floodOpacity="0.34" />
              </filter>
            </defs>
            {/* vòng hạt gỗ xoay từng bước */}
            <g filter="url(#beadShadow)" style={{ transform: `rotate(${spin}deg)`, transformOrigin: `${CX}px ${CY}px`, transition: 'transform 130ms cubic-bezier(0.3, 0.9, 0.5, 1)' }}>
              {Array.from({ length: SLOTS }, (_, i) => i)
                .filter((i) => i !== MOTHER)
                .map((i) => (
                  <image key={i} href={BEAD_SRC} x={CX + R * Math.sin(ANG(i)) - BEAD_R} y={CY - R * Math.cos(ANG(i)) - BEAD_R} width={BEAD_R * 2} height={BEAD_R * 2} />
                ))}
            </g>
            {/* đĩa trắng + vòng tiến trình vàng */}
            <circle cx={CX} cy={CY} r={98} fill="var(--card)" filter="url(#discShadow)" />
            <circle cx={CX} cy={CY} r={93.5} fill="none" stroke="#EDE6DC" strokeWidth={8.5} />
            <circle
              cx={CX}
              cy={CY}
              r={93.5}
              fill="none"
              stroke="#D2A746"
              strokeWidth={8.5}
              strokeLinecap="butt"
              strokeDasharray={arcLen}
              strokeDashoffset={arcLen * (1 - pct)}
              transform={`rotate(-90 ${CX} ${CY})`}
              style={{ transition: 'stroke-dashoffset 0.3s ease-out' }}
            />
            {/* hạt đầu (to hơn) mang tua cửa */}
            <g filter="url(#beadShadow)">
              <image href={BEAD_SRC} x={mx - MOTHER_R} y={my - MOTHER_R} width={MOTHER_R * 2} height={MOTHER_R * 2} />
            </g>
            {/* hột nhỏ + tua lụa vàng: tính từ tâm hạt đầu, nghiêng TASSEL_TILT độ so với phương thẳng đứng */}
            <g transform={`translate(${mx} ${my})`}>
              <g transform={`rotate(${TASSEL_TILT})`}>
                <rect x={-4.2} y={12.5} width={8.4} height={21} rx={3.4} fill="#8A5A3E" stroke="#5A3624" strokeWidth="0.6" />
                <path d="M-4.2 17h8.4M-4.2 21h8.4M-4.2 25h8.4M-4.2 29h8.4" stroke="#5A3624" strokeWidth="0.7" strokeOpacity="0.6" fill="none" />
              </g>
              <image
                href={TASSEL_SRC}
                x={KNOT.x - TASSEL_W * TASSEL_KNOT.x}
                y={KNOT.y - TASSEL_H * TASSEL_KNOT.y}
                width={TASSEL_W}
                height={TASSEL_H}
                transform={`rotate(${TASSEL_TILT} ${KNOT.x} ${KNOT.y})`}
              />
            </g>
          </svg>
          {/* Bộ đếm */}
          <div className="pointer-events-none absolute left-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center" style={{ top: '44.94%' }}>
            <span key={bump} className="tabular animate-pop-in text-[44px] font-bold leading-none tracking-[-0.01em] text-title">
              {fmt(nianfo.count)}
            </span>
          </div>
          {ripples.map((r) => (
            <span key={r.id} className="anim-ring-out pointer-events-none absolute h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-gold" style={{ left: r.x, top: r.y }} />
          ))}
        </button>
      </div>

      {/* Nút lớn */}
      <button type="button" onClick={count} className="gold-btn mx-auto mt-[21px] flex h-[49px] w-[286px] max-w-full items-center justify-center rounded-full text-[16.5px] font-bold uppercase tracking-[0.02em]">
        Chạm để niệm / Lần hạt
      </button>

      {/* Âm thanh */}
      <div className="mt-[18px] flex items-center justify-center gap-[24px]">
        <button type="button" role="switch" aria-checked={nianfo.sound} onClick={() => store.update('nianfo', { sound: !nianfo.sound })} className="flex items-center gap-[8px] text-[14px] text-wood transition active:scale-95 dark:text-ink">
          <SpeakerIcon />
          Mõ: <span className="font-semibold">{nianfo.sound ? 'Bật' : 'Tắt'}</span>
        </button>
        <button type="button" role="switch" aria-checked={nianfo.bell} onClick={() => store.update('nianfo', { bell: !nianfo.bell })} className="flex items-center gap-[8px] text-[14px] text-wood transition active:scale-95 dark:text-ink">
          <BellIcon />
          Chuông: <span className="font-semibold">{nianfo.bell ? 'Bật' : 'Tắt'}</span>
        </button>
      </div>

      {/* Mục tiêu & Hồi hướng */}
      <section className={`mx-[19px] mt-[28px] rounded-[16px] px-[16px] pb-[10px] pt-[16px] ${CARD}`}>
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
