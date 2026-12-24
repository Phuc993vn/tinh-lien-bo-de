// XOAY XEM TƯỢNG 3D (v2.1.0 — thay cho mục "chờ triển khai" trước đây): sân khấu toàn màn
// cho mô hình GLB của tôn tượng — kéo xoay mọi hướng, chụm/lăn chuột thu phóng, 4 giây
// không chạm thì tự quay chậm. Phần tượng đã dát đủ lá hiển thị MÀU GỐC, phần chưa dát
// còn màu tối (đá thô) đúng như màn Dát vàng.
import { useN2 } from '../ds';
import { usePalette } from '../palette';
import { back } from '../../lib/router';
import { statueById, statueThumb, progressOf, GILD_TARGET } from '../../lib/gilding';
import { Statue3DStage } from '../statue3d';
import { SubviewBar } from '../ui';

export default function Xem3D({ id }) {
  const n2 = useN2();
  const pal = usePalette();
  const statue = statueById(id);
  const progress = Math.min(progressOf(statue.id), GILD_TARGET);
  const reveal = GILD_TARGET > 0 ? progress / GILD_TARGET : 0;

  return (
    <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', paddingLeft: 14, paddingRight: 14 }}>
      <div style={{ paddingTop: 8 }}>
        <SubviewBar title={statue.name} onBack={() => back()} />
      </div>
      <div style={{ height: 6 }} />
      <div style={{ fontSize: 10.5, color: pal.textSecondary, textAlign: 'center' }}>
        Kéo để xoay tượng · chụm hai ngón để thu phóng{reveal > 0 ? ` · đã dát ${progress}/${GILD_TARGET} lá` : ''}
      </div>

      {/* sân khấu chiếm hết phần còn lại */}
      <div style={{ flex: 1, minHeight: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
        <Statue3DStage
          id={statue.id}
          reveal={reveal}
          full
          width={Math.min(n2.width, 340 * n2.s)}
          height={340 * n2.s}
          placeholder={statueThumb(statue.id)}
          style={{ maxWidth: '100%', maxHeight: '100%' }}
        />
      </div>
    </div>
  );
}
