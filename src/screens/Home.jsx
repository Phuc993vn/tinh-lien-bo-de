// Trang Chủ – bố cục, cỡ chữ, khoảng cách theo đúng ảnh mẫu 1.
import { useState } from 'react';
import { Bell } from 'lucide-react';
import { Lotus, LogoMark } from '../components/Logo';
import { BodhiLeaf, BookFill, BroomFill, BuddhaFill, CalendarFill, CalendarIcon, MeditateFill, PrayFill } from '../components/Icons';
import { NoticesSheet, useUnreadBadge } from '../components/Sheets';
import { ProgressRing, fmt } from '../components/ui';
import { go } from '../lib/router';
import { DAILY_GOALS, dateKey, store, useStore } from '../lib/store';
import { quoteOfDay } from '../data/content';
import { toLunar } from '../lib/lunar';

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

const QUICK = [
  { label: 'Niệm Phật', Icon: PrayFill, to: 'nianfo' },
  { label: 'Thiền Định', Icon: MeditateFill, to: 'meditation' },
  { label: 'Tụng Kinh', Icon: BookFill, to: 'sutra' },
  { label: 'Lịch Trai', Icon: CalendarFill, to: 'calendar' },
  { label: 'Dát Vàng', Icon: BuddhaFill, to: 'gild' },
  { label: 'Quét Lá Đa', Icon: BroomFill, to: 'sweep' },
];

const CARD = 'border border-[#efe6d6] bg-card shadow-[0_2px_10px_rgba(74,59,50,0.05)] dark:border-line';

function Tile({ label, Icon, to }) {
  return (
    <button
      type="button"
      onClick={() => go(to)}
      className={`flex h-[88px] flex-col items-center justify-center gap-[8px] rounded-[13px] transition-all active:scale-[0.97] hover:border-gold/45 ${CARD}`}
    >
      <Icon size={34} className="text-gold" />
      <span className="text-[15px] font-semibold leading-none text-title">{label}</span>
    </button>
  );
}

function RingStat({ label, value, max, unit, track, bar }) {
  return (
    <div className="flex w-[108px] flex-col items-center">
      <ProgressRing value={value} max={max ?? 1} size={85} stroke={5} track={track} bar={bar}>
        <span className="tabular text-[30px] font-bold leading-none text-title">{fmt(value)}</span>
        {unit && <span className="mt-[3px] text-[12px] leading-none text-[#6b6259]">{unit}</span>}
      </ProgressRing>
      <span className="mt-[8px] text-[14px] leading-tight text-[#3b3029] dark:text-ink">{label}</span>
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
      {/* Họa tiết nền */}
      <Lotus className="pointer-events-none absolute -left-8 top-[215px] w-[104px] opacity-[0.5]" />
      <Lotus className="pointer-events-none absolute -left-10 top-[470px] w-[96px] opacity-[0.35]" />
      <BodhiLeaf size={150} strokeWidth={0.8} className="pointer-events-none absolute -right-8 -top-8 rotate-[28deg] text-[#C8A252] opacity-[0.2]" />

      {/* Header */}
      <header className="relative z-10 flex items-center gap-[10px] border-b border-[#ece3d6] px-[17px] py-[12px] dark:border-line">
        <LogoMark size={40} />
        <div className="min-w-0 flex-1">
          <h1 className="serif whitespace-nowrap text-[20px] font-bold leading-[1.15] text-title">TỊNH LIÊN BỒ ĐỀ</h1>
          <p className="truncate text-[13px] leading-tight text-[#6b6259] dark:text-muted">{line}</p>
        </div>
        <button type="button" onClick={() => go('calendar')} aria-label="Lịch" className="flex h-10 w-9 items-center justify-center text-[#2f2620] transition hover:bg-gold/10 active:scale-95 dark:text-wood">
          <CalendarIcon size={25} strokeWidth={1.7} />
        </button>
        <button type="button" onClick={() => {
            store.update('notices', { readOn: dateKey() });
            setOpenNotices(true);
          }}
          aria-label="Thông báo" className="relative flex h-10 w-9 items-center justify-center text-[#2f2620] transition hover:bg-gold/10 active:scale-95 dark:text-wood">
          <Bell size={24} strokeWidth={1.7} />
          {unread && (
            <span className="absolute right-[1px] top-[1px] flex h-[17px] min-w-[17px] items-center justify-center rounded-full border-2 border-paper bg-[#d9534f] px-[3px] text-[10px] font-bold leading-none text-white">
              5
            </span>
          )}
        </button>
      </header>

      {/* Lời chào */}
      <h2 className="serif relative z-10 mt-[22px] px-[17px] text-[25px] font-bold leading-[1.32] text-title">
        Kính chào Quý Đạo Hữu,
        <br />
        chúc một ngày an lạc
      </h2>

      {/* Lời Phật dạy hôm nay */}
      <section className="relative z-10 mx-[17px] mt-[16px] h-[108px] overflow-hidden rounded-[12px] px-[20px] py-[16px] shadow-[0_2px_10px_rgba(190,150,120,0.12)]" style={{ background: 'linear-gradient(100deg,#FCF2E7 0%,#FBEDE6 55%,#F9E4E4 100%)' }}>
        <Lotus className="pointer-events-none absolute -right-[8px] top-[2px] w-[108px]" />
        <BodhiLeaf size={50} strokeWidth={0.9} className="pointer-events-none absolute right-[20px] -top-[16px] rotate-[42deg] text-[#E7B4BE] opacity-70" />
        <div className="relative max-w-[238px]">
          <p className="text-[15px] font-semibold text-[#6a5344]">Lời Phật Dạy Hôm Nay</p>
          <p className="mt-[8px] whitespace-pre-line text-[14.5px] leading-[1.38] text-[#3b3029]">{quote.text}</p>
        </div>
      </section>

      {/* Quick Access */}
      <section className="relative z-10 mt-[26px] px-[17px]">
        <h3 className="text-[16px] font-semibold text-title">Quick Access</h3>
        <div className="mt-[12px] grid grid-cols-2 gap-x-[14px] gap-y-[12px]">
          {QUICK.map((q) => (
            <Tile key={q.to} {...q} />
          ))}
        </div>
      </section>

      {/* Tiến độ công phu */}
      <section className={`relative z-10 mx-[17px] mt-[20px] rounded-[13px] px-[15px] pb-[10px] pt-[16px] ${CARD}`}>
        <h3 className="pl-[3px] text-[16px] font-semibold text-title">Tiến độ công phu</h3>
        <div className="mt-[14px] flex items-start justify-between px-[4px]">
          <RingStat label="Chuỗi hạt" value={today.nianfo} max={nianfo.goal} unit={`/ ${fmt(nianfo.goal)}`} track="#DAD3CB" bar="#B8913E" />
          <RingStat label="Thiền" value={today.meditationMin} max={DAILY_GOALS.meditation} unit="phút" bar="#C9A24F" />
          <RingStat label="Biến Kinh" value={today.sutras} max={DAILY_GOALS.sutras} bar="#C9A24F" />
        </div>
      </section>

      {/* Hai thẻ nổi bật dẫn vào khu Tự Viện */}
      <div className="relative z-10 mt-[20px] grid grid-cols-2 gap-[14px] px-[17px]">
        <button type="button" onClick={() => go('gild')} className={`flex items-center gap-3 rounded-[13px] p-3 text-left transition-all active:scale-[0.97] hover:border-gold/45 ${CARD}`}>
          <BuddhaFill size={34} className="shrink-0 text-gold" />
          <span className="min-w-0">
            <span className="serif block text-[14.5px] font-bold leading-tight text-title">Dát Vàng Tượng Phật</span>
            <span className="mt-[2px] block text-[11.5px] leading-snug text-muted">Trang nghiêm tôn tượng</span>
          </span>
        </button>
        <button type="button" onClick={() => go('sweep')} className={`flex items-center gap-3 rounded-[13px] p-3 text-left transition-all active:scale-[0.97] hover:border-gold/45 ${CARD}`}>
          <BroomFill size={34} className="shrink-0 text-gold" />
          <span className="min-w-0">
            <span className="serif block text-[14.5px] font-bold leading-tight text-title">Quét Lá Đa – Tĩnh Tâm</span>
            <span className="mt-[2px] block text-[11.5px] leading-snug text-muted">Gột rửa phiền não</span>
          </span>
        </button>
      </div>

      <NoticesSheet open={openNotices} onClose={() => setOpenNotices(false)} />
    </div>
  );
}
