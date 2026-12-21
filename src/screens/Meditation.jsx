// Thiền Định Tĩnh Tâm
import { useEffect, useState } from 'react';
import { Bell, CloudRain, Droplets, Pause, Play } from 'lucide-react';
import { Modal, mmss } from '../components/ui';
import { store, useStore } from '../lib/store';
import { playBell } from '../lib/audio';
import { vibrate } from '../lib/haptics';
import { endSessionEarly, pauseSession, remainingNow, resumeSession, session, startSession, stopSession } from '../lib/meditationSession';

const DURATIONS = [15, 20, 30, 45, 60];
const SOUNDS = [
  { id: 'bell', label: 'Tiếng Chuông', Icon: Bell },
  { id: 'stream', label: 'Suối chảy', Icon: Droplets },
  { id: 'rain', label: 'Mưa nhẹ', Icon: CloudRain },
];

const petal = (tip, w, base) => {
  const mid = (tip + base) / 2;
  return `M0 ${-tip} C ${w * 0.5} ${-tip - 1}, ${w} ${-mid - 12}, ${w} ${-mid} C ${w} ${-mid + 16}, ${w * 0.72} ${-base - 3}, ${w * 0.42} ${-base} L 0 ${-base + 8} L ${-w * 0.42} ${-base} C ${-w * 0.72} ${-base - 3}, ${-w} ${-mid + 16}, ${-w} ${-mid} C ${-w} ${-mid - 12}, ${-w * 0.5} ${-tip - 1}, 0 ${-tip} Z`;
};

function PetalRing({ n, offset = 0, tip, w, base, fill, stroke, opacity = 1, vein }) {
  return (
    <g opacity={opacity}>
      {Array.from({ length: n }, (_, i) => (
        <g key={i} transform={`rotate(${offset + (i * 360) / n})`}>
          <path d={petal(tip, w, base)} fill={fill} stroke={stroke} strokeWidth="1" />
          {vein && <path d={`M0 ${-base - 3}V${-tip * 0.7}`} stroke={vein} strokeWidth="0.8" strokeOpacity="0.35" />}
        </g>
      ))}
    </g>
  );
}

/** Đài sen tỏa sáng vàng dịu. */
function LotusDisc({ scale, ms }) {
  return (
    <svg viewBox="-160 -160 320 320" className="block w-full overflow-visible">
      <defs>
        <radialGradient id="lotus-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0.45" stopColor="#E9C977" stopOpacity="0.55" />
          <stop offset="0.75" stopColor="#E9C977" stopOpacity="0.22" />
          <stop offset="1" stopColor="#E9C977" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="lotus-1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E3C879" />
          <stop offset="1" stopColor="#F4E3B4" />
        </linearGradient>
        <linearGradient id="lotus-2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F0D998" />
          <stop offset="1" stopColor="#FBF1D6" />
        </linearGradient>
        <linearGradient id="lotus-3" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F8E8B8" />
          <stop offset="1" stopColor="#FFFBF0" />
        </linearGradient>
      </defs>
      <circle r="158" fill="url(#lotus-glow)" />
      <g
        style={{
          transform: `scale(${scale})`,
          transformOrigin: '0px 0px',
          transition: `transform ${ms}ms ease-in-out`,
        }}
      >
        <PetalRing n={12} tip={148} w={19} base={62} fill="url(#lotus-1)" stroke="#C8A252" opacity={0.95} vein="#B98C2E" />
        <PetalRing n={12} offset={15} tip={116} w={17} base={60} fill="url(#lotus-2)" stroke="#CFAC58" vein="#B98C2E" />
        <PetalRing n={8} offset={22.5} tip={92} w={15} base={58} fill="url(#lotus-3)" stroke="#D4B46A" />
      </g>
      <circle r="82" fill="var(--card)" stroke="var(--gold)" strokeWidth="1.6" strokeOpacity="0.55" />
    </svg>
  );
}

export default function MeditationScreen({ active }) {
  const meditation = useStore((s) => s.meditation);
  const status = session.use((s) => s.status);
  const [remaining, setRemaining] = useState(meditation.duration * 60);
  const [phase, setPhase] = useState('in');

  // Đồng hồ đếm ngược
  useEffect(() => {
    const upd = () => {
      const s = session.get();
      setRemaining(s.status === 'idle' ? meditation.duration * 60 : remainingNow());
    };
    upd();
    if (status === 'idle') return undefined;
    const t = setInterval(upd, 250);
    return () => clearInterval(t);
  }, [status, meditation.duration]);

  // Nhịp thở: hít vào 4 giây, thở ra 6 giây
  useEffect(() => {
    if (status !== 'running') return undefined;
    const t = setTimeout(() => setPhase((p) => (p === 'in' ? 'out' : 'in')), phase === 'in' ? 4000 : 6000);
    return () => clearTimeout(t);
  }, [status, phase]);

  const running = status === 'running';
  const paused = status === 'paused';
  const busy = running || paused;

  const toggle = () => {
    vibrate(15);
    if (status === 'idle') {
      playBell(0.5, 440); // mở chuông đầu phiên
      if (meditation.sounds.includes('bell')) setTimeout(() => playBell(0.35, 523.25), 1800);
      setPhase('in');
      startSession(meditation.duration);
    } else if (running) pauseSession();
    else if (paused) resumeSession();
  };

  const scale = running ? (phase === 'in' ? 1.07 : 0.94) : 1;
  const ms = running ? (phase === 'in' ? 4000 : 6000) : 1500;
  const breathText = running ? (phase === 'in' ? 'Hít vào' : 'Thở ra') : paused ? 'Tạm dừng' : 'Hít vào • Thở ra';

  return (
    <div className="relative h-full overflow-y-auto no-scrollbar overscroll-contain px-4 pb-4">
      <p className="pt-3 text-center text-[10.5px] font-semibold tracking-[0.28em] text-gold-text">THIỀN ĐỊNH</p>
      <h1 className="serif mt-1 text-center text-[20px] font-bold leading-tight text-wood">Thiền Định Tĩnh Tâm</h1>
      <p className="mt-0.5 text-center text-[13px] text-ink">Nuôi dưỡng chính niệm</p>

      {/* Đài sen + đồng hồ */}
      <div className={`relative mx-auto mt-4 w-full max-w-[296px] ${!busy ? 'animate-pulse-soft' : ''}`}>
        <LotusDisc scale={scale} ms={ms} />
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center" style={{ top: '2%' }}>
          <span className="tabular text-[40px] font-semibold leading-none tracking-tight text-wood">{mmss(remaining)}</span>
          <span className="mt-2 text-[12px] tracking-wide text-muted">{breathText}</span>
        </div>
      </div>

      {/* Mốc thời gian */}
      <div className="mt-5 flex justify-center gap-2">
        {DURATIONS.map((m) => {
          const on = meditation.duration === m;
          return (
            <button
              key={m}
              type="button"
              disabled={busy}
              onClick={() => store.update('meditation', { duration: m })}
              className={`tabular flex h-[46px] w-[58px] flex-col items-center justify-center rounded-[12px] border leading-none transition active:scale-95 disabled:opacity-50 ${
                on ? 'border-gold bg-gold/18 text-gold-text shadow-[0_0_0_3px_color-mix(in_oklab,var(--gold)_14%,transparent)]' : 'card border-line text-ink hover:border-gold/50'
              }`}
            >
              <span className="text-[16px] font-semibold">{m}</span>
              <span className="mt-1 text-[10px] font-normal">phút</span>
            </button>
          );
        })}
      </div>

      {/* Âm thanh nền */}
      <div className="mt-3 flex justify-center gap-2">
        {SOUNDS.map(({ id, label, Icon }) => {
          const on = meditation.sounds.includes(id);
          return (
            <button
              key={id}
              type="button"
              disabled={busy}
              role="switch"
              aria-checked={on}
              onClick={() => store.update('meditation', { sounds: on ? meditation.sounds.filter((x) => x !== id) : [...meditation.sounds, id] })}
              className={`flex h-[32px] items-center gap-1.5 rounded-full border px-3 text-[12px] font-medium transition active:scale-95 disabled:opacity-50 ${
                on ? 'border-gold/60 bg-gold/15 text-gold-text' : 'border-line bg-card text-ink hover:border-gold/50'
              }`}
            >
              <Icon size={14} strokeWidth={1.7} />
              {label}
            </button>
          );
        })}
      </div>

      {/* Nút tròn Bắt đầu / Tạm dừng */}
      <div className="mt-5 flex flex-col items-center">
        <button
          type="button"
          onClick={toggle}
          aria-label={running ? 'Tạm dừng' : 'Bắt đầu'}
          className={`gold-btn flex h-[60px] w-[60px] items-center justify-center rounded-full ${running ? 'animate-pulse-soft' : ''}`}
        >
          {running ? <Pause size={24} fill="currentColor" strokeWidth={0} /> : <Play size={24} fill="currentColor" strokeWidth={0} className="ml-1" />}
        </button>
        <p className="mt-2 text-[12px] text-muted">{running ? 'Đang tọa thiền' : paused ? 'Đang tạm dừng' : 'Bắt đầu thiền'}</p>
        {busy && (
          <button type="button" onClick={endSessionEarly} className="mt-1 text-[12px] font-medium text-muted underline decoration-gold/60 underline-offset-4 transition hover:text-gold-text active:scale-95">
            Kết thúc sớm
          </button>
        )}
      </div>

      {/* Hoàn tất */}
      <Modal
        open={status === 'done'}
        onClose={stopSession}
        title="Hoàn thành buổi thiền"
        footer={
          <button type="button" onClick={stopSession} className="gold-btn h-[44px] w-full rounded-full text-[14px] font-semibold">
            An lạc
          </button>
        }
      >
        <p className="text-center text-[13.5px] leading-relaxed text-ink">
          Bạn đã tọa thiền trọn vẹn <span className="tabular font-semibold text-gold-text">{session.get().doneMinutes} phút</span>.
          <br />
          Hãy giữ tâm an lạc, tỉnh thức này suốt cả ngày.
        </p>
      </Modal>
    </div>
  );
}
