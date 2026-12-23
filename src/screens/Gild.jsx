// Dát Vàng Tượng Phật (khu Tự Viện – Công đức) – bố cục, cỡ chữ, khoảng cách theo đúng ảnh mẫu 2.
// Lá vàng tâm thành nhặt được khi quét lá đa mới dùng để dát vàng.
import { useRef, useState } from 'react';
import StatueScene from '../components/StatueScene';
import { HandPointerIcon, LeafLight, LotusFill, MusicNoteIcon } from '../components/Icons';
import { Modal, SubHeader } from '../components/ui';
import { GILD_TOTAL, store, useStore } from '../lib/store';
import { SPOTS, inStatue } from '../lib/gildSpots';
import { HOI_HUONG_KE } from '../data/content';
import { playBell } from '../lib/audio';
import { vibrate } from '../lib/haptics';
import { go } from '../lib/router';
import { toast } from '../lib/toast';

/** Lá vàng bồ đề lớn (họa tiết trên cảnh). */
function GoldLeafBig({ w = 54, h = 71 }) {
  return (
    <svg viewBox="7 1 50 79" width={w} height={h} preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="glb" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFE9A0" />
          <stop offset="0.5" stopColor="#E9BE55" />
          <stop offset="1" stopColor="#B88A2A" />
        </linearGradient>
      </defs>
      <path d="M32 3C17 14 8 29 8 44c0 16 11 32 24 32s24-16 24-32C56 29 47 14 32 3z" fill="url(#glb)" stroke="#8A6418" strokeWidth="1.4" strokeLinejoin="round" />
      <g fill="none" stroke="#9A7420" strokeWidth="0.9" strokeLinecap="round" opacity="0.75">
        <path d="M32 8v64M32 22l-11-8M32 22l11-8M32 36l-15-11M32 36l15-11M32 51l-16-12M32 51l16-12M32 64l-12-9M32 64l12-9" />
      </g>
      <path d="M32 70v8" stroke="#8A6418" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

const CARD = 'border border-[#F0E7DD] bg-card shadow-[0_4px_12px_rgba(74,59,50,0.04)] dark:border-line';

export default function GildScreen() {
  const gild = useStore((s) => s.gild);
  const music = useStore((s) => s.sweep.music);
  const spots = SPOTS;
  const [fresh, setFresh] = useState([]);
  const [sparks, setSparks] = useState([]);
  const [glow, setGlow] = useState(0);
  const [vowOpen, setVowOpen] = useState(false);
  const [vow, setVow] = useState('');
  const [dedicateOpen, setDedicateOpen] = useState(false);
  const [noLeafOpen, setNoLeafOpen] = useState(false);
  const seq = useRef(0);
  const appliedRef = useRef(new Set(gild.spots));
  const lastRef = useRef(null);
  const lastAsk = useRef(0);

  const complete = gild.gilded >= GILD_TOTAL;
  const pct = Math.round((gild.gilded / GILD_TOTAL) * 100);
  const applied = gild.spots.map((id) => spots[id]).filter(Boolean);

  const burst = (x, y, n = 3, r = 7) => {
    const add = [];
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      const d = 5 + Math.random() * r;
      add.push({ id: ++seq.current, x: x + Math.cos(a) * d, y: y + Math.sin(a) * d, r: 4 + Math.random() * 6 });
    }
    setSparks((s) => [...s, ...add]);
    setTimeout(() => setSparks((s) => s.filter((x) => !add.includes(x))), 950);
  };

  /** Dát một lá vàng vào vị trí `id`. */
  const applyLeaf = (id) => {
    if (gild.leaves <= 0 || complete || appliedRef.current.has(id)) return;
    appliedRef.current.add(id);
    const done = gild.gilded + 1;
    store.update('gild', (g) => ({ leaves: Math.max(0, g.leaves - 1), gilded: g.gilded + 1, donated: g.donated + 1, spots: [...g.spots, id] }));
    store.set((s) => ({ ...s, today: { ...s.today, gilded: s.today.gilded + 1 } }));
    const spot = spots[id];
    const fid = ++seq.current;
    setFresh((f) => [...f, { id: fid, ...spot }]);
    setTimeout(() => setFresh((f) => f.filter((x) => x.id !== fid)), 620);
    burst(spot.x, spot.y);
    setGlow((g) => g + 1);
    playBell(0.22, 1318.5);
    vibrate(14);
    if (done >= GILD_TOTAL) {
      setTimeout(() => playBell(0.6, 523.25), 350);
      setTimeout(() => playBell(0.55, 659.25), 1500);
      setTimeout(() => playBell(0.5, 783.99), 2700);
      burst(196, 150, 16, 80);
      vibrate([30, 90, 30, 90, 60]);
      toast('Tôn tượng đã được dát vàng trọn vẹn.\nĐộ trang nghiêm 100%.', { duration: 3600 });
    }
  };

  const askForLeaves = () => {
    const now = Date.now();
    if (now - lastAsk.current < 1500) return;
    lastAsk.current = now;
    setNoLeafOpen(true);
  };

  /** Lá kế tiếp theo thứ tự mặc định: từ chân, tay lên đến mặt. */
  const nextInOrder = () => spots.findIndex((_, i) => !appliedRef.current.has(i));

  const thinhLa = () => {
    if (complete) return;
    if (gild.leaves <= 0) {
      askForLeaves();
      return;
    }
    applyLeaf(nextInOrder());
  };

  const onPoint = (x, y, phase) => {
    if (complete) return;
    if (gild.leaves <= 0) {
      if (phase === 'down') askForLeaves();
      return;
    }
    let best = -1;
    let bd = Infinity;
    // chạm bất cứ đâu trên thân tượng đều dát vào vị trí lá còn trống gần nhất
    spots.forEach((s, i) => {
      if (appliedRef.current.has(i)) return;
      const d = (s.x - x) ** 2 + (s.y - y) ** 2;
      if (d < bd) {
        bd = d;
        best = i;
      }
    });
    if (best < 0 || !inStatue(x, y)) return;
    if (phase === 'move' && lastRef.current && Math.hypot(x - lastRef.current.x, y - lastRef.current.y) < spots[0].size * 1.7) return;
    lastRef.current = { x, y };
    applyLeaf(best);
  };

  const saveVow = () => {
    store.update('gild', { vow: vow.trim() });
    setVowOpen(false);
    playBell(0.35, 659.25);
    toast('Lời nguyện đã được ghi nhận');
  };

  const dedicate = () => {
    playBell(0.55, 440);
    setTimeout(() => playBell(0.5, 523.25), 700);
    store.update('gild', { dedicated: gild.dedicated + 1 });
    setDedicateOpen(false);
    toast('Đã hồi hướng công đức dát vàng');
  };

  return (
    <div className="flex h-full flex-col">
      <SubHeader
        title="Dát Vàng Tượng Phật"
        subtitle="Thành tâm dâng vàng, trang nghiêm tôn tượng"
        onBack={() => go('home', { replace: true })}
        right={
          <button type="button" onClick={() => store.update('sweep', { music: !music })} aria-label="Nhạc thiền" aria-pressed={music} className={`relative flex h-10 w-10 items-center justify-center rounded-full transition hover:bg-gold/10 active:scale-95 ${music ? 'text-[#B8913E]' : 'text-sub'}`}>
            <MusicNoteIcon size={25} strokeWidth={1.6} />
            {!music && <span className="absolute h-[28px] w-px rotate-45 bg-current" />}
          </button>
        }
      />

      <div className="no-scrollbar min-h-0 flex-1 overflow-y-auto overscroll-contain bg-[#FBF8F4] dark:bg-paper">
        {/* Chánh điện */}
        <div className="relative h-[407px] w-full shrink-0 overflow-hidden">
          <StatueScene applied={applied} fresh={fresh} sparks={sparks} glow={glow} complete={complete} onPoint={onPoint} interactive={!complete} />
          {/* Gợi ý chạm (lá vàng tâm thành + bàn tay) – hiện tới khi dát lá đầu tiên, đúng như ảnh mẫu */}
          {!complete && gild.gilded === 0 && fresh.length === 0 && (
            <div className="pointer-events-none absolute inset-0">
              <div className="absolute flex items-start gap-[10px]" style={{ left: 227, top: 115 }}>
                <GoldLeafBig />
                <div className="mt-[6px] text-[14px] font-bold leading-[1.15] text-white" style={{ textShadow: '0 1px 4px rgba(60,40,10,0.6)' }}>
                  Lá Vàng
                  <br />
                  Tâm Thành
                </div>
              </div>
              <div className="absolute" style={{ left: 261, top: 164 }}>
                <HandPointerIcon size={62} />
              </div>
              {/* vòng chỉ chỗ chạm trên mép lá vàng */}
              <span className="absolute rounded-full border-[1.5px] border-white/95 bg-[rgba(240,222,180,0.4)]" style={{ left: 246, top: 161, width: 25, height: 25 }} />
            </div>
          )}
        </div>

        <div className="overflow-x-clip px-[18px] pb-[14px] pt-[18px]">
          {/* Số lá & các nút */}
          <div className="relative">
            <div className={`w-[215px] rounded-[16px] px-[14px] pb-[15px] pt-[9px] ${CARD}`}>
              <div className="flex items-center justify-between">
                <p className="text-[13px] leading-tight text-sub">Số lá vàng đã dâng:</p>
                {/* kho lá vàng tâm thành (nhặt được khi quét lá đa) */}
                <span className="flex h-[20px] items-center gap-[3px] rounded-full bg-gold/12 px-[7px] text-[12px] font-bold leading-none text-[#A98434] dark:bg-gold/20 dark:text-gold-text" aria-label={'Lá vàng đang có: ' + gild.leaves}>
                  <LeafLight size={13} strokeWidth={1.7} />
                  <span className="tabular">{gild.leaves}</span>
                </span>
              </div>
              <p className="mt-[3px] leading-none text-title">
                <span className="tabular text-[24px] font-bold">{gild.gilded}</span>
                <span className="tabular text-[17px] font-medium"> / {GILD_TOTAL} lá</span>
              </p>
              <p className="tabular mt-[8px] text-[13.5px] font-medium leading-tight text-title">Độ trang nghiêm: {pct}%</p>
              <div className="mt-[7px] h-[6px] overflow-hidden rounded-full bg-[#EEE8E1] dark:bg-gold/15">
                <div className="h-full rounded-full bg-[#C8A252] transition-[width] duration-500 ease-out" style={{ width: `${pct}%` }} />
              </div>
            </div>

            <button
              type="button"
              onClick={thinhLa}
              disabled={complete}
              className="absolute right-[-18px] top-[-16px] z-10 h-[63px] w-[177px] text-white transition active:scale-[0.98] disabled:brightness-90"
              style={{
                background: 'linear-gradient(180deg,#E3C27A 0%,#C8A252 55%,#B8913E 100%)',
                clipPath: 'polygon(100% 0, 100% 100%, 12px 100%, 0 calc(100% - 12px), 0 14px, 20px 0)',
              }}
            >
              <span className="flex h-full items-center gap-[7px] pl-[8px]">
                <LeafLight size={42} strokeWidth={1.3} className="shrink-0 text-[#FFF6DC]" />
                <span className="whitespace-nowrap text-[14.5px] font-bold uppercase leading-[1.25] tracking-[0.01em]" style={{ textShadow: '0 1px 1px rgba(110,82,20,0.45)' }}>
                  {complete ? (
                    <>
                      Tôn tượng
                      <br />
                      trọn vẹn
                    </>
                  ) : (
                    <>
                      Thỉnh lá vàng
                      <br />
                      &amp; dát vàng
                    </>
                  )}
                </span>
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                setVow(gild.vow);
                setVowOpen(true);
              }}
              className={`absolute right-0 top-[61px] flex h-[43px] w-[130px] items-center gap-[6px] rounded-[10px] px-[8px] transition active:scale-[0.97] hover:border-gold/50 ${CARD}`}
            >
              <LotusFill size={19} className="shrink-0 text-gold" />
              <span className="whitespace-nowrap text-left text-[13px] font-medium leading-[1.25] text-title">
                Phát nguyện
                <br />
                Khấn nguyện
              </span>
            </button>
          </div>

          {/* Công đức */}
          <section className={`mt-[15px] rounded-[16px] px-[8px] pb-[11px] pt-[9px] text-center ${CARD}`}>
            <p className="mx-auto text-[12px] font-bold leading-[17.5px] text-title dark:text-ink">Mỗi lá vàng dâng lên chư Phật tượng trưng cho tâm thành kính, gột rửa tâm cấu nhiễm, vun bồi phước báu.</p>
            <button type="button" onClick={() => setDedicateOpen(true)} className="mx-auto mt-[14px] flex h-[34px] w-[176px] items-center justify-center rounded-[10px] border border-gold bg-card text-[16px] font-bold text-title transition active:scale-[0.98]">
              Hồi Hướng Công Đức
            </button>
          </section>
        </div>
      </div>

      {/* Chưa có lá vàng */}
      <Modal open={noLeafOpen} onClose={() => setNoLeafOpen(false)} title="Chưa có lá vàng tâm thành">
        <p className="text-center text-[13px] leading-relaxed text-ink">
          Lá vàng tâm thành nhặt được khi <span className="font-semibold text-wood">quét lá đa</span> sẽ dùng để dát vàng tôn tượng.
          <br />
          Hãy đến sân chùa quét lá đa để nhặt thêm lá vàng.
        </p>
        <div className="mt-4 flex flex-col gap-2">
          <button type="button" onClick={() => { setNoLeafOpen(false); go('sweep', { replace: true }); }} className="gold-btn h-[42px] w-full rounded-full text-[14px] font-semibold">
            Đi quét lá đa
          </button>
          <button type="button" onClick={() => setNoLeafOpen(false)} className="outline-btn h-[38px] w-full rounded-full text-[13px] font-semibold">
            Để sau
          </button>
        </div>
      </Modal>

      {/* Phát nguyện */}
      <Modal open={vowOpen} onClose={() => setVowOpen(false)} title="Phát nguyện / Khấn nguyện" footer={<button type="button" onClick={saveVow} className="gold-btn h-[42px] w-full rounded-full text-[14px] font-semibold">Ghi nhận lời nguyện</button>}>
        <textarea
          value={vow}
          onChange={(e) => setVow(e.target.value.slice(0, 400))}
          rows={4}
          placeholder="Con nguyện…"
          className="w-full resize-none rounded-2xl border border-line bg-paper-2 p-3 text-[14px] leading-relaxed text-wood outline-none transition focus:border-gold placeholder:text-muted/70"
        />
        <p className="mt-1 text-right text-[11px] text-muted">{vow.length}/400</p>
      </Modal>

      {/* Hồi hướng */}
      <Modal open={dedicateOpen} onClose={() => setDedicateOpen(false)} title="Hồi Hướng Công Đức" footer={<button type="button" onClick={dedicate} className="gold-btn h-[44px] w-full rounded-full text-[14px] font-semibold">Hồi Hướng Công Đức</button>}>
        <p className="text-center text-[12.5px] text-muted">
          Công đức dát vàng <span className="tabular font-semibold text-gold-text">{gild.gilded}/{GILD_TOTAL}</span> lá trên tôn tượng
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

