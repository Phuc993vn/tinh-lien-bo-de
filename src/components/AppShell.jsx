// Khung ứng dụng: trên máy tính giả lập viền iPhone, trên điện thoại chiếm toàn màn hình.
import { useEffect, useState } from 'react';
import { BatteryFull, Signal, Wifi } from 'lucide-react';
import { Lotus, LogoMark } from './Logo';

function useFramed() {
  const [framed, setFramed] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 540px) and (min-height: 680px)');
    const upd = () => setFramed(mq.matches);
    upd();
    mq.addEventListener('change', upd);
    return () => mq.removeEventListener('change', upd);
  }, []);
  return framed;
}

function StatusBar() {
  return (
    <div className="flex h-[52px] shrink-0 items-end justify-between bg-paper px-8 pb-1.5 text-wood">
      <span className="w-[84px] text-[14px] font-semibold tabular">9:41</span>
      <div className="flex items-center gap-1.5">
        <Signal size={15} strokeWidth={2} />
        <Wifi size={15} strokeWidth={2} />
        <BatteryFull size={19} strokeWidth={1.8} />
      </div>
    </div>
  );
}

/** Màn hình chào với logo. */
export function Splash() {
  const [phase, setPhase] = useState('in'); // in → out → gone
  // Màn hình chờ gốc của Android đã hiện trong lúc tải: phần web chỉ hiện bù cho đủ ~1.9 giây
  const [hold] = useState(() => Math.min(Math.max(1900 - Math.round(performance.now()), 500), 1900));
  useEffect(() => {
    const a = setTimeout(() => setPhase('out'), hold);
    const b = setTimeout(() => setPhase('gone'), hold + 550);
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
  }, [hold]);
  if (phase === 'gone') return null;
  return (
    <div
      className="absolute inset-0 z-[90] flex flex-col items-center justify-center overflow-hidden bg-paper transition-opacity duration-500"
      style={{ opacity: phase === 'out' ? 0 : 1 }}
      aria-hidden="true"
    >
      <Lotus id="sp-bg" className="absolute -left-16 top-10 w-64 opacity-[0.07]" />
      <Lotus id="sp-bg2" className="absolute -bottom-12 -right-14 w-72 rotate-[18deg] opacity-[0.07]" />
      <div className="animate-pop-in">
        <LogoMark size={104} />
      </div>
      <h1 className="serif mt-6 animate-fade-up text-[24px] font-bold tracking-[0.2em] text-wood [text-indent:0.2em]">
        TỊNH LIÊN BỒ ĐỀ
      </h1>
      <div className="mt-3 flex animate-fade-up items-center gap-3 text-[12px] tracking-[0.16em] text-gold-text">
        <span className="h-px w-9 bg-gold/70" />
        TỊNH TÂM · AN LẠC
        <span className="h-px w-9 bg-gold/70" />
      </div>
    </div>
  );
}

export default function AppShell({ children }) {
  const framed = useFramed();
  if (!framed) {
    return (
      <div className="paper-grain relative flex h-[100dvh] w-full flex-col overflow-hidden bg-paper" style={{ paddingTop: 'env(safe-area-inset-top, 0px)' }}>
        {children}
      </div>
    );
  }
  return (
    <div className="flex h-full items-center justify-center p-4">
      <div
        className="relative flex h-[min(882px,calc(100vh-32px))] w-[406px] flex-col overflow-hidden rounded-[52px] bg-paper shadow-[0_2px_0_1px_#4a4a4a_inset,0_40px_90px_-10px_rgba(70,45,20,0.5)] ring-[11px] ring-[#17140f]"
      >
        {/* Dynamic island */}
        <div className="absolute left-1/2 top-[12px] z-[95] h-[27px] w-[104px] -translate-x-1/2 rounded-full bg-[#0b0a08]" />
        <StatusBar />
        <div className="paper-grain relative flex min-h-0 flex-1 flex-col bg-paper">{children}</div>
        <div className="flex h-[24px] shrink-0 items-center justify-center bg-card">
          <span className="h-[5px] w-[130px] rounded-full bg-wood/80" />
        </div>
      </div>
    </div>
  );
}
