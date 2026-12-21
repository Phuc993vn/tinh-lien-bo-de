// Tụng Kinh & Trì Chú – danh sách kinh văn
import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { Lotus } from '../components/Logo';
import { go } from '../lib/router';
import { useStore } from '../lib/store';
import SUTRAS from '../data/sutras';

const TABS = [
  { id: 'phothong', label: 'Phổ thông', title: 'Kinh phổ thông' },
  { id: 'kinhdien', label: 'Kinh điển', title: 'Kinh điển' },
  { id: 'thanchu', label: 'Thần chú', title: 'Thần chú' },
];

const TONES = [
  'bg-[#FBE9EC] dark:bg-[#3A262B]',
  'bg-[#FBF2DA] dark:bg-[#38301D]',
  'bg-[#EEF3E4] dark:bg-[#27301F]',
  'bg-[#FBF2DA] dark:bg-[#38301D]',
];

const norm = (s) =>
  String(s || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/đ/g, 'd');

export default function SutraScreen() {
  const reads = useStore((s) => s.sutra.reads);
  const [tab, setTab] = useState('phothong');
  const [query, setQuery] = useState('');

  const list = useMemo(() => {
    const q = norm(query.trim());
    return SUTRAS.filter((s) => s.categories.includes(tab) && (!q || norm(s.title).includes(q) || norm(s.description).includes(q)));
  }, [tab, query]);

  return (
    <div className="h-full overflow-y-auto no-scrollbar overscroll-contain px-4 pb-4">
      <p className="pt-3 text-center text-[10.5px] font-semibold tracking-[0.28em] text-gold-text">TỤNG KINH</p>
      <h1 className="serif mt-1 text-center text-[20px] font-bold leading-tight text-wood">Tụng Kinh &amp; Trì Chú</h1>

      {/* Tìm kiếm */}
      <label className="mt-3 flex h-[42px] items-center gap-2 rounded-full border border-line bg-card px-4 shadow-card transition focus-within:border-gold">
        <Search size={17} className="shrink-0 text-muted" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Tìm kiếm kinh văn…"
          className="min-w-0 flex-1 bg-transparent text-[14px] text-wood outline-none placeholder:text-muted [&::-webkit-search-cancel-button]:hidden"
        />
      </label>

      {/* Tab phân loại */}
      <div className="mt-3 flex gap-2" role="tablist">
        {TABS.map((t) => {
          const on = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => setTab(t.id)}
              className={`h-[32px] rounded-full border px-4 text-[12.5px] font-medium transition active:scale-95 ${
                on ? 'border-gold bg-gold/15 text-gold-text' : 'border-line bg-card text-ink hover:border-gold/50'
              }`}
            >
              {t.label}
            </button>
          );
        })}
      </div>

      <h2 className="mb-2.5 mt-4 text-[14px] font-semibold text-wood">{TABS.find((t) => t.id === tab).title}</h2>

      {list.length === 0 && <p className="py-10 text-center text-[13px] text-muted">Không tìm thấy kinh văn phù hợp.</p>}

      <ul className="space-y-3">
        {list.map((s) => {
          const idx = SUTRAS.findIndex((x) => x.id === s.id);
          const n = reads[s.id] || 0;
          return (
            <li key={s.id}>
              <button
                type="button"
                onClick={() => go(`sutra/read/${s.id}`)}
                className="card group flex w-full items-center gap-3 p-3 text-left transition-all hover:border-gold/50 active:scale-[0.985]"
              >
                <span className={`flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-[14px] ${TONES[idx % TONES.length]}`}>
                  <Lotus id={`sl-${s.id}`} className="h-9 w-9" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="serif flex items-center gap-1.5 text-[15.5px] font-bold leading-tight text-wood">
                    {s.title}
                  </span>
                  <span className="mt-0.5 line-clamp-2 block text-[12px] leading-snug text-muted">{s.description}</span>
                  <span className="mt-1 block text-[12px] font-medium text-gold-text">Đã đọc {n} lần</span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
