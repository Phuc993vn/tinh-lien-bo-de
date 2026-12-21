// Màn hình đọc kinh.
import { useEffect, useMemo, useRef, useState } from 'react';
import ReaderToolbar from '../components/ReaderToolbar';
import { SubHeader } from '../components/ui';
import { back } from '../lib/router';
import { store, useStore } from '../lib/store';
import { playBell } from '../lib/audio';
import { vibrate } from '../lib/haptics';
import { toast } from '../lib/toast';
import SUTRAS from '../data/sutras';

export default function ReaderScreen({ id }) {
  const sutra = useMemo(() => SUTRAS.find((s) => s.id === id) || SUTRAS[0], [id]);
  const reader = useStore((s) => s.reader);
  const scrollRef = useRef(null);
  const autoRef = useRef(false);
  const [showDone, setShowDone] = useState(false);

  const base = 20 * reader.fontScale;

  // Cuộn tự động
  useEffect(() => {
    autoRef.current = reader.autoScroll;
    if (!reader.autoScroll) return undefined;
    let raf = 0;
    let last = performance.now();
    const step = (now) => {
      const el = scrollRef.current;
      if (!el || !autoRef.current) return;
      const dt = Math.min(now - last, 100);
      last = now;
      const max = el.scrollHeight - el.clientHeight;
      el.scrollTop = Math.min(el.scrollTop + (24 * reader.fontScale * dt) / 1000, max);
      if (el.scrollTop >= max - 1) {
        store.update('reader', { autoScroll: false });
        return;
      }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [reader.autoScroll, reader.fontScale]);

  // Người dùng chạm/cuộn vào bài thì ngừng tự cuộn
  const takeOver = () => {
    if (reader.autoScroll) store.update('reader', { autoScroll: false });
  };

  const complete = () => {
    playBell(0.5, 523.25);
    vibrate([15, 60, 15]);
    store.set((s) => ({
      ...s,
      sutra: { reads: { ...s.sutra.reads, [sutra.id]: (s.sutra.reads[sutra.id] || 0) + 1 } },
      today: { ...s.today, sutras: s.today.sutras + 1 },
    }));
    toast(`Đã ghi nhận 1 biến tụng: ${sutra.title}`);
    back('sutra');
  };

  return (
    <div className="flex h-full flex-col">
      <SubHeader title={sutra.title} subtitle={sutra.subtitle} onBack={() => back('sutra')} />

      {/* Bài kinh */}
      <div ref={scrollRef} onWheel={takeOver} onPointerDown={takeOver} onScroll={() => setShowDone(true)} className="no-scrollbar min-h-0 flex-1 overflow-y-auto overscroll-contain px-[22px] pb-8 pt-1">
        <article>
          {sutra.blocks.map((b, i) => {
            if (b.type === 'heading') {
              return (
                <h2 key={i} className="serif mt-6 flex items-center justify-center gap-3 text-center text-[16px] font-semibold tracking-wide text-gold-text first:mt-2">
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
          <button type="button" onClick={complete} className="flex h-[36px] items-center rounded-[8px] border border-gold bg-card px-6 text-[15px] font-bold text-title transition active:scale-[0.98]">
            Hoàn thành bài tụng
          </button>
        </div>
      </div>

      <ReaderToolbar />
    </div>
  );
}
