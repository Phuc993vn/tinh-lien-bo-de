// Thiền Định Tĩnh Tâm – bố cục theo ảnh mẫu; nhịp thở 4–4 giây (Breath Pacer).
import { useEffect, useState } from 'react';
import { Modal, ScreenHeading, mmss } from '../components/ui';
import { store, useStore } from '../lib/store';
import { playBell } from '../lib/audio';
import { vibrate } from '../lib/haptics';
import { endSessionEarly, pauseSession, remainingNow, resumeSession, session, startSession, stopSession } from '../lib/meditationSession';

const DURATIONS = [15, 20, 30, 45, 60];
/** Thời gian hiển thị lúc chưa chọn mốc nào (đúng ảnh mẫu: 25:00). */
export const DEFAULT_MINUTES = 25;
const BREATH_MS = 4000;
const SOUNDS = [
  { id: 'bell', label: 'Tiếng Chuông' },
  { id: 'stream', label: 'Suối chảy' },
  { id: 'rain', label: 'Mưa nhẹ' },
];

function SoundIcon({ id }) {
  if (id === 'bell')
    return (
      <svg viewBox="0 0 24 24" width={16} height={16} aria-hidden="true">
        <path d="M12 3a6 6 0 0 0-6 6v3.6c0 .7-.3 1.4-.8 1.9L4 15.7c-.6.6-.2 1.6.6 1.6h14.8c.8 0 1.2-1 .6-1.6l-1.2-1.2a2.7 2.7 0 0 1-.8-1.9V9a6 6 0 0 0-6-6z" fill="#C8A252" />
        <path d="M10 19.6a2.1 2.1 0 0 0 4 0" fill="none" stroke="#C8A252" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  return (
    <svg viewBox="0 0 24 24" width={17} height={17} aria-hidden="true">
      {id === 'stream' ? (
        <g fill="none" stroke="#4FA3DC" strokeWidth="1.9" strokeLinecap="round">
          <path d="M4 8.5c2.2-2.4 4-2.4 6.2 0s4 2.4 6.2 0 2.8-2 3.6-1.2" />
          <path d="M4 14c2.2-2.4 4-2.4 6.2 0s4 2.4 6.2 0 2.8-2 3.6-1.2" />
        </g>
      ) : (
        <g>
          <path d="M7 14.5a4 4 0 0 1-.6-7.95A5.5 5.5 0 0 1 17 7.6a3.5 3.5 0 0 1 .6 6.9z" fill="#BFE0F5" stroke="#4FA3DC" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M8.5 17.2l-1.2 2.6M12.4 17.2l-1.2 2.6M16.3 17.2l-1.2 2.6" stroke="#4FA3DC" strokeWidth="1.7" strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
}

/** Đài sen nhiều lớp cánh – hình lấy từ chính ảnh mẫu (scripts/build-motifs.mjs). */
const LOTUS = `${import.meta.env.BASE_URL}scenes/dai-sen-thien.webp`;

export default function MeditationScreen() {
  const meditation = useStore((s) => s.meditation);
  const status = session.use((s) => s.status);
  const [remaining, setRemaining] = useState(DEFAULT_MINUTES * 60);
  const [phase, setPhase] = useState('in');

  // Đồng hồ đếm ngược: chưa bấm bắt đầu thì hiện đúng mốc đã chọn
  const minutes = meditation.duration ?? DEFAULT_MINUTES;
  useEffect(() => {
    const upd = () => setRemaining(session.get().status === 'idle' ? (store.get().meditation.duration ?? DEFAULT_MINUTES) * 60 : remainingNow());
    upd();
    if (status === 'idle') return undefined;
    const t = setInterval(upd, 250);
    return () => clearInterval(t);
  }, [status, meditation.duration]);

  // Breath Pacer: hít vào 4 giây – thở ra 4 giây, chạy cả khi chưa bắt đầu; tạm dừng thì đứng yên
  const running = status === 'running';
  const paused = status === 'paused';
  const busy = running || paused;
  useEffect(() => {
    if (paused) return undefined;
    const t = setTimeout(() => setPhase((p) => (p === 'in' ? 'out' : 'in')), BREATH_MS);
    return () => clearTimeout(t);
  }, [paused, phase]);

  const toggle = () => {
    vibrate(15);
    if (status === 'idle') {
      playBell(0.5, 440);
      setPhase('in');
      startSession(minutes);
    } else if (running) pauseSession();
    else if (paused) resumeSession();
  };

  const inhale = phase === 'in';
  const scale = paused ? 1 : inhale ? 1.05 : 0.955;
  const ms = paused ? 1200 : BREATH_MS;
  const fade = (active) => ({ opacity: !paused && active ? 1 : 0.45, transition: `opacity ${paused ? 600 : BREATH_MS}ms ease-in-out` });

  return (
    <div className="relative h-full overflow-y-auto no-scrollbar overscroll-contain pb-4">
      <ScreenHeading label="Thiền Định" title="Thiền Định Tĩnh Tâm" subtitle="Nuôi dưỡng chánh niệm" />

      {/* Đài sen + đồng hồ */}
      <div className="relative mx-auto mt-[34px] w-[340px] max-w-[88vw]">
        {/* đài sen phồng lên – thu vào theo nhịp thở */}
        <img
          src={LOTUS}
          alt=""
          draggable={false}
          className="pointer-events-none block w-full select-none dark:opacity-90"
          style={{ transform: `scale(${scale})`, transition: `transform ${ms}ms ease-in-out` }}
        />
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 flex h-[186px] w-[186px] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full"
          style={{ background: 'var(--card)', boxShadow: '0 2px 8px rgba(170,140,95,0.22)' }}
        >
          <span className="tabular text-[52px] font-bold leading-none tracking-[-0.01em] text-title">{mmss(remaining)}</span>
          <span
            className="mt-[10px] flex items-center gap-[7px] text-[15px] leading-none text-sub"
            style={{ transform: `scale(${paused ? 1 : inhale ? 1.06 : 0.96})`, transition: `transform ${paused ? 600 : BREATH_MS}ms ease-in-out` }}
          >
            <span style={fade(inhale)}>Hít vào</span>
            <span className="text-[11px]">•</span>
            <span style={fade(!inhale)}>Thở ra</span>
          </span>
        </div>
      </div>

      {/* Mốc thời gian */}
      <div className="mt-[30px] flex justify-between gap-[11px] px-[15px]">
        {DURATIONS.map((m) => {
          const on = meditation.duration === m;
          return (
            <button
              key={m}
              type="button"
              disabled={busy}
              onClick={() => store.update('meditation', { duration: m })}
              aria-pressed={on}
              className={`tabular flex h-[58px] flex-1 flex-col items-center justify-center rounded-[10px] border leading-none transition active:scale-95 disabled:opacity-60 ${
                on ? 'border-gold bg-[#F3E6CB] dark:bg-gold/20' : 'border-[#EDE5D8] bg-card/60 hover:border-gold/50 dark:border-line'
              }`}
            >
              <span className="text-[18px] font-bold text-title">{m}</span>
              <span className="mt-[3px] text-[13px] text-wood dark:text-ink">phút</span>
            </button>
          );
        })}
      </div>

      {/* Âm thanh nền */}
      <div className="mt-[21px] flex justify-center gap-[11px] px-[10px]">
        {SOUNDS.map(({ id, label }) => {
          const on = meditation.sounds.includes(id);
          return (
            <button
              key={id}
              type="button"
              role="switch"
              aria-checked={on}
              onClick={() => store.update('meditation', { sounds: on ? meditation.sounds.filter((x) => x !== id) : [...meditation.sounds, id] })}
              className={`flex h-[32px] items-center gap-[6px] whitespace-nowrap rounded-full border px-[11px] text-[14px] text-title transition active:scale-95 ${
                on ? 'border-gold bg-[#F6EBD4] dark:bg-gold/20' : 'border-[#EDE5D8] bg-card hover:border-gold/50 dark:border-line'
              }`}
            >
              {label}
              <SoundIcon id={id} />
            </button>
          );
        })}
      </div>

      {/* Nút tròn Tạm dừng / Bắt đầu */}
      <div className="mt-[22px] flex flex-col items-center">
        <button type="button" onClick={toggle} aria-label={running ? 'Tạm dừng' : paused ? 'Tiếp tục' : 'Bắt đầu'} className="flex h-[69px] w-[69px] items-center justify-center rounded-full bg-gold shadow-[0_4px_14px_rgba(200,162,82,0.4)] transition hover:brightness-105 active:scale-95">
          {running ? (
            <svg viewBox="0 0 24 24" width={28} height={28} aria-hidden="true">
              <rect x="6" y="4" width="4.4" height="16" rx="1.6" fill="#fff" />
              <rect x="13.6" y="4" width="4.4" height="16" rx="1.6" fill="#fff" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" width={28} height={28} aria-hidden="true">
              <path d="M8 5.2v13.6c0 .9 1 1.4 1.7.9l9.2-6.8c.6-.4.6-1.3 0-1.7L9.7 4.3C9 3.8 8 4.3 8 5.2z" fill="#fff" />
            </svg>
          )}
        </button>
        {paused && (
          <button type="button" onClick={endSessionEarly} className="mt-[12px] text-[13px] text-sub underline decoration-gold/60 underline-offset-4 transition hover:text-wood active:scale-95">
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
