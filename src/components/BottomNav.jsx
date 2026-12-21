// Thanh điều hướng cố định 5 tab ở đáy màn hình.
import { BookOpen, CalendarDays, Home } from 'lucide-react';
import { go } from '../lib/router';
import { MeditateIcon, PrayIcon } from './Icons';

const TABS = [
  { id: 'home', label: 'Trang Chủ', Icon: Home },
  { id: 'nianfo', label: 'Niệm Phật', Icon: PrayIcon },
  { id: 'meditation', label: 'Thiền Định', Icon: MeditateIcon },
  { id: 'sutra', label: 'Tụng Kinh', Icon: BookOpen },
  { id: 'calendar', label: 'Lịch Trai', Icon: CalendarDays },
];

/** `replace`: đang ở màn hình con thì thay mục lịch sử để nút Back về thẳng Trang Chủ. */
export default function BottomNav({ active, replace = false }) {
  return (
    <nav
      className="relative z-20 shrink-0 border-t border-line bg-card"
      style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
      aria-label="Điều hướng chính"
    >
      <ul className="flex items-stretch justify-around">
        {TABS.map(({ id, label, Icon }) => {
          const on = active === id;
          return (
            <li key={id} className="flex-1">
              <button
                type="button"
                onClick={() => go(id, { replace })}
                aria-label={label}
                aria-current={on ? 'page' : undefined}
                className={`relative flex h-[60px] w-full flex-col items-center justify-center gap-[3px] text-[10px] font-medium transition-colors ${
                  on ? 'text-gold-text' : 'text-muted hover:text-ink'
                }`}
              >
                <span className={`absolute top-0 h-[2px] w-8 rounded-full bg-gold transition-opacity ${on ? 'opacity-100' : 'opacity-0'}`} />
                <Icon size={23} strokeWidth={on ? 1.75 : 1.5} className={on ? 'text-gold-text' : ''} />
                <span>{label}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
