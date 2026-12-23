// Thanh điều hướng.
//  - Kiểu tab (5 tab có nhãn) cho các màn chính, đúng như ảnh mẫu 1.
//  - Kiểu biểu tượng (5 icon, không nhãn) cho hai màn khu Tự Viện, đúng như ảnh mẫu 2.
import { Bell, ChevronLeft, Search } from 'lucide-react';
import { go } from '../lib/router';
import { BookFill, BookIcon, BuddhaFill, BroomFill, CalendarFill, CalendarIcon, CalendarPlainIcon, HomeFill, HomeIcon, MeditateFill, MeditateIcon, PlusCircleIcon, PrayFill, PrayIcon, UserIcon } from './Icons';

/** `size` = chiều rộng hình icon (đo theo ảnh mẫu, mỗi icon có tỉ lệ riêng). */
const TABS = [
  { id: 'home', label: 'Trang Chủ', Line: HomeIcon, Fill: HomeFill, size: 24 },
  { id: 'nianfo', label: 'Niệm Phật', Line: PrayIcon, Fill: PrayFill, size: 25 },
  { id: 'meditation', label: 'Thiền Định', Line: MeditateIcon, Fill: MeditateFill, size: 23.5 },
  { id: 'sutra', label: 'Tụng Kinh', Line: BookIcon, Fill: BookFill, size: 27 },
  { id: 'calendar', label: 'Lịch Trai', Line: CalendarIcon, Fill: CalendarFill, size: 24 },
];

const shell = 'relative z-20 shrink-0 border-t border-line bg-card';

export default function BottomNav({ active, replace = false }) {
  return (
    <nav className={shell} style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }} aria-label="Điều hướng chính">
      <ul className="flex items-stretch">
        {TABS.map(({ id, label, Line, Fill, size }) => {
          const on = active === id;
          return (
            <li key={id} className="flex-1">
              <button
                type="button"
                onClick={() => go(id, { replace })}
                aria-label={label}
                aria-current={on ? 'page' : undefined}
                className={`relative flex h-[64px] w-full flex-col items-center gap-[1px] pt-[10px] text-[12px] font-medium transition-colors ${
                  on ? 'text-gold-text' : 'text-[#3f362e] hover:text-wood'
                }`}
              >
                <span className={`absolute left-1/2 top-0 h-[3px] w-[68px] -translate-x-1/2 rounded-b-[3px] bg-gold transition-opacity ${on ? 'opacity-100' : 'opacity-0'}`} />
                <span className="flex h-[26px] items-center">{on ? <Fill size={size} className="text-gold" /> : <Line size={size} />}</span>
                <span className="leading-none">{label}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/** Thanh 5 biểu tượng của khu Tự Viện: Trang chủ · Lịch · Thêm · Thông báo · Cá nhân. */
export function TuVienNav({ onPlus, onBell, onUser }) {
  const items = [
    { key: 'home', label: 'Trang Chủ', run: () => go('home', { replace: true }), node: <HomeFill size={24} className="text-gold" />, active: true },
    { key: 'calendar', label: 'Lịch', run: () => go('calendar', { replace: true }), node: <CalendarPlainIcon size={25} strokeWidth={1.4} /> },
    { key: 'plus', label: 'Tự Viện', run: onPlus, node: <PlusCircleIcon size={25} strokeWidth={1.4} /> },
    { key: 'bell', label: 'Thông báo', run: onBell, node: <Bell size={24} strokeWidth={1.4} /> },
    { key: 'user', label: 'Cá nhân', run: onUser, node: <UserIcon size={25} strokeWidth={1.4} /> },
  ];
  return (
    <nav className={shell} style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }} aria-label="Điều hướng khu Tự Viện">
      <ul className="flex items-stretch">
        {items.map(({ key, label, run, node, active }) => (
          <li key={key} className="flex-1">
            <button
              type="button"
              onClick={run}
              aria-label={label}
              aria-current={active ? 'page' : undefined}
              className="relative flex h-[64px] w-full items-center justify-center text-[#3f362e] transition-colors hover:text-wood active:scale-95"
            >
              <span className={`absolute left-1/2 top-0 h-[3px] w-[72px] -translate-x-1/2 rounded-b-[3px] bg-gold transition-opacity ${active ? 'opacity-100' : 'opacity-0'}`} />
              {node}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export { ChevronLeft, Search, CalendarIcon, CalendarFill, PrayFill, MeditateFill, BookFill, BuddhaFill, BroomFill };
