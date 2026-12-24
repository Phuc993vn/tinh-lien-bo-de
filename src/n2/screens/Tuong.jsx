// CHỌN TƯỢNG DÁT VÀNG (port của lib/screens/statue_picker.dart — spec 3.2/3.3):
// lưới 20 tôn tượng, thẻ nền HÀO QUANG SÁNG (halo → surfaceElevated) + tên 2 dòng +
// thanh tiến trình 'N/108 lá' (hoàn thành → sen nở). Chạm MỌI tượng → bảng đáy 2 nút:
// "Dát vàng tượng này" (chọn tượng, mở tab Dát vàng) / "Xoay xem tượng 3D" (chờ triển khai).
// Mẫu 1 & 2 mở màn này từ tab Dát vàng (Dart đẩy StatuePickerScreen); Mẫu 3 dùng bảng
// danh sách riêng (m3ShowStatuePicker trong lib/m3/parts.dart).
import { useN2, Haptic } from '../ds';
import { usePalette } from '../palette';
import { back, go } from '../../lib/router';
import { pickStatue, statueThumb, useGilding } from '../../lib/gilding';
import { SubviewBar, BadgePill, PrimaryButton, GhostButton, SOFT_SHADOW } from '../ui';
import { ThemeIllus } from '../illus';
import { sheet } from '../overlay';
import { showPending } from '../pending';

export default function Tuong() {
  const n2 = useN2();
  const pal = usePalette();
  const gild = useGilding();
  const target = gild.target;

  // ── Spec 3.3 — Bảng đáy bo trên 24: drag handle + ảnh thu nhỏ + tên + tiến độ + 2 nút ──
  const openSheet = (st) => {
    Haptic.light();
    const progress = gild.counts[st.id] || 0;
    const done = progress >= target;
    const pct = Math.min(1, progress / target);
    const close = sheet(
      <div style={{ padding: '8px 18px 18px' }}>
        <div style={{ width: 44, height: 4.5, borderRadius: 999, backgroundColor: pal.border, margin: '0 auto' }} />
        <div style={{ height: 14 }} />
        <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
          <div style={{ width: 84, height: 84, borderRadius: 18, border: `1px solid ${pal.border}`, padding: 7, boxSizing: 'border-box', background: `radial-gradient(ellipse 65% 65% at 50% 40%, ${pal.halo} 0%, ${pal.surfaceElevated} 100%)`, flexShrink: 0, display: 'flex' }}>
            <img src={statueThumb(st.id)} alt="" draggable={false} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
          </div>
          <div style={{ width: 14 }} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 15.5, fontWeight: 800, lineHeight: 1.25, color: pal.textPrimary, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{st.name}</div>
            <div style={{ fontSize: 11.5, color: pal.textSecondary, marginTop: 4 }}>
              {done ? `Đã dát đủ ${progress}/${target} lá — trùng tu hoàn thành` : `Tiến độ dát vàng: ${progress}/${target} lá`}
            </div>
            <div style={{ height: 8 }} />
            <div style={{ height: 6, borderRadius: 999, backgroundColor: pal.ringTrack, overflow: 'hidden' }}>
              <div style={{ width: `${pct * 100}%`, height: '100%', borderRadius: 999, backgroundColor: pal.primary, transition: 'width .3s ease-out' }} />
            </div>
          </div>
        </div>
        <div style={{ height: 18 }} />
        <PrimaryButton
          onTap={() => {
            pickStatue(st.id);
            close(); // đóng bảng rồi vào tab Dát vàng của tượng vừa chọn
            go('gild');
          }}
          style={{ width: '100%' }}
        >
          Dát vàng tượng này
        </PrimaryButton>
        <div style={{ height: 10 }} />
        <GhostButton
          onTap={() => {
            close();
            showPending('Xoay xem tượng 3D', 'Mô hình 3D của tôn tượng chưa nằm trong bộ dữ liệu của app — đang chờ yêu cầu.');
          }}
          style={{ width: '100%', height: 48 }}
        >
          Xoay xem tượng 3D
        </GhostButton>
      </div>,
      { safeBottom: true }
    );
  };

  return (
    <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', paddingTop: n2.top, paddingLeft: 14, paddingRight: 14 }}>
      <div style={{ paddingTop: 8 }}>
        <SubviewBar title="Chọn tượng dát vàng" onBack={() => back()} />
      </div>
      <div style={{ height: 10 }} />

      {/* Dòng đếm "20 tôn tượng" + ví lá vàng */}
      <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 15.5, fontWeight: 800, color: pal.textPrimary }}>{gild.statues.length} tôn tượng</div>
          <div style={{ fontSize: 10.5, color: pal.textSecondary, marginTop: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            Dát đủ {target} lá mỗi tượng để trùng tu nguyên màu
          </div>
        </div>
        <BadgePill text={`${gild.wallet} lá vàng`} leading={<ThemeIllus subject="leaf_big" w={15} h={15} />} />
      </div>
      <div style={{ height: 12 }} />

      {/* Lưới 3 cột, thẻ tỷ lệ 0.72 (Flutter childAspectRatio 0.72), cách nhau 10/12 */}
      <div className="n2-scroll" style={{ flex: 1, minHeight: 0 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', columnGap: 10, rowGap: 12, paddingTop: 2, paddingBottom: 24 }}>
          {gild.statues.map((st) => {
            const progress = gild.counts[st.id] || 0;
            const done = progress >= target;
            const pct = Math.min(1, progress / target);
            return (
              <button
                key={st.id}
                type="button"
                onClick={() => openSheet(st)}
                style={{
                  aspectRatio: '0.72',
                  borderRadius: 16,
                  border: `1px solid ${pal.border}`,
                  boxShadow: SOFT_SHADOW,
                  background: `radial-gradient(ellipse 67.5% 67.5% at 50% 37.5%, ${pal.halo} 0%, ${pal.surfaceElevated} 100%)`,
                  padding: 0,
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                  cursor: 'pointer',
                }}
              >
                <div style={{ flex: 1, minHeight: 0, padding: '10px 6px 2px', display: 'flex' }}>
                  <img src={statueThumb(st.id)} alt={st.name} draggable={false} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                </div>
                <div style={{ padding: '0 8px 8px' }}>
                  <div style={{ fontSize: 10.5, lineHeight: 1.25, fontWeight: 700, color: pal.textPrimary, textAlign: 'center', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{st.name}</div>
                  <div style={{ height: 5 }} />
                  <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
                    <ThemeIllus subject="leaf_big" w={11} h={11} />
                    <div style={{ width: 5 }} />
                    <div style={{ flex: 1, height: 4, borderRadius: 999, backgroundColor: pal.ringTrack, overflow: 'hidden' }}>
                      <div style={{ width: `${pct * 100}%`, height: '100%', backgroundColor: pal.primary }} />
                    </div>
                  </div>
                  <div style={{ height: 4 }} />
                  <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}>
                    <ThemeIllus subject={done ? 'lotus_bloom' : 'leaf_big'} w={13} h={13} />
                    <div style={{ width: 4 }} />
                    <span style={{ fontSize: 9.5, fontWeight: 600, color: done ? pal.primaryDark : pal.textSecondary }}>{done ? 'Hoàn thành' : `${progress}/${target} lá`}</span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
