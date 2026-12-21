// Màn hình đọc kinh
import { useEffect, useMemo, useRef, useState } from 'react';
import { MoveVertical } from 'lucide-react';
import { MokugyoIcon } from '../components/Icons';
import { SubHeader } from '../components/ui';
import { store, useStore } from '../lib/store';
import { back } from '../lib/router';
import { playBell, playMokugyo } from '../lib/audio';
import { vibrate } from '../lib/haptics';
import { toast } from '../lib/toast';
import SUTRAS from '../data/sutras';

const SIZES = [
  { scale: 0.88, label: 'Nhỏ', mark: 'A' },
  { scale: 1, label: 'Vừa', mark: 'A' },
  { scale: 1.15, label: 'Lớn', mark: 'A' },
  { scale: 1.32, label: 'Rất lớn', mark: 'A' },
];

export default function ReaderScreen({ id }) {
  const sutra = useMemo(() => SUTRAS.find((s) => s.id === id) || SUTRAS[0], [id]);
  const reader = useStore((s) => s.reader);
  const scrollRef = useRef(null);
  const autoRef = useRef(false);
  const rafRef = useRef(0);
  const [fontOpen, setFontOpen] = useState(false);
  const [mokBump, setMokBump] = useState(0);

  const base = 17 * reader.fontScale;

  // Cuộn tự động
  useEffect(() => {
    autoRef.current = reader.autoScroll;
    if (!reader.autoScroll) return undefined;
    let last = performance.now();
    const step = (now) => {
      const el = scrollRef.current;
      if (!el || !autoRef.current) return;
      const dt = Math.min(now - last, 100);
      last = now;
      const speed = 22 * reader.fontScale; // px/giây
      const max = el.scrollHeight - el.clientHeight;
      const top = Math.min(el.scrollTop + (speed * dt) / 1000, max);
      el.scrollTop = top;
      if (top >= max - 1) {
        store.update('reader', { autoScroll: false });
        return;
      }
      rafRef.current = requestAnimationFrame(step);
    };
    rafRef.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafRef.current);
  }, [reader.autoScroll, reader.fontScale]);

  // Người dùng chạm vào bài => tự cuộn ngừng lại
  const takeOver = () => {
    if (reader.autoScroll) store.update('reader', { autoScroll: false });
  };

  const hitMokugyo = () => {
    playMokugyo();
    vibrate(10);
    setMokBump((v) => v + 1);
  };

  const complete = () => {
    playBell(0.5, 523.25);
    vibrate([15, 60, 15]);
    store.set((s) => ({
      ...s,
      sutra: { reads: { ...s.sutra.reads, [sutra.id]: (s.sutra.reads[sutra.id] || 0) + 1 } },
      today: { ...s.today, sutras: s.today.sutras + 1 },
      reader: { ...s.reader, autoScroll: false },
    }));
    toast(`Đã ghi nhận 1 biến tụng: ${sutra.title}`);
    back('sutra');
  };

  return (
    <div className="relative flex h-full flex-col">
      <SubHeader title={sutra.title} subtitle={sutra.subtitle} onBack={() => back('sutra')} />

      {/* Bài kinh */}
      <div
        ref={scrollRef}
        onWheel={takeOver}
        onPointerDown={takeOver}
        className="no-scrollbar min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pb-6"
      >
        <article>
          {sutra.blocks.map((b, i) => {
            if (b.type === 'heading') {
              return (
                <h2 key={i} className="serif mt-5 flex items-center justify-center gap-3 text-center text-[15px] font-semibold tracking-wide text-gold-text first:mt-1">
                  <span className="h-px w-8 bg-gold/60" />
                  {b.text}
                  <span className="h-px w-8 bg-gold/60" />
                </h2>
              );
            }
            if (b.type === 'verse') {
              return (
                <p key={i} className="mt-3">
                  <span className="serif block text-wood" style={{ fontSize: base, lineHeight: 1.95 }}>
                    {b.han}
                  </span>
                  <span className="block italic leading-relaxed text-muted" style={{ fontSize: base * 0.74 }}>
                    {b.vi}
                  </span>
                </p>
              );
            }
            if (b.type === 'mantra') {
              return (
                <p key={i} className="serif mt-1.5 text-center text-wood" style={{ fontSize: base, lineHeight: 1.85 }}>
                  <span className="tabular mr-2 text-[0.65em] text-gold-text">{b.no}.</span>
                  {b.text}
                </p>
              );
            }
            return (
              <p key={i} className="mt-3 text-ink" style={{ fontSize: base, lineHeight: 1.9 }}>
                {b.text}
              </p>
            );
          })}
        </article>

        <div className="mt-7 flex justify-center">
          <button type="button" onClick={complete} className="gold-btn h-[42px] rounded-full px-6 text-[13.5px] font-semibold tracking-wide">
            Hoàn thành bài tụng
          </button>
        </div>
      </div>

      {/* Nút mõ nổi */}
      {reader.mokugyo && (
        <button
          type="button"
          onClick={hitMokugyo}
          aria-label="Gõ mõ"
          className="absolute bottom-[84px] right-5 z-20 flex h-[62px] w-[62px] items-center justify-center rounded-full text-[#FBEBC8] shadow-lift transition active:scale-90"
          style={{ background: 'radial-gradient(circle at 35% 30%, #B9855C, #6F4223 72%)', border: '2px solid #E2C28E' }}
        >
          <span key={mokBump} className="anim-ring-out absolute inset-0 rounded-full border-2 border-[#F4D77E]" />
          <MokugyoIcon size={30} strokeWidth={1.6} />
        </button>
      )}

      {/* Thanh công cụ */}
      <div className="relative z-10 shrink-0 px-3 pb-2 pt-1">
        <div className="card flex items-stretch p-1">
          <ToolButton
            on={reader.autoScroll}
            onClick={() => store.update('reader', { autoScroll: !reader.autoScroll })}
            icon={<MoveVertical size={17} strokeWidth={1.7} />}
            label="Bật cuộn tự động"
            activeLabel="Đang cuộn tự động"
          />
          <span className="my-2 w-px bg-line" />
          <ToolButton
            on={reader.mokugyo}
            onClick={() => store.update('reader', { mokugyo: !reader.mokugyo })}
            icon={<MokugyoIcon size={17} strokeWidth={1.7} />}
            label="Gõ mõ phụ trợ"
          />
          <span className="my-2 w-px bg-line" />
          <button
            type="button"
            onClick={() => setFontOpen((v) => !v)}
            aria-label="Cỡ chữ"
            className={`flex flex-1 items-center justify-center gap-1.5 rounded-full px-1 py-2 text-[11.5px] font-medium transition active:scale-95 ${
              fontOpen ? 'bg-gold/15 text-gold-text' : 'text-ink hover:bg-gold/8'
            }`}
          >
            <span className="serif text-[15px] font-bold leading-none">
              A<span className="text-[12px]">a</span>
            </span>
            Cỡ chữ
          </button>
        </div>
      </div>

      {/* Chọn cỡ chữ */}
      {fontOpen && (
        <>
          <div className="absolute inset-0 z-20" onClick={() => setFontOpen(false)} />
          <div className="card absolute bottom-[76px] left-1/2 z-30 flex -translate-x-1/2 items-center gap-1 p-1.5 animate-pop-in">
            {SIZES.map((s) => (
              <button
                key={s.scale}
                type="button"
                onClick={() => {
                  store.update('reader', { fontScale: s.scale });
                  setFontOpen(false);
                }}
                aria-label={`Cỡ chữ ${s.label}`}
                className={`serif flex h-[44px] min-w-[56px] items-center justify-center rounded-full px-3 transition active:scale-95 ${
                  Math.abs(reader.fontScale - s.scale) < 0.01 ? 'bg-gold/20 text-gold-text' : 'text-ink hover:bg-gold/8'
                }`}
              >
                <span style={{ fontSize: 14 * s.scale + 4 }}>Aa</span>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function ToolButton({ on, onClick, icon, label, activeLabel }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      onClick={onClick}
      className={`flex flex-1 items-center justify-center gap-1.5 rounded-full px-1 py-2 text-[11.5px] font-medium transition active:scale-95 ${
        on ? 'bg-gold/15 text-gold-text' : 'text-ink hover:bg-gold/8'
      }`}
    >
      {icon}
      <span className="truncate">{on && activeLabel ? activeLabel : label}</span>
    </button>
  );
}
