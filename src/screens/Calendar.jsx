// Lịch Trai: lịch tháng song song Dương – Âm, đánh dấu Sóc, Vọng, ngày Thập trai và nhắc giờ công phu.
import { useMemo, useState } from 'react';
import { Bell, ChevronLeft, ChevronRight } from 'lucide-react';
import { ScreenHeading } from '../components/ui';
import { PRACTICE_TIMES, WEEKDAYS, canChiDay, canChiYear, lunarShort, solarLong, toLunar, traiInfo } from '../lib/lunar';

const LUNAR_MONTHS = ['Một', 'Hai', 'Ba', 'Tư', 'Năm', 'Sáu', 'Bảy', 'Tám', 'Chín', 'Mười', 'Mười Một', 'Mười Hai'];
const WEEK = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];

const minuteOfDay = (time) => {
  const [h, m] = time.split(':').map(Number);
  return h * 60 + m;
};

export default function CalendarScreen() {
  const now = new Date();
  const [ym, setYm] = useState({ y: now.getFullYear(), m: now.getMonth() + 1 });
  const [sel, setSel] = useState({ y: now.getFullYear(), m: now.getMonth() + 1, d: now.getDate() });

  const cells = useMemo(() => {
    const first = new Date(ym.y, ym.m - 1, 1);
    const lead = first.getDay();
    const days = new Date(ym.y, ym.m, 0).getDate();
    const arr = Array(lead).fill(null);
    for (let d = 1; d <= days; d++) arr.push({ d, l: toLunar(ym.y, ym.m, d) });
    while (arr.length % 7 !== 0) arr.push(null);
    return arr;
  }, [ym]);

  // Các tháng âm lịch xuất hiện trong tháng dương này
  const lunarSpan = useMemo(() => {
    const seen = new Map();
    for (const c of cells) {
      if (!c?.l) continue;
      const key = `${c.l.year}-${c.l.month}-${c.l.leap}`;
      if (!seen.has(key)) seen.set(key, c.l);
    }
    const list = [...seen.values()];
    if (!list.length) return '';
    const names = list.map((l) => `tháng ${LUNAR_MONTHS[l.month - 1]}${l.leap ? ' nhuận' : ''}`);
    const first = list[0];
    const last = list[list.length - 1];
    return first.year === last.year
      ? `tháng ${names.map((n) => n.replace('tháng ', '')).join(' – ')} năm ${canChiYear(first.year)}`
      : `${names[0]} năm ${canChiYear(first.year)} – ${names[names.length - 1]} năm ${canChiYear(last.year)}`;
  }, [cells]);

  const selLunar = toLunar(sel.y, sel.m, sel.d);
  const selInfo = traiInfo(selLunar);
  const isSelToday = sel.y === now.getFullYear() && sel.m === now.getMonth() + 1 && sel.d === now.getDate();
  const isThisMonth = ym.y === now.getFullYear() && ym.m === now.getMonth() + 1;
  const nowMin = now.getHours() * 60 + now.getMinutes();
  const nextIdx = PRACTICE_TIMES.findIndex((x) => minuteOfDay(x.time) > nowMin);

  const goToday = () => {
    setYm({ y: now.getFullYear(), m: now.getMonth() + 1 });
    setSel({ y: now.getFullYear(), m: now.getMonth() + 1, d: now.getDate() });
  };

  const shift = (delta) => {
    const d = new Date(ym.y, ym.m - 1 + delta, 1);
    setYm({ y: d.getFullYear(), m: d.getMonth() + 1 });
  };

  const tags = [
    selInfo.soc && { label: 'Sóc – Mùng 1', cls: 'bg-gold text-white' },
    selInfo.vong && { label: 'Vọng – Rằm', cls: 'border border-gold text-gold-text' },
    selInfo.trai && { label: 'Ngày Thập trai', cls: 'bg-gold/12 text-gold-text' },
  ].filter(Boolean);

  return (
    <div className="h-full overflow-y-auto no-scrollbar overscroll-contain px-4 pb-4">
      <ScreenHeading label="Lịch Trai" title="Lịch Trai" subtitle="Dương lịch – Âm lịch song song" />

      {/* Điều hướng tháng */}
      <section className="mt-[16px] rounded-[13px] border border-[#efe6d6] bg-card px-3 pb-3 pt-3 shadow-[0_2px_10px_rgba(74,59,50,0.05)] dark:border-line">
        <div className="flex items-center justify-between gap-1">
          <button type="button" onClick={() => shift(-1)} aria-label="Tháng trước" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-wood transition hover:bg-gold/10 active:scale-90">
            <ChevronLeft size={20} />
          </button>
          <div className="min-w-0 text-center">
            <h2 className="serif text-[17px] font-bold leading-tight text-wood">
              Tháng {ym.m}/{ym.y}
            </h2>
            <p className="mt-0.5 text-[10.5px] leading-snug text-muted">Âm lịch: {lunarSpan}</p>
          </div>
          <button type="button" onClick={() => shift(1)} aria-label="Tháng sau" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-wood transition hover:bg-gold/10 active:scale-90">
            <ChevronRight size={20} />
          </button>
        </div>

        <div className="mt-1 flex justify-center">
          <button
            type="button"
            onClick={goToday}
            disabled={isThisMonth}
            className={`rounded-full px-3 py-1 text-[11.5px] font-medium transition active:scale-95 disabled:opacity-50 ${isThisMonth ? 'bg-gold/12 text-gold-text' : 'border border-line text-ink hover:border-gold/50'}`}
          >
            Hôm nay
          </button>
        </div>

        {/* Ngày trong tuần */}
        <div className="mt-2 grid grid-cols-7 text-center text-[10.5px] font-medium text-muted">
          {WEEK.map((w) => (
            <span key={w} className="py-1">
              {w}
            </span>
          ))}
        </div>

        {/* Lưới ngày */}
        <div className="grid grid-cols-7 gap-[3px]">
          {cells.map((c, i) => {
            if (!c) return <span key={`e${i}`} />;
            const t = traiInfo(c.l);
            const today = isThisMonth && c.d === now.getDate();
            const selected = c.d === sel.d && ym.m === sel.m && ym.y === sel.y;
            const lunarLabel = c.l.day === 1 ? `1/${c.l.month}${c.l.leap ? 'N' : ''}` : c.l.day === 15 ? 'Rằm' : String(c.l.day);
            const markTrai = t.trai && !t.soc && !t.vong;
            return (
              <button
                key={c.d}
                type="button"
                onClick={() => setSel({ y: ym.y, m: ym.m, d: c.d })}
                aria-label={`${c.d}/${ym.m}/${ym.y}`}
                aria-pressed={selected}
                className={`relative flex h-[56px] flex-col items-center justify-center rounded-[12px] transition active:scale-95 ${
                  selected ? 'bg-gold/18 ring-1 ring-gold' : today ? 'bg-gold/8' : 'hover:bg-gold/8'
                }`}
              >
                <span
                  className={`tabular flex h-[25px] w-[25px] items-center justify-center rounded-full text-[14.5px] font-semibold leading-none ${
                    t.soc
                      ? 'bg-gold text-white shadow-[0_2px_6px_rgba(200,162,82,0.45)]'
                      : t.vong
                        ? 'border-[1.5px] border-gold text-gold-text'
                        : today
                          ? 'text-gold-text'
                          : 'text-wood'
                  }`}
                >
                  {c.d}
                </span>
                <span className={`tabular mt-0.5 text-[10px] leading-[13px] ${t.soc || t.vong ? 'font-semibold text-gold-text' : 'text-muted'}`}>{lunarLabel}</span>
                <span className={`mt-[2px] h-[5px] text-center text-[8px] font-semibold leading-[5px] tracking-wide text-gold-text ${markTrai ? '' : 'opacity-0'}`}>
                  {markTrai ? 'TRAI' : '·'}
                </span>
              </button>
            );
          })}
        </div>

        {/* Chú thích */}
        <div className="mt-2 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[10.5px] text-muted">
          <span className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-full bg-gold" /> Sóc (Mùng 1)
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-full border-[1.5px] border-gold" /> Vọng (Rằm)
          </span>
          <span className="flex items-center gap-1.5">
            <span className="text-[8px] font-semibold leading-none text-gold-text">TRAI</span> Ngày Thập trai
          </span>
        </div>
      </section>

      {/* Chi tiết ngày đang chọn */}
      <section className="mt-[16px] rounded-[13px] border border-[#efe6d6] bg-card p-3.5 shadow-[0_2px_10px_rgba(74,59,50,0.05)] dark:border-line">
        <h3 className="serif text-[16px] font-bold leading-tight text-wood">{selLunar ? solarLong({ year: sel.y, month: sel.m, day: sel.d }) : 'Ngoài phạm vi 1900–2199'}</h3>
        {selLunar && (
          <>
            <p className="mt-1 text-[12.5px] text-ink">
              Âm lịch:{' '}
              <span className="font-medium text-wood">
                {selLunar.day === 1 ? 'Mùng 1' : selLunar.day === 15 ? 'Rằm' : `Ngày ${selLunar.day}`} tháng {LUNAR_MONTHS[selLunar.month - 1]}
                {selLunar.leap ? ' nhuận' : ''}
              </span>{' '}
              – {canChiYear(selLunar.year)}
            </p>
            <p className="mt-0.5 text-[12.5px] text-ink">
              Ngày:{' '}
              <span className="tabular font-medium text-wood">
                {canChiDay(selLunar.jd)} ({lunarShort(selLunar)})
              </span>
            </p>
          </>
        )}
        <div className="mt-2 flex flex-wrap gap-1.5">
          {tags.map((t) => (
            <span key={t.label} className={`rounded-full px-2.5 py-[3px] text-[11px] font-semibold ${t.cls}`}>
              {t.label}
            </span>
          ))}
          {!tags.length && <span className="text-[11.5px] text-muted">Ngày thường – duy trì công phu đều đặn.</span>}
        </div>
      </section>

      {/* Giờ công phu */}
      <section className="mt-[16px] rounded-[13px] border border-[#efe6d6] bg-card p-3.5 shadow-[0_2px_10px_rgba(74,59,50,0.05)] dark:border-line">
        <h3 className="flex items-center gap-2 text-[14px] font-semibold text-wood">
          <Bell size={15} className="text-gold-text" strokeWidth={1.8} />
          Giờ công phu {isSelToday ? 'hôm nay' : WEEKDAYS[new Date(sel.y, sel.m - 1, sel.d).getDay()].toLowerCase()}
        </h3>
        <ol className="mt-2">
          {PRACTICE_TIMES.map((p, i) => {
            const past = isSelToday && minuteOfDay(p.time) <= nowMin;
            const isNext = isSelToday && i === nextIdx;
            return (
              <li key={p.time} className={`relative flex gap-3 py-2 pl-1 ${past ? 'opacity-50' : ''}`}>
                <div className="flex flex-col items-center">
                  <span className={`h-2.5 w-2.5 shrink-0 rounded-full border-2 border-gold ${isNext ? 'bg-gold' : 'bg-card'}`} />
                  {i < PRACTICE_TIMES.length - 1 && <span className="mt-1 w-px flex-1 bg-line" />}
                </div>
                <div className="min-w-0 pb-1">
                  <p className={`tabular text-[13px] font-semibold ${isNext ? 'text-gold-text' : 'text-wood'}`}>
                    {p.time}
                    {isNext && <span className="ml-2 rounded-full bg-gold/15 px-2 py-[1px] text-[10.5px] font-semibold text-gold-text">Sắp tới</span>}
                  </p>
                  <p className="text-[12.5px] text-ink">{p.title}</p>
                  {p.note && <p className="text-[11px] text-muted">{p.note}</p>}
                </div>
              </li>
            );
          })}
        </ol>
      </section>
    </div>
  );
}
