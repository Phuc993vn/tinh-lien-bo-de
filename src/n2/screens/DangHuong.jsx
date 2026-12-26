// DÂNG HƯƠNG (v2.3.0, yêu cầu riêng): thắp 3 cây hương mỗi ngày trên LƯ HƯƠNG ĐỒNG thật
// (v2.11.0 — ảnh lư hương đồng Gemini n2/illus/lu_huong.webp, tách nền trắng, thay bát
// CSS cũ) — khói bay (CSS n2-smoke), đốm lửa nhấp nháy (n2-ember), hào quang ấm khi
// đã thắp, tiếng chuông nhẹ; lưu chuỗi ngày dâng hương (state incense). Kèm pháp ngữ
// hôm nay (data/wisdom). Vào từ ô "Dâng hương" trong hàng "Nghi thức mỗi ngày"
// ở Trang chủ Mẫu 1 (mockup m1 có sẵn ô này).
import { useState } from 'react';
import { useN2, Haptic } from '../ds';
import { illusUrl } from '../illus';
import { usePalette, alpha } from '../palette';
import { SubviewBar, StatTile, SOFT_SHADOW } from '../ui';
import { snack } from '../overlay';
import { back } from '../../lib/router';
import { useStore, store, dateKey } from '../../lib/store';
import { useSettings } from '../data';
import { playBell } from '../../lib/audio';
import { DAILY_WISDOM } from '../../data/wisdom';

const dayOfYear = (d) => Math.round((new Date(d.getFullYear(), d.getMonth(), d.getDate()) - new Date(d.getFullYear(), 0, 1)) / 86400000) + 1;

/** Ghi nhận dâng hương hôm nay (1 lần/ngày; tính chuỗi liên tiếp). */
function lightIncense() {
  const inc = store.get().incense || {};
  const today = dateKey();
  if (inc.day === today) return false;
  const yest = dateKey(new Date(Date.now() - 86400000));
  const streak = inc.day === yest ? (inc.streak || 0) + 1 : 1;
  store.update('incense', { day: today, streak, best: Math.max(inc.best || 0, streak), total: (inc.total || 0) + 1 });
  return true;
}

/** Một cây hương: thân nâu + đốm lửa + khói (chỉ khi đã thắp). */
function Stick({ lit, tilt, delay }) {
  const pal = usePalette();
  return (
    <div style={{ position: 'relative', width: 4, height: 52, transform: `rotate(${tilt}deg)`, transformOrigin: 'bottom center', borderRadius: 2, background: 'linear-gradient(180deg, #8a6a4a 0%, #6b4e33 100%)' }}>
      {/* đốm lửa đầu nhang */}
      {lit && (
        <span style={{ position: 'absolute', left: '50%', top: -3, width: 6, height: 6, marginLeft: -3, borderRadius: '50%', background: `radial-gradient(circle, #FFB25E 0%, #E2571E 70%)`, boxShadow: '0 0 6px rgba(226,87,30,0.55)', animation: 'n2-ember 1.6s ease-in-out infinite', animationDelay: `${delay}s` }} />
      )}
      {/* 2 sợi khói lệch pha */}
      {lit &&
        [0, 1].map((k) => (
          <span
            key={k}
            style={{
              position: 'absolute',
              left: '50%',
              top: -4,
              width: 7,
              height: 7,
              marginLeft: -3.5,
              borderRadius: '50%',
              background: pal.key === 'jade' ? 'rgba(120,140,135,0.5)' : 'rgba(150,130,110,0.5)',
              filter: 'blur(2.5px)',
              animation: `n2-smoke ${2.8 + k * 0.5}s ease-out infinite`,
              animationDelay: `${delay + k * 1.3}s`,
              ['--drift']: k ? '-7px' : '7px',
            }}
          />
        ))}
      {!lit && <span style={{ position: 'absolute', left: '50%', top: -2, width: 4, height: 4, marginLeft: -2, borderRadius: '50%', background: '#5b4a35' }} />}
    </div>
  );
}

export default function DangHuong() {
  const n2 = useN2();
  const pal = usePalette();
  const ui = useSettings();
  const inc = useStore((s) => s.incense) || { day: '', streak: 0, best: 0, total: 0 };
  const litToday = inc.day === dateKey();
  const [flash, setFlash] = useState(0); // nhắc render lại animation khói
  const wisdom = DAILY_WISDOM[dayOfYear(new Date()) % DAILY_WISDOM.length]?.text || 'Tâm từ bi là hương thơm nhất của người tu.';

  const doLight = () => {
    if (litToday) return;
    Haptic.light();
    if (ui.sound) playBell(0.5, 523);
    if (lightIncense()) {
      setFlash((k) => k + 1);
      snack(`Đã dâng hương hôm nay — chuỗi ${store.get().incense.streak} ngày 🙏`);
    }
  };

  return (
    <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', paddingTop: n2.top, paddingBottom: n2.bottom, paddingLeft: 16, paddingRight: 16, boxSizing: 'border-box' }}>
      <div style={{ paddingTop: 8, paddingBottom: 16, display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0 }}>
        <SubviewBar title="Dâng hương" onBack={() => back()} />
        <div style={{ height: 18 }} />

        {/* ── Lư hương đồng (ảnh thật) + 3 cây hương ── */}
        <div style={{ padding: '22px 24px 16px', backgroundColor: pal.surface, borderRadius: 22, border: `1px solid ${pal.border}`, boxShadow: SOFT_SHADOW, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div key={flash} style={{ position: 'relative', width: 172, height: 196 }}>
            {/* hào quang ấm sau lư khi đã thắp */}
            {litToday && <div style={{ position: 'absolute', bottom: 6, left: 10, right: 10, top: 44, background: 'radial-gradient(ellipse at 50% 68%, rgba(255,186,92,0.22) 0%, rgba(255,150,60,0.10) 45%, transparent 72%)', borderRadius: '50%', filter: 'blur(1px)' }} />}
            {/* 3 cây hương cắm vào miệng lư */}
            <div style={{ position: 'absolute', bottom: 122, left: 0, right: 0, display: 'flex', flexDirection: 'row', justifyContent: 'center', gap: 24, alignItems: 'flex-end' }}>
              <Stick lit={litToday} tilt={-7} delay={0} />
              <Stick lit={litToday} tilt={0} delay={0.5} />
              <Stick lit={litToday} tilt={7} delay={1} />
            </div>
            {/* lư hương đồng */}
            <img src={illusUrl('lu_huong')} alt="Lư hương đồng" draggable={false} style={{ position: 'absolute', bottom: 0, left: 0, width: 172, height: 172, display: 'block' }} />
          </div>
          <div style={{ marginTop: 6, fontSize: 12, fontWeight: 700, color: litToday ? pal.primaryDark : pal.textSecondary }}>
            {litToday ? 'Hôm nay đã dâng hương — tâm an lành 🙏' : 'Chưa dâng hương hôm nay'}
          </div>
        </div>
        <div style={{ height: 16 }} />

        {/* ── Nút thắp hương ── */}
        <button
          type="button"
          className="n2-press"
          onClick={doLight}
          disabled={litToday}
          aria-label="Thắp hương hôm nay"
          style={{ height: 50, borderRadius: 15, border: 'none', backgroundColor: litToday ? pal.surfaceElevated : pal.primary, color: litToday ? pal.textSecondary : '#FFFFFF', fontSize: 15.5, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: litToday ? 0.85 : 1, cursor: litToday ? 'default' : 'pointer' }}
        >
          {litToday ? 'Đã dâng hương hôm nay ✓' : 'Thắp hương hôm nay'}
        </button>
        <div style={{ height: 16 }} />

        {/* ── Chuỗi dâng hương ── */}
        <div style={{ display: 'flex', flexDirection: 'row' }}>
          <div style={{ flex: 1 }}><StatTile value={String(inc.streak || 0)} label="Chuỗi ngày" /></div>
          <div style={{ width: 10 }} />
          <div style={{ flex: 1 }}><StatTile value={String(inc.best || 0)} label="Dài nhất" /></div>
          <div style={{ width: 10 }} />
          <div style={{ flex: 1 }}><StatTile value={String(inc.total || 0)} label="Tổng ngày" /></div>
        </div>
        <div style={{ height: 16 }} />

        {/* ── Pháp ngữ hôm nay ── */}
        <div style={{ padding: '18px 20px', backgroundColor: pal.primaryTint, borderRadius: 18, border: `1px solid ${alpha(pal.primary, 0.35)}` }}>
          <div style={{ fontSize: 10.5, fontWeight: 800, letterSpacing: 1.2, color: pal.primaryDark, textTransform: 'uppercase' }}>Pháp ngữ hôm nay</div>
          <div style={{ height: 8 }} />
          <div style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 16.5, fontStyle: 'italic', lineHeight: 1.55, color: pal.textPrimary }}>{wisdom}</div>
        </div>
      </div>
    </div>
  );
}
