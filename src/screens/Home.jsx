// Trang Chủ
import { useEffect, useState } from 'react';
import { Bell, BookOpen, CalendarDays, ChevronRight, Leaf, Moon, Sun } from 'lucide-react';
import { Lotus, LogoMark } from '../components/Logo';
import { BodhiLeaf, Burst, MeditateIcon, PrayIcon, Sparkle } from '../components/Icons';
import { Modal, ProgressRing, fmt } from '../components/ui';
import { go } from '../lib/router';
import { DAILY_GOALS, GILD_TOTAL, dateKey, store, useStore } from '../lib/store';
import { quoteOfDay } from '../data/content';
import { PRACTICE_TIMES, canChiYear, lunarShort, toLunar, traiInfo, WEEKDAYS } from '../lib/lunar';
import { session } from '../lib/meditationSession';

const pad = (n) => String(n).padStart(2, '0');

function todayInfo() {
  const d = new Date();
  const l = toLunar(d.getFullYear(), d.getMonth() + 1, d.getDate());
  return {
    solar: `${WEEKDAYS[d.getDay()]}, ${d.getDate()}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`,
    lunar: l ? `${lunarShort(l)} AL` : '',
    lunarFull: l
      ? `${l.day === 1 ? 'Mùng 1' : l.day === 15 ? 'Rằm' : `Ngày ${l.day}`} tháng ${l.month}${l.leap ? ' nhuận' : ''}, năm ${canChiYear(l.year)}`
      : '',
    trai: traiInfo(l),
    hour: d.getHours(),
    minute: d.getMinutes(),
  };
}

/** Giờ công phu kế tiếp trong ngày. */
function nextPractice(hour, minute) {
  const cur = hour * 60 + minute;
  return PRACTICE_TIMES.find((p) => {
    const [h, m] = p.time.split(':').map(Number);
    return h * 60 + m > cur;
  });
}

const QUICK = [
  { label: 'Niệm Phật', Icon: PrayIcon, to: 'nianfo' },
  { label: 'Thiền Định', Icon: MeditateIcon, to: 'meditation' },
  { label: 'Tụng Kinh', Icon: BookOpen, to: 'sutra' },
  { label: 'Lịch Trai', Icon: CalendarDays, to: 'calendar' },
  { label: 'Dát Vàng', Icon: Burst, to: 'gild', tuVien: true },
  { label: 'Quét Lá Đa', Icon: Leaf, to: 'sweep', tuVien: true },
];

function RingStat({ label, value, max, sub }) {
  return (
    <div className="flex w-[108px] flex-col items-center">
      <ProgressRing value={value} max={max ?? 1} size={66} stroke={4.5}>
        <span className="tabular text-[17px] font-semibold leading-none text-wood">{fmt(value)}</span>
        <span className="mt-0.5 text-[9px] leading-none text-muted">{sub}</span>
      </ProgressRing>
      <span className="mt-2 text-[11.5px] text-ink">{label}</span>
    </div>
  );
}

function FeatureCard({ to, tone, title, text, art, delay = 60 }) {
  const colors = {
    gold: 'bg-[#FFF7E3] dark:bg-[#34291A] text-[#B48E36] border-[#EAD9AE] dark:border-[#4A3B22]',
    leaf: 'bg-[#F0F5E6] dark:bg-[#232B1F] text-[#7C8F55] border-[#DCE5CB] dark:border-[#37402F]',
  }[tone];
  return (
    <button
      type="button"
      onClick={() => go(to)}
      className={`animate-fade-up overflow-hidden rounded-[18px] border p-3 text-left shadow-card transition-all hover:-translate-y-0.5 active:scale-[0.97] ${colors}`}
      style={{ animationDelay: `${delay}ms` }}
    >
      <span className="flex h-[54px] items-center justify-center rounded-[12px] bg-white/60 dark:bg-white/5">{art}</span>
      <span className="serif mt-2 block text-[14.5px] font-bold leading-tight text-wood">{title}</span>
      <span className="mt-1 block text-[11.5px] leading-snug text-muted">{text}</span>
      <span className="mt-2 flex items-center gap-0.5 text-[12px] font-medium text-gold-text">
        Vào tự viện <ChevronRight size={14} />
      </span>
    </button>
  );
}

function BodhiBranch() {
  return (
    <svg viewBox="0 0 160 150" className="pointer-events-none absolute -right-6 top-0 h-[150px] w-[160px] text-[#D9C7A2] opacity-70 dark:opacity-30" aria-hidden="true">
      <path d="M150 6c-26 6-50 22-68 46" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M128 22c10-10 22-14 34-12-2 12-12 22-28 24z" fill="currentColor" fillOpacity="0.55" />
      <path d="M104 40c12-6 25-6 36 0-8 10-22 14-34 8z" fill="currentColor" fillOpacity="0.4" />
      <path d="M86 62c2-14 10-24 22-30 4 14-2 26-16 32z" fill="currentColor" fillOpacity="0.3" />
    </svg>
  );
}

function NoticeRow({ icon, title, detail }) {
  return (
    <li className="flex gap-3 py-2.5">
      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold/12 text-gold-text">{icon}</span>
      <div className="min-w-0">
        <p className="text-[13.5px] font-semibold leading-snug text-wood">{title}</p>
        <p className="mt-0.5 text-[12px] leading-snug text-muted">{detail}</p>
      </div>
    </li>
  );
}

export default function HomeScreen() {
  const theme = useStore((s) => s.theme);
  const today = useStore((s) => s.today);
  const nianfo = useStore((s) => s.nianfo);
  const gild = useStore((s) => s.gild);
  const notices = useStore((s) => s.notices);
  const medStatus = session.use((s) => s.status);
  const [openNotices, setOpenNotices] = useState(false);
  const [, tick] = useState(0);

  // Làm mới giờ khi bảng thông báo đang mở
  useEffect(() => {
    if (!openNotices) return undefined;
    const t = setInterval(() => tick((n) => n + 1), 30000);
    return () => clearInterval(t);
  }, [openNotices]);

  const info = todayInfo();
  const quote = quoteOfDay();
  const unread = notices.readOn !== dateKey();
  const dark =
    theme === 'dark' || (theme === 'system' && typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches);
  const next = nextPractice(info.hour, info.minute);
  const pctGild = Math.round((gild.gilded / GILD_TOTAL) * 100);

  const openNoticePanel = () => {
    setOpenNotices(true);
    store.update('notices', { readOn: dateKey() });
  };

  return (
    <div className="relative h-full overflow-y-auto no-scrollbar overscroll-contain px-4 pb-5">
      {/* Họa tiết nền */}
      <Lotus id="hm-l" className="pointer-events-none absolute -left-12 top-[300px] w-[150px] opacity-[0.26]" />
      <Lotus id="hm-r" className="pointer-events-none absolute -right-14 top-[560px] w-[130px] rotate-[160deg] opacity-[0.16]" />
      <BodhiBranch />

      {/* Header */}
      <header className="relative z-10 flex items-center gap-1.5 pt-3">
        <LogoMark size={40} />
        <div className="min-w-0 flex-1">
          <h1 className="serif whitespace-nowrap text-[13.5px] font-bold leading-tight tracking-[0.13em] text-wood">TỊNH LIÊN BỒ ĐỀ</h1>
          <p className="truncate text-[11px] leading-tight text-muted">
            {info.solar}
            {info.lunar && <span className="text-gold-text"> · {info.lunar}</span>}
          </p>
        </div>
        <button
          type="button"
          onClick={() => store.set({ theme: dark ? 'light' : 'dark' })}
          aria-label={dark ? 'Chuyển sang chế độ sáng' : 'Chuyển sang chế độ đêm'}
          className="flex h-10 w-9 items-center justify-center rounded-full text-wood transition hover:bg-gold/10 active:scale-95"
        >
          {dark ? <Sun size={19} strokeWidth={1.7} /> : <Moon size={19} strokeWidth={1.7} />}
        </button>
        <button type="button" onClick={() => go('calendar')} aria-label="Lịch" className="flex h-10 w-9 items-center justify-center rounded-full text-wood transition hover:bg-gold/10 active:scale-95">
          <CalendarDays size={19} strokeWidth={1.7} />
        </button>
        <button type="button" onClick={openNoticePanel} aria-label="Thông báo" className="relative flex h-10 w-9 items-center justify-center rounded-full text-wood transition hover:bg-gold/10 active:scale-95">
          <Bell size={19} strokeWidth={1.7} />
          {unread && <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#d9534f] ring-2 ring-paper" />}
        </button>
      </header>

      {/* Lời chào */}
      <h2 className="serif relative z-10 mt-4 text-[21px] font-bold leading-[1.3] text-wood">
        Kính chào Quý Đạo Hữu,
        <br />
        chúc một ngày an lạc
      </h2>

      {/* Lời Phật dạy hôm nay */}
      <section className="relative z-10 mt-4 overflow-hidden rounded-[18px] border border-gold/25 bg-card p-4 shadow-card">
        <Lotus id="q-bg" className="pointer-events-none absolute -right-6 top-1 w-[132px] opacity-[0.2]" />
        <Lotus id="q-l" className="pointer-events-none absolute -right-1 top-2 w-[96px]" />
        <BodhiLeaf size={120} className="pointer-events-none absolute right-[58px] -top-9 rotate-[34deg] text-[#C8A252] opacity-[0.22]" strokeWidth={0.7} />
        <div className="relative min-h-[84px] max-w-[256px]">
          <p className="text-[12.5px] font-semibold text-gold-text">Lời Phật Dạy Hôm Nay</p>
          <p className="serif mt-1.5 whitespace-pre-line text-[14px] font-semibold leading-[1.45] text-wood">{quote.text}</p>
          <p className="mt-1.5 text-[10.5px] tracking-wide text-muted">— {quote.source}</p>
        </div>
      </section>

      {/* Quick Access */}
      <section className="relative z-10 mt-5">
        <div className="mb-2.5 flex items-center justify-between px-0.5">
          <h3 className="text-[14px] font-semibold text-wood">Quick Access</h3>
          <span className="text-[11px] text-muted">Khu Tự Viện</span>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {QUICK.map(({ label, Icon, to, tuVien }) => (
            <button
              key={to}
              type="button"
              onClick={() => go(to)}
              className={`flex h-[58px] items-center justify-center gap-2.5 rounded-[16px] border transition-all active:scale-[0.97] ${
                tuVien
                  ? 'border-gold/50 bg-[#FBF4E4] text-gold-text hover:bg-[#F7ECD3] active:bg-[#F2E4C2] dark:bg-[#2E2718]'
                  : 'card border-line text-wood hover:border-gold/40'
              }`}
            >
              <Icon size={22} strokeWidth={1.5} className={tuVien ? '' : 'text-gold-text'} />
              <span className="text-[13.5px] font-semibold">{label}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Tiến độ công phu */}
      <section className="card relative z-10 mt-4 p-4">
        <h3 className="text-[14px] font-semibold text-wood">Tiến độ công phu</h3>
        <div className="mt-3 flex items-start justify-around">
          <RingStat label="Chuỗi hạt" value={today.nianfo} max={nianfo.goal} sub={`/ ${fmt(nianfo.goal)}`} />
          <RingStat label="Thiền" value={today.meditationMin} max={DAILY_GOALS.meditation} sub="phút" />
          <RingStat label="Biến kinh" value={today.sutras} max={DAILY_GOALS.sutras} sub="biến" />
        </div>
      </section>

      {/* Hai thẻ nổi bật dẫn vào khu Tự Viện */}
      <div className="relative z-10 mt-4 grid grid-cols-2 gap-3">
        <FeatureCard
          to="gild"
          tone="gold"
          title="Dát Vàng Tượng Phật"
          text="Dâng lá vàng tâm thành, thêm trang nghiêm tôn tượng."
          art={<Burst size={34} />}
          delay={0}
        />
        <FeatureCard
          to="sweep"
          tone="leaf"
          title="Quét Lá Đa – Tĩnh Tâm"
          text="Quét sạch sân, gột rửa phiền não trong tâm."
          art={<BodhiLeaf size={34} strokeWidth={1.3} />}
        />
      </div>

      {/* Thông báo */}
      <Modal open={openNotices} onClose={() => setOpenNotices(false)} title="Thông báo">
        <ul className="divide-y divide-line">
          <NoticeRow
            icon={<CalendarDays size={16} />}
            title={info.lunarFull || 'Âm lịch'}
            detail={
              info.trai.trai
                ? `${info.trai.soc ? 'Ngày Sóc (Mùng 1)' : info.trai.vong ? 'Ngày Vọng (Rằm)' : 'Ngày Trai'} – nên giữ trai giới, niệm Phật, làm việc lành.`
                : 'Ngày thường – duy trì công phu sáng tối đều đặn.'
            }
          />
          <NoticeRow
            icon={<PrayIcon size={16} />}
            title="Niệm Phật hôm nay"
            detail={`Đã niệm ${fmt(today.nianfo)} / ${fmt(nianfo.goal)} câu (${nianfo.name}).`}
          />
          <NoticeRow
            icon={<MeditateIcon size={16} />}
            title="Thiền định hôm nay"
            detail={
              medStatus === 'running'
                ? 'Buổi thiền đang diễn ra – hãy giữ tỉnh thức theo hơi thở.'
                : `Đã tọa thiền ${today.meditationMin} / ${DAILY_GOALS.meditation} phút.`
            }
          />
          <NoticeRow
            icon={<Sparkle size={16} />}
            title="Dát vàng tôn tượng"
            detail={`Độ trang nghiêm ${pctGild}% (${gild.gilded}/${GILD_TOTAL} lá). ${
              gild.leaves > 0 ? `Bạn đang có ${gild.leaves} lá vàng tâm thành chưa dâng.` : 'Hãy quét lá đa để nhặt lá vàng tâm thành.'
            }`}
          />
          <NoticeRow
            icon={<Bell size={16} />}
            title="Nhắc giờ công phu"
            detail={
              next
                ? `Buổi kế tiếp: ${next.time} – ${next.title}${next.note ? ` (${next.note})` : ''}.`
                : 'Các giờ công phu hôm nay đã qua, hãy nghỉ sớm và tiếp tục ngày mai.'
            }
          />
        </ul>
      </Modal>
    </div>
  );
}
