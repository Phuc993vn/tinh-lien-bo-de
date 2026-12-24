// Phần dùng chung cho màn Dát vàng: bảng chọn tôn tượng (port của m3ShowStatuePicker
// trong lib/m3/parts.dart). Mẫu 3 dùng bảng này; Mẫu 1/2 mở màn "Chọn tượng dát vàng"
// riêng (src/n2/screens/Tuong.jsx – port của lib/screens/statue_picker.dart).
import { useN2 } from './ds';
import { usePalette } from './palette';
import { sheet, closeSheet } from './overlay';
import { MIcon } from './icons';
import { GILD_TARGET, STATUES, currentStatueId, pickStatue, progressOf, statueThumb } from '../lib/gilding';

function StatueList({ list, currentId }) {
  const n2 = useN2();
  const s = n2.s;
  const pal = usePalette();
  return (
    <div>
      <div style={{ height: 10 * s }} />
      <div style={{ width: 44 * s, height: 4 * s, borderRadius: 999, backgroundColor: pal.ringTrack, margin: '0 auto' }} />
      <div style={{ height: 12 * s }} />
      <div style={{ fontSize: n2.dx(17), fontWeight: 700, color: pal.textPrimary, textAlign: 'center' }}>Chọn tôn tượng dát vàng</div>
      <div style={{ height: 8 * s }} />
      <div style={{ padding: `0 ${14 * s}px ${8 * s}px` }}>
        {list.map(([st, pr]) => {
          const sel = st.id === currentId;
          return (
            <button
              key={st.id}
              type="button"
              onClick={() => {
                pickStatue(st.id);
                closeSheet();
              }}
              style={{
                width: '100%',
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'center',
                minHeight: 56 * s,
                padding: `${6 * s}px ${16 * s}px`,
                borderRadius: 14 * s,
                backgroundColor: sel ? pal.primaryTint : 'transparent',
                textAlign: 'left',
              }}
            >
              <img src={statueThumb(st.id)} alt="" draggable={false} style={{ width: 40 * s, height: 40 * s, borderRadius: 10 * s, objectFit: 'cover', flexShrink: 0, backgroundColor: pal.surfaceElevated }} />
              <div style={{ flex: 1, minWidth: 0, marginLeft: 16 * s }}>
                <div style={n2.t(14, { weight: 600, color: pal.textPrimary, maxLines: 1, overflow: 'ellipsis' })}>{st.name}</div>
                <div style={n2.t(11.5, { color: pal.textSecondary })}>Đã dát {pr}/{GILD_TARGET} lá</div>
              </div>
              {sel && <MIcon name="check_circle" size={22 * s} color={pal.primary} />}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/** Bảng chọn tượng dát vàng. Chạm tượng → chọn làm tượng hiện hành và đóng bảng. */
export function showStatueSheet() {
  const currentId = currentStatueId();
  const list = STATUES.map((st) => [st, progressOf(st.id)]);
  return sheet(<StatueList list={list} currentId={currentId} />, { safeBottom: true });
}
