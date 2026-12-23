// Mục chưa có chức năng thật → báo "Đang chờ yêu cầu triển khai" (nguyên tắc N2.0).
// Minh họa búp sen (ảnh bitmap theo mẫu) — "chờ nở".
import { dialog } from './overlay';
import { useN2 } from './ds';
import { usePalette } from './palette';
import { ThemeIllus } from './illus';

/** `detail` rỗng → câu mặc định; có chi tiết → thêm dòng chi tiết trước câu chờ. Trả về Promise sau khi đóng. */
export const showPending = (title, detail = '') =>
  dialog({
    title: (
      <div style={{ textAlign: 'center', fontSize: 17, fontWeight: 800, color: 'var(--n2-text)', marginBottom: 16 }}>
        <ThemeIllus subject="bud" h={88} />
        <div style={{ marginTop: 14 }}>{title}</div>
      </div>
    ),
    body: (
      <div style={{ textAlign: 'center', fontSize: 13.5, color: 'var(--n2-text-2)', lineHeight: 1.55 }}>
        {detail ? (
          <>
            {detail}
            <br />
            <br />
            Đang chờ yêu cầu triển khai — đón chờ bản cập nhật kế tiếp.
          </>
        ) : (
          'Chức năng đang được ghi nhận và chờ yêu cầu triển khai.'
        )}
      </div>
    ),
    actions: [{ label: 'Đã hiểu', textStyle: { fontWeight: 700 } }],
    actionsStyle: { marginTop: 24, marginBottom: -10, justifyContent: 'flex-end' },
  });

/** Pill nhỏ "Đang chờ yêu cầu". */
export function PendingBadge({ label = 'Đang chờ yêu cầu', style }) {
  const pal = usePalette();
  return (
    <span style={{ display: 'inline-block', padding: '2.5px 8px', backgroundColor: pal.surfaceElevated, borderRadius: 999, border: `1px solid ${pal.border}`, fontSize: 9, fontWeight: 700, color: pal.textSecondary, ...style }}>
      {label}
    </span>
  );
}

/** Trang tab chưa có nội dung (vd "Cộng đồng"). `illus` = tên ảnh ('gen/<tên>' hoặc tên mockup). */
export function PendingTabPage({ title, illus }) {
  const n2 = useN2();
  const pal = usePalette();
  return (
    <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: n2.dx(24), paddingTop: n2.top + n2.dx(24) }}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        {illus ? <ThemeIllus subject={illus} w={96} h={96} /> : <ThemeIllus subject="gen/g_m1_bud" w={92} h={92} />}
        <div style={{ height: n2.dx(12) }} />
        <div style={{ fontSize: n2.dx(18), fontWeight: 700, textAlign: 'center', color: pal.textPrimary }}>{title}</div>
        <div style={{ height: n2.dx(6) }} />
        <div style={{ fontSize: n2.dx(14), textAlign: 'center', color: pal.textSecondary }}>Đang chờ yêu cầu triển khai</div>
      </div>
    </div>
  );
}
