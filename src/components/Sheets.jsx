// Các bảng thông tin: Thông báo (kèm chuyển Sáng/Đêm), chọn mục Tự Viện, Cá nhân.
import { Moon, Sun } from 'lucide-react';
import { store, useStore, DAILY_GOALS, GILD_TOTAL } from '../lib/store';
import { PRACTICE_TIMES, canChiYear, toLunar, traiInfo } from '../lib/lunar';
import { go } from '../lib/router';
import { dateKey } from '../lib/store';
import { Modal, fmt } from './ui';
import { BroomFill, BuddhaFill, CalendarFill, MeditateFill, PrayFill, LotusFill } from './Icons';
import { session } from '../lib/meditationSession';

const pad = (n) => String(n).padStart(2, '0');

function todayInfo() {
  const d = new Date();
  const l = toLunar(d.getFullYear(), d.getMonth() + 1, d.getDate());
  const cur = d.getHours() * 60 + d.getMinutes();
  const next = PRACTICE_TIMES.find((p) => {
    const [h, m] = p.time.split(':').map(Number);
    return h * 60 + m > cur;
  });
  return {
    lunarFull: l
      ? `${l.day === 1 ? 'Mùng 1' : l.day === 15 ? 'Rằm' : `Ngày ${l.day}`} tháng ${l.month}${l.leap ? ' nhuận' : ''}, năm ${canChiYear(l.year)}`
      : '',
    trai: traiInfo(l),
    next,
  };
}

/** Dòng chuyển chế độ hiển thị. */
export function ThemeRow() {
  const theme = useStore((s) => s.theme);
  const dark =
    theme === 'dark' || (theme === 'system' && typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches);
  return (
    <div className="flex items-center justify-between gap-3 rounded-2xl bg-paper-2 px-3.5 py-2.5">
      <span className="flex items-center gap-2 text-[13.5px] font-semibold text-wood">
        {dark ? <Moon size={17} className="text-gold-text" /> : <Sun size={17} className="text-gold-text" />}
        Chế độ hiển thị
      </span>
      <div className="flex rounded-full border border-line bg-card p-[3px]">
        {[
          ['light', 'Sáng'],
          ['dark', 'Đêm'],
        ].map(([id, label]) => {
          const on = dark === (id === 'dark');
          return (
            <button
              key={id}
              type="button"
              onClick={() => store.set({ theme: id })}
              aria-pressed={on}
              className={`rounded-full px-3.5 py-[5px] text-[12.5px] font-medium transition active:scale-95 ${
                on ? 'bg-gold text-white shadow-sm' : 'text-ink hover:bg-gold/10'
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function Row({ icon, title, detail }) {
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

/** Bảng Thông báo – mở từ chuông ở Trang Chủ và ở khu Tự Viện. */
export function NoticesSheet({ open, onClose }) {
  const today = useStore((s) => s.today);
  const nianfo = useStore((s) => s.nianfo);
  const gild = useStore((s) => s.gild);
  const medStatus = session.use((s) => s.status);
  const info = todayInfo();
  const pct = Math.round((gild.gilded / GILD_TOTAL) * 100);
  return (
    <Modal open={open} onClose={onClose} title="Thông báo">
      <div className="mb-1">
        <ThemeRow />
      </div>
      <ul className="mt-1 divide-y divide-line">
        <Row
          icon={<CalendarFill size={16} className="text-gold-text" />}
          title={info.lunarFull || 'Âm lịch'}
          detail={
            info.trai.trai
              ? `${info.trai.soc ? 'Ngày Sóc (Mùng 1)' : info.trai.vong ? 'Ngày Vọng (Rằm)' : 'Ngày Trai'} – nên giữ trai giới, niệm Phật, làm việc lành.`
              : 'Ngày thường – duy trì công phu sáng tối đều đặn.'
          }
        />
        <Row icon={<PrayFill size={16} className="text-gold-text" />} title="Niệm Phật hôm nay" detail={`Đã niệm ${fmt(today.nianfo)} / ${fmt(nianfo.goal)} câu (${nianfo.name}).`} />
        <Row
          icon={<MeditateFill size={16} className="text-gold-text" />}
          title="Thiền định hôm nay"
          detail={medStatus === 'running' ? 'Buổi thiền đang diễn ra – hãy giữ tỉnh thức theo hơi thở.' : `Đã tọa thiền ${today.meditationMin} / ${DAILY_GOALS.meditation} phút.`}
        />
        <Row
          icon={<BuddhaFill size={16} className="text-gold-text" />}
          title="Dát vàng tôn tượng"
          detail={`Độ trang nghiêm ${pct}% (${gild.gilded}/${GILD_TOTAL} lá). ${
            gild.leaves > 0 ? `Bạn đang có ${gild.leaves} lá vàng tâm thành chưa dâng.` : 'Hãy quét lá đa để nhặt lá vàng tâm thành.'
          }`}
        />
        <Row
          icon={<LotusFill size={16} className="text-gold-text" />}
          title="Nhắc giờ công phu"
          detail={info.next ? `Buổi kế tiếp: ${info.next.time} – ${info.next.title}${info.next.note ? ` (${info.next.note})` : ''}.` : 'Các giờ công phu hôm nay đã qua, hãy nghỉ sớm và tiếp tục ngày mai.'}
        />
      </ul>
    </Modal>
  );
}

/** Bảng "Thêm" ở khu Tự Viện: chọn một trong hai mục công đức. */
export function TuVienSheet({ open, onClose }) {
  return (
    <Modal open={open} onClose={onClose} title="Khu Tự Viện">
      <div className="space-y-2">
        {[
          { to: 'gild', title: 'Dát Vàng Tượng Phật', desc: 'Dâng lá vàng tâm thành, trang nghiêm tôn tượng', Icon: BuddhaFill },
          { to: 'sweep', title: 'Quét Lá Đa – Tĩnh Tâm', desc: 'Quét lá sân chùa, gột rửa phiền não', Icon: BroomFill },
        ].map(({ to, title, desc, Icon }) => (
          <button
            key={to}
            type="button"
            onClick={() => {
              onClose();
              go(to, { replace: true });
            }}
            className="flex w-full items-center gap-3 rounded-2xl border border-line bg-paper px-3.5 py-3 text-left transition active:scale-[0.98] hover:border-gold/50"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold/12 text-gold">
              <Icon size={24} />
            </span>
            <span className="min-w-0">
              <span className="block text-[14.5px] font-semibold text-wood">{title}</span>
              <span className="block text-[12px] text-muted">{desc}</span>
            </span>
          </button>
        ))}
      </div>
    </Modal>
  );
}

/** Bảng "Cá nhân": chuyển chế độ Sáng / Đêm. */
export function AccountSheet({ open, onClose }) {
  return (
    <Modal open={open} onClose={onClose} title="Cá nhân" maxW="max-w-[320px]">
      <ThemeRow />
      <p className="mt-3 text-center text-[11.5px] leading-relaxed text-muted">Tịnh Liên Bồ Đề · Ứng dụng tu tập</p>
    </Modal>
  );
}

/** Badge số thông báo chưa đọc ở chuông Trang Chủ (đặt để Header dùng chung). */
export function useUnreadBadge() {
  return useStore((s) => s.notices.readOn) !== dateKey();
}
