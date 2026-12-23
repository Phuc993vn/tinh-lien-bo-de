// Trang Chủ – bố cục, cỡ chữ, khoảng cách, hình minh họa theo đúng ảnh mẫu 1.
import { useState } from 'react';
import { Bell, ChevronRight } from 'lucide-react';
import { LogoMark } from '../components/Logo';
import { BookFill, CalendarFill, CalendarIcon, MeditateFill, PrayFill } from '../components/Icons';
import { NoticesSheet, useUnreadBadge } from '../components/Sheets';
import { ProgressRing, fmt } from '../components/ui';
import { go } from '../lib/router';
import { DAILY_GOALS, dateKey, store, useStore } from '../lib/store';
import { quoteOfDay } from '../data/content';
import { toLunar } from '../lib/lunar';

const BASE = import.meta.env.BASE_URL;
const LUNAR_MONTHS = ['Một', 'Hai', 'Ba', 'Tư', 'Năm', 'Sáu', 'Bảy', 'Tám', 'Chín', 'Mười', 'Mười Một', 'Mười Hai'];
const WEEKDAYS = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];

/** Dòng ngày dưới tên ứng dụng, ví dụ "Thứ Hai, Rằm Tháng Mười Một". */
function dateLine() {
  const d = new Date();
  const l = toLunar(d.getFullYear(), d.getMonth() + 1, d.getDate());
  if (!l) return WEEKDAYS[d.getDay()];
  const day = l.day === 1 ? 'Mùng 1' : l.day === 15 ? 'Rằm' : `Ngày ${l.day}`;
  return `${WEEKDAYS[d.getDay()]}, ${day} Tháng ${LUNAR_MONTHS[l.month - 1]}${l.leap ? ' Nhuận' : ''}`;
}

/** Bốn lối vào nhanh; `size` là chiều rộng hình icon (đo theo ảnh mẫu). */
const QUICK = [
  { label: 'Niệm Phật', Icon: PrayFill, size: 38, to: 'nianfo' },
  { label: 'Thiền Định', Icon: MeditateFill, size: 38, to: 'meditation' },
  { label: 'Tụng Kinh', Icon: BookFill, size: 38, to: 'sutra' },
  { label: 'Lịch Trai', Icon: CalendarFill, size: 33, to: 'calendar' },
];

const CARD = 'border border-[#F0E7DD] bg-card shadow-[0_4px_12px_rgba(74,59,50,0.04)] dark:border-line';

function Tile({ label, Icon, size, to }) {
  return (
    <button
      type="button"
      onClick={() => go(to)}
      className={`flex h-[95px] flex-col items-center pt-[14px] transition-all active:scale-[0.97] hover:border-gold/45 ${CARD}`}
    >
      <span className="flex h-[37px] items-center">
        <Icon size={size} className="text-gold" />
      </span>
      <span className="mt-[7px] text-[15px] font-semibold leading-none text-title">{label}</span>
    </button>
  );
}

/** Banner dẫn nhanh vào một khu Tự Viện, kèm hình minh họa nhỏ. */
function TuVienBanner({ to, title, art }) {
  return (
    <button
      type="button"
      onClick={() => go(to)}
      className={`flex items-center gap-[10px] rounded-[16px] p-[9px] text-left transition-all active:scale-[0.97] hover:border-gold/45 ${CARD}`}
    >
      <span className="relative h-[62px] w-[62px] shrink-0 overflow-hidden rounded-[12px] border border-gold/30 [&>svg]:h-full [&>svg]:w-full">{art}</span>
      <span className="min-w-0">
        <span className="serif block text-[14px] font-bold leading-[1.2] text-title">{title}</span>
        <span className="mt-[4px] flex items-center gap-[2px] text-[11.5px] leading-none text-sub">
          Khu Tự Viện <ChevronRight size={13} className="text-gold-text" />
        </span>
      </span>
    </button>
  );
}

function RingStat({ label, value, max, unit, track, bar }) {
  return (
    <div className="flex w-[88px] flex-col items-center">
      <ProgressRing value={value} max={max ?? 1} size={88} stroke={6} track={track} bar={bar} linecap="butt">
        <span className="tabular text-[28px] font-bold leading-none text-title">{fmt(value)}</span>
        {unit && <span className="mt-[4px] text-[13px] leading-none text-sub">{unit}</span>}
      </ProgressRing>
      <span className="mt-[7px] text-[14px] leading-tight text-wood dark:text-ink">{label}</span>
    </div>
  );
}

export default function HomeScreen() {
  const today = useStore((s) => s.today);
  const nianfo = useStore((s) => s.nianfo);
  const [openNotices, setOpenNotices] = useState(false);
  const unread = useUnreadBadge();
  const quote = quoteOfDay();
  const line = dateLine();

  return (
    <div className="relative h-full overflow-y-auto no-scrollbar overscroll-contain pb-4">
      {/* Header */}
      <header className="relative z-10 flex items-center gap-[10px] border-b border-[#ece3d6] px-[19px] py-[20px] dark:border-line">
        <LogoMark size={40} />
        <div className="min-w-0 flex-1">
          <h1 className="serif whitespace-nowrap text-[18px] font-bold leading-[1.15] text-title">TỊNH LIÊN BỒ ĐỀ</h1>
          <p className="truncate text-[13px] leading-tight text-sub">{line}</p>
        </div>
        <button type="button" onClick={() => go('calendar')} aria-label="Lịch" className="flex h-10 w-8 items-center justify-center text-title transition hover:bg-gold/10 active:scale-95 dark:text-wood">
          <CalendarIcon size={21} strokeWidth={1.6} />
        </button>
        <button
          type="button"
          onClick={() => {
            store.update('notices', { readOn: dateKey() });
            setOpenNotices(true);
          }}
          aria-label="Thông báo"
          className="relative flex h-10 w-8 items-center justify-center text-title transition hover:bg-gold/10 active:scale-95 dark:text-wood"
        >
          <Bell size={22} strokeWidth={1.6} />
          {unread && (
            <span className="absolute right-[1px] top-[2px] flex h-[14px] min-w-[14px] items-center justify-center rounded-full bg-[#e2574c] px-[3px] text-[9px] font-bold leading-none text-white">
              1
            </span>
          )}
        </button>
      </header>

      {/* Lời chào */}
      <h2 className="serif relative z-10 mt-[18px] px-[19px] text-[25px] font-bold leading-[1.32] text-title">
        Kính chào Quý Đạo Hữu,
        <br />
        chúc một ngày an lạc
      </h2>

      {/* Lời Phật dạy hôm nay – nền thẻ và đóa sen lấy từ ảnh mẫu */}
      <section
        className="relative z-10 mx-[17px] mt-[22px] h-[103px] overflow-hidden rounded-[12px] bg-cover bg-center shadow-[0_2px_10px_rgba(190,150,120,0.12)]"
        style={{ backgroundImage: `url(${BASE}scenes/the-loi-phat-day.jpg)` }}
      >
        <div className="h-full px-[20px] pt-[15px]">
          <p className="text-[15px] font-semibold leading-[1.3] text-[#6a5344]">Lời Phật Dạy Hôm Nay</p>
          <p className="mt-[7px] line-clamp-2 max-w-[236px] whitespace-pre-line text-[14.5px] leading-[1.4] text-[#4f4138]">{quote.text}</p>
        </div>
      </section>

      {/* Quick Access */}
      <section className="relative z-10 mt-[26px] px-[19px]">
        <h3 className="text-[16px] font-semibold text-title">Quick Access</h3>
        <div className="mt-[9px] grid grid-cols-2 gap-x-[12px] gap-y-[13px]">
          {QUICK.map((q) => (
            <Tile key={q.to} {...q} />
          ))}
        </div>
      </section>

      {/* Tiến độ công phu */}
      <section className={`relative z-10 mx-[17px] mt-[20px] rounded-[16px] px-[15px] pb-[8px] pt-[13px] ${CARD}`}>
        <h3 className="pl-[3px] text-[16px] font-semibold text-title">Tiến độ công phu</h3>
        <div className="mt-[14px] flex items-start gap-[5px] pl-[4px]">
          <RingStat label="Chuỗi hạt" value={today.nianfo} max={nianfo.goal} unit={`/ ${fmt(nianfo.goal)}`} track="#EAE3DB" bar="#B8913E" />
          <RingStat label="Thiền" value={today.meditationMin} max={DAILY_GOALS.meditation} unit="phút" track="#F1EBE5" bar="#C8A252" />
          <RingStat label="Biến Kinh" value={today.sutras} max={DAILY_GOALS.sutras} track="#F1EBE5" bar="#C8A252" />
        </div>
      </section>

      {/* Hai lối vào khu Tự Viện (có hình minh họa nhỏ) */}
      <div className="relative z-10 mt-[20px] grid grid-cols-2 gap-[14px] px-[17px]">
        <TuVienBanner to="gild" title="Dát Vàng Tượng Phật" art={<img src={`${BASE}scenes/tuong-phat.jpg`} alt="" className="h-full w-full object-cover" />} />
        <TuVienBanner to="sweep" title="Quét Lá Đa - Tĩnh Tâm" art={<img src={`${BASE}scenes/san-chua.jpg`} alt="" className="h-full w-full object-cover" />} />
      </div>

      <NoticesSheet open={openNotices} onClose={() => setOpenNotices(false)} />
    </div>
  );
}
