// Tụng Kinh & Trì Chú – bố cục, cỡ chữ, khoảng cách theo đúng ảnh mẫu 1.
import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import ReaderToolbar from '../components/ReaderToolbar';
import { BookFill, LotusFill, PrayFill } from '../components/Icons';
import { ScreenHeading } from '../components/ui';
import { go } from '../lib/router';
import { useStore } from '../lib/store';
import SUTRAS from '../data/sutras';

const TABS = [
  { id: 'phothong', label: 'Phổ thông', title: 'Kinh phổ thông' },
  { id: 'kinhdien', label: 'Kinh điển', title: 'Kinh điển' },
  { id: 'thanchu', label: 'Thần chú', title: 'Thần chú' },
];

/** Nhãn & màu ô icon: xen kẽ hồng / vàng như ảnh mẫu; size = chiều rộng hình icon. */
const TILES = [
  { bg: '#F9E3E6', fg: '#E8A9B4', Icon: LotusFill, size: 45 },
  { bg: '#F6ECD6', fg: '#C8A252', Icon: LotusFill, size: 45 },
  { bg: '#F6ECD6', fg: '#C8A252', Icon: BookFill, size: 39 },
  { bg: '#F6ECD6', fg: '#C8A252', Icon: PrayFill, size: 38 },
];
/** Câu trích dẫn hiển thị thay cho số lần đã đọc (theo đặc tả). */
const EXCERPT = { 'chu-dai-bi': 'Thiên thủ thiên nhãn vô ngại đại bi tâm đà la ni...' };

const dark = { '#F9E3E6': '#3F272C', '#F6ECD6': '#362E1C' };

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
    <div className="flex h-full flex-col">
      <div className="no-scrollbar min-h-0 flex-1 overflow-y-auto overscroll-contain">
        <ScreenHeading label="Tụng Kinh" title="Tụng Kinh & Trì Chú" />

        {/* Tìm kiếm */}
        <label className="mx-[19px] mt-[21px] flex h-[43px] items-center gap-[9px] rounded-full border border-[#EDE5D8] bg-card px-[16px] transition focus-within:border-gold dark:border-line">
          <Search size={17} strokeWidth={1.8} className="shrink-0 text-sub" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm kiếm kinh văn..."
            className="min-w-0 flex-1 bg-transparent text-[16.5px] text-wood outline-none placeholder:text-[#8d857c] [&::-webkit-search-cancel-button]:hidden"
          />
        </label>

        {/* Tab phân loại */}
        <div className="mx-[19px] mt-[24px] flex gap-[5px]" role="tablist">
          {TABS.map((t) => {
            const on = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => setTab(t.id)}
                className={`h-[36px] flex-1 rounded-full text-[15.5px] font-medium leading-none transition active:scale-[0.97] ${
                  on ? 'bg-card text-title shadow-[0_2px_6px_rgba(74,59,50,0.14)]' : 'bg-[#EEE9E3] text-title hover:bg-[#E9E3DB] dark:bg-paper-2 dark:hover:bg-line'
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>

        <h2 className="mt-[22px] px-[19px] text-[16px] font-bold text-title">{TABS.find((t) => t.id === tab).title}</h2>

        {list.length === 0 && <p className="py-10 text-center text-[13px] text-muted">Không tìm thấy kinh văn phù hợp.</p>}

        <ul className="mt-[12px] space-y-[13px] px-[19px] pb-4">
          {list.map((s) => {
            const idx = SUTRAS.findIndex((x) => x.id === s.id);
            const { bg, fg, Icon, size } = TILES[idx % TILES.length];
            const n = reads[s.id] || 0;
            return (
              <li key={s.id}>
                <button
                  type="button"
                  onClick={() => go(`sutra/read/${s.id}`)}
                  className="flex w-full items-center gap-[14px] rounded-[16px] bg-card py-[15px] pl-[16px] pr-[12px] text-left shadow-[0_4px_12px_rgba(74,59,50,0.04)] transition-all active:scale-[0.985] dark:border dark:border-line"
                >
                  <span className="tile flex h-[54px] w-[54px] shrink-0 items-center justify-center rounded-[13px]" style={{ '--tile': bg, '--tile-dark': dark[bg] }}>
                    <span className="flex" style={{ color: fg }}>
                      <Icon size={size} />
                    </span>
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-[18px] font-bold leading-[1.25] text-title">{s.title}</span>
                    <span className="mt-[3px] line-clamp-2 block text-[14px] leading-[1.45] text-sub">{EXCERPT[s.id] || `Đã đọc ${n} lần`}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Thanh công cụ */}
      <ReaderToolbar />
    </div>
  );
}
