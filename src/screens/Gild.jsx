// Dát Vàng Tượng Phật (khu Tự Viện – Công đức)
import { useMemo, useRef, useState } from 'react';
import { Music, Pointer } from 'lucide-react';
import BuddhaScene from '../components/BuddhaScene';
import { GoldLeaf } from '../components/Icons';
import { Modal, SubHeader } from '../components/ui';
import { GILD_TOTAL, store, useStore } from '../lib/store';
import { computeSpots, inStatue } from '../lib/gildSpots';
import { HOI_HUONG_KE } from '../data/content';
import { playBell } from '../lib/audio';
import { vibrate } from '../lib/haptics';
import { go } from '../lib/router';
import { toast } from '../lib/toast';

export default function GildScreen() {
  const gild = useStore((s) => s.gild);
  const music = useStore((s) => s.sweep.music);
  const spots = useMemo(() => computeSpots(GILD_TOTAL), []);
  const [fresh, setFresh] = useState([]);
  const [sparks, setSparks] = useState([]);
  const [vowOpen, setVowOpen] = useState(false);
  const [vow, setVow] = useState('');
  const [dedicateOpen, setDedicateOpen] = useState(false);
  const [noLeafOpen, setNoLeafOpen] = useState(false);
  const [hint, setHint] = useState(true);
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
    setHint(false);
    playBell(0.22, 1318.5);
    vibrate(14);
    if (done >= GILD_TOTAL) {
      setTimeout(() => playBell(0.6, 523.25), 350);
      setTimeout(() => playBell(0.55, 659.25), 1500);
      setTimeout(() => playBell(0.5, 783.99), 2700);
      burst(180, 150, 16, 80);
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

  /** Lá kế tiếp theo thứ tự mặc định: từ bệ sen lên đến mặt. */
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
    const reach = spots[0].size * 1.3;
    spots.forEach((s, i) => {
      if (appliedRef.current.has(i)) return;
      const d = (s.x - x) ** 2 + (s.y - y) ** 2;
      if (d < bd) {
        bd = d;
        best = i;
      }
    });
    // Chạm ngoài tượng thì bỏ qua
    if (best < 0 || bd > reach * reach || !inStatue(x, y)) return;
    // Khi vuốt: mỗi đoạn dài bằng hơn một lá mới dát thêm một lá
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
    <div className="h-full overflow-y-auto no-scrollbar overscroll-contain pb-4">
      <SubHeader title="Dát Vàng Tượng Phật" subtitle="Thanh tâm dâng vàng, trang nghiêm tôn tượng" onBack={() => go('home', { replace: true })}
        right={
          <button type="button" onClick={() => store.update('sweep', { music: !music })} aria-label="Nhạc thiền" aria-pressed={music}
            className={`relative flex h-10 w-10 items-center justify-center rounded-full transition hover:bg-gold/10 active:scale-95 ${music ? 'text-gold-text' : 'text-muted'}`}>
            <Music size={19} strokeWidth={1.7} />
            {!music && <span className="absolute h-[22px] w-px rotate-45 bg-muted" />}
          </button>
        }
      />

      {/* Chánh điện */}
      <div className="relative mx-4 overflow-hidden rounded-[18px] border border-gold/35 shadow-card">
        <BuddhaScene applied={applied} fresh={fresh} sparks={sparks} complete={complete} onPoint={onPoint} interactive={!complete} />

        {/* Gợi ý */}
        {hint && !complete && gild.leaves > 0 && (
          <div className="pointer-events-none absolute right-3 top-[30%] flex animate-float items-center gap-1.5 rounded-full bg-card/95 px-3 py-1.5 text-[12px] font-semibold text-wood shadow-lift">
            <Pointer size={16} className="text-gold-text" fill="var(--gold)" />
            Lá Vàng Tâm Thành
          </div>
        )}

        {/* Kho lá vàng */}
        <div className="pointer-events-none absolute inset-x-0 bottom-3 flex justify-center">
          <span className="flex items-center gap-1.5 rounded-full bg-[rgba(30,18,12,0.62)] px-3.5 py-1.5 text-[12.5px] font-medium text-[#FFF3CF]">
            <GoldLeaf size={16} />
            <span className="tabular">{gild.leaves}</span> lá vàng tâm thành
          </span>
        </div>
      </div>

      {/* Số lá & nút dát vàng */}
      <div className="mx-4 mt-3 grid grid-cols-[1fr_156px] items-stretch gap-3">
        <div className="card p-3.5">
          <p className="text-[12px] text-ink">Số lá vàng đã dâng:</p>
          <p className="serif mt-0.5 text-[24px] font-bold leading-tight text-wood">
            <span className="tabular">{gild.gilded}</span> <span className="text-[15px] font-medium text-muted">/ {GILD_TOTAL} lá</span>
          </p>
          <p className="mt-1 text-[12px] text-ink">
            Độ trang nghiêm: <span className="tabular font-semibold text-gold-text">{pct}%</span>
          </p>
          <div className="mt-1.5 h-[7px] overflow-hidden rounded-full bg-gold/15">
            <div className="h-full rounded-full bg-gradient-to-r from-[#D9B765] to-[#B8913C] transition-[width] duration-500 ease-out" style={{ width: `${pct}%` }} />
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <button type="button" onClick={thinhLa} disabled={complete} className="gold-btn flex flex-1 items-center justify-center gap-2 rounded-[14px] px-2 text-[13px] font-bold leading-tight">
            <GoldLeaf size={18} className="shrink-0" />
            <span className="whitespace-pre-line text-[12.5px] leading-tight">{complete ? 'TÔN TƯỢNG\nTRỌN VẸN' : 'THỈNH LÁ VÀNG\n& DÁT VÀNG'}</span>
          </button>
          <button type="button" onClick={() => { setVow(gild.vow); setVowOpen(true); }} className="outline-btn flex items-center justify-center gap-1.5 rounded-[12px] px-2 py-2 text-[12px] font-semibold leading-tight">
            Phát nguyện / Khấn nguyện
          </button>
        </div>
      </div>

      {/* Công đức */}
      <section className="card mx-4 mt-3 p-4">
        <p className="text-center text-[12.5px] leading-relaxed text-ink">
          Mỗi lá vàng dâng lên giúp Phật tượng thêm trang nghiêm, gợi nhắc tâm cầu nguyện, vun bồi phước báu.
        </p>
        <button type="button" onClick={() => setDedicateOpen(true)} className="outline-btn mx-auto mt-3 h-[40px] rounded-full px-6 text-[13.5px] font-semibold">
          Hồi Hướng Công Đức
        </button>
      </section>

      {/* Chưa có lá vàng */}
      <Modal open={noLeafOpen} onClose={() => setNoLeafOpen(false)} title="Chưa có lá vàng tâm thành">
        <p className="text-center text-[13px] leading-relaxed text-ink">
          Lá vàng tâm thành nhặt được khi <span className="font-semibold text-wood">quét lá đa</span> sẽ dùng để dát vàng tôn tượng.
          <br />
          Hãy đến sân chùa quét lá đa để nhặt thêm lá vàng.
        </p>
        <div className="mt-4 flex flex-col gap-2">
          <button type="button" onClick={() => { setNoLeafOpen(false); go('sweep'); }} className="gold-btn h-[42px] w-full rounded-full text-[14px] font-semibold">
            Đi quét lá đa
          </button>
          <button type="button" onClick={() => setNoLeafOpen(false)} className="outline-btn h-[38px] w-full rounded-full text-[13px] font-semibold">
            Để sau
          </button>
        </div>
      </Modal>

      {/* Phát nguyện */}
      <Modal open={vowOpen} onClose={() => setVowOpen(false)} title="Phát nguyện / Khấn nguyện"
        footer={<button type="button" onClick={saveVow} className="gold-btn h-[42px] w-full rounded-full text-[14px] font-semibold">Ghi nhận lời nguyện</button>}>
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
      <Modal open={dedicateOpen} onClose={() => setDedicateOpen(false)} title="Hồi Hướng Công Đức"
        footer={<button type="button" onClick={dedicate} className="gold-btn h-[44px] w-full rounded-full text-[14px] font-semibold">Hồi Hướng Công Đức</button>}>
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
