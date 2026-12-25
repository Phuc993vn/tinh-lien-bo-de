// THÀNH TỰU TU TẬP (v2.3.0, yêu cầu riêng): lưới huy hiệu theo tiến độ THẬT của người dùng
// (tràng hạt, thiền, dát vàng, điểm danh, đọc kinh, quét lá, dâng hương — src/lib/badges.js).
// Huy hiệu chưa mở: mờ + thanh tiến độ; đã mở: viền màu chủ đạo + dấu check. Vào từ
// mục "Thành tựu → Huy hiệu tu tập" trong màn Cá nhân.
import { useN2 } from '../ds';
import { usePalette, alpha } from '../palette';
import { SubviewBar, SOFT_SHADOW } from '../ui';
import { back } from '../../lib/router';
import { useBadgeList } from '../../lib/badges';
import { MIcon } from '../icons';
import { ThemeIllus } from '../illus';

export default function ThanhTuu() {
  const n2 = useN2();
  const pal = usePalette();
  const list = useBadgeList();
  const unlocked = list.filter((b) => b.unlocked).length;
  const next = list.find((b) => !b.unlocked);

  return (
    <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', paddingTop: n2.top, paddingBottom: n2.bottom, paddingLeft: 16, paddingRight: 16, boxSizing: 'border-box' }}>
      <div className="n2-scroll" style={{ paddingTop: 8, paddingBottom: 16, display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0 }}>
        <SubviewBar title="Thành tựu tu tập" onBack={() => back()} />
        <div style={{ height: 16 }} />

        {/* ── Tóm tắt: x/y huy hiệu + hình hoa sen ── */}
        <div style={{ padding: '18px 20px', backgroundColor: pal.surface, borderRadius: 22, border: `1px solid ${pal.border}`, boxShadow: SOFT_SHADOW, display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
          <ThemeIllus subject="lotus_bloom" w={54} h={54} />
          <div style={{ width: 14 }} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 17, fontWeight: 800, color: pal.textPrimary }}>
              {unlocked}/{list.length} huy hiệu
            </div>
            <div style={{ height: 4 }} />
            <div style={{ fontSize: 12, color: pal.textSecondary, lineHeight: 1.45 }}>
              {next ? `Đang tiến tới: ${next.name} — còn ${next.target - next.cur} ${next.unit}` : 'Đã mở trọn vẹn mọi huy hiệu — Công Đức Viên Mãn 🙏'}
            </div>
          </div>
        </div>
        <div style={{ height: 16 }} />

        {/* ── Lưới huy hiệu 2 cột ── */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          {list.map((b, i) => {
            const pct = Math.min(100, Math.round((b.cur / b.target) * 100));
            return (
              <div
                key={b.id}
                style={{
                  width: 'calc(50% - 5px)',
                  boxSizing: 'border-box',
                  padding: 14,
                  borderRadius: 18,
                  backgroundColor: b.unlocked ? pal.primaryTint : pal.surface,
                  border: b.unlocked ? `1.5px solid ${alpha(pal.primary, 0.55)}` : `1px solid ${pal.border}`,
                  opacity: b.unlocked ? 1 : 0.75,
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                  <div style={{ width: 34, height: 34, borderRadius: 11, backgroundColor: b.unlocked ? pal.primary : pal.surfaceElevated, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <MIcon name={b.unlocked ? 'check_circle' : b.icon} size={18} color={b.unlocked ? '#FFFFFF' : pal.textSecondary} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0, fontSize: 12.5, fontWeight: 800, color: b.unlocked ? pal.primaryDark : pal.textPrimary, lineHeight: 1.25 }}>{b.name}</div>
                </div>
                <div style={{ height: 8 }} />
                <div style={{ fontSize: 10.5, color: pal.textSecondary, lineHeight: 1.4, minHeight: 28 }}>{b.desc}</div>
                <div style={{ height: 8 }} />
                {/* thanh tiến độ */}
                <div style={{ height: 6, borderRadius: 999, backgroundColor: pal.surfaceElevated, overflow: 'hidden' }}>
                  <div style={{ width: `${pct}%`, height: '100%', borderRadius: 999, background: b.unlocked ? `linear-gradient(90deg, ${pal.primary} 0%, ${alpha(pal.primary, 0.65)} 100%)` : alpha(pal.primary, 0.4), transition: 'width .4s' }} />
                </div>
                <div style={{ height: 5 }} />
                <div style={{ fontSize: 10.5, fontWeight: 700, color: b.unlocked ? pal.primaryDark : pal.textSecondary }}>
                  {b.unlocked ? 'Đã mở ✓' : `${Math.min(b.cur, b.target)}/${b.target} ${b.unit}`}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
