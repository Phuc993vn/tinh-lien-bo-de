// Thanh công cụ đọc kinh: Bật cuộn tự động · Gõ mõ phụ trợ · Cỡ chữ Aa (đúng như ảnh mẫu).
// Dùng chung cho màn danh sách kinh và màn đọc kinh.
import { useState } from 'react';
import { MokugyoIcon } from './Icons';
import { store, useStore } from '../lib/store';
import { playMokugyo } from '../lib/audio';
import { vibrate } from '../lib/haptics';

const SIZES = [
  { scale: 0.88, label: 'Nhỏ' },
  { scale: 1, label: 'Vừa' },
  { scale: 1.15, label: 'Lớn' },
  { scale: 1.32, label: 'Rất lớn' },
];

function Pill({ on, onClick, children, active = false }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-expanded={undefined}
      onClick={onClick}
      className={`flex h-[31px] items-center justify-center whitespace-nowrap rounded-full border px-[12px] text-[14px] leading-none transition active:scale-95 ${
        on || active ? 'border-gold bg-[#F6EBD4] text-title dark:bg-gold/20' : 'border-[#EDE5D8] bg-card text-title hover:border-gold/50 dark:border-line'
      }`}
    >
      {children}
    </button>
  );
}

export default function ReaderToolbar() {
  const reader = useStore((s) => s.reader);
  const [fontOpen, setFontOpen] = useState(false);
  const [bump, setBump] = useState(0);

  const hitMokugyo = () => {
    playMokugyo();
    vibrate(10);
    setBump((v) => v + 1);
  };

  return (
    <div className="relative z-10 shrink-0 px-[17px] pb-[10px] pt-[9px]">
      <div className="flex items-center justify-center gap-[8px]">
        <Pill on={reader.autoScroll} onClick={() => store.update('reader', { autoScroll: !reader.autoScroll })}>
          Bật cuộn tự động
        </Pill>
        <Pill on={reader.mokugyo} onClick={() => store.update('reader', { mokugyo: !reader.mokugyo })}>
          Gõ mõ phụ trợ
        </Pill>
        <Pill active={fontOpen} onClick={() => setFontOpen((v) => !v)}>
          Cỡ chữ <span className="serif ml-[3px] text-[15px] font-bold leading-none">Aa</span>
        </Pill>
      </div>

      {/* Nút mõ chạm nổi */}
      {reader.mokugyo && (
        <button
          type="button"
          onClick={hitMokugyo}
          aria-label="Gõ mõ"
          className="absolute bottom-[52px] right-[22px] z-20 flex h-[60px] w-[60px] items-center justify-center rounded-full text-[#FBEBC8] shadow-lift transition active:scale-90"
          style={{ background: 'radial-gradient(circle at 35% 30%, #B9855C, #6F4223 72%)', border: '2px solid #E2C28E' }}
        >
          <span key={bump} className="anim-ring-out absolute inset-0 rounded-full border-2 border-[#F4D77E]" />
          <MokugyoIcon size={30} strokeWidth={1.6} />
        </button>
      )}

      {/* Chọn cỡ chữ */}
      {fontOpen && (
        <>
          <div className="fixed inset-0 z-20" onClick={() => setFontOpen(false)} />
          <div className="card absolute bottom-[50px] left-1/2 z-30 flex -translate-x-1/2 items-center gap-1 p-1.5 animate-pop-in">
            {SIZES.map((s) => (
              <button
                key={s.scale}
                type="button"
                onClick={() => {
                  store.update('reader', { fontScale: s.scale });
                  setFontOpen(false);
                }}
                aria-label={`Cỡ chữ ${s.label}`}
                className={`serif flex h-[44px] min-w-[58px] items-center justify-center rounded-full px-3 transition active:scale-95 ${
                  Math.abs(reader.fontScale - s.scale) < 0.01 ? 'bg-gold/20 text-gold-text' : 'text-ink hover:bg-gold/8'
                }`}
              >
                <span style={{ fontSize: 15 * s.scale }}>Aa</span>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
