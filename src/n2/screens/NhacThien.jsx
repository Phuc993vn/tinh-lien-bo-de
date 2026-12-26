// NHẠC THIỀN (v2.7.0): màn NGHE NHẠC riêng — 20 bài nhạc thiền Phật giáo không lời (CC0,
// nguồn trong docs/nhac-thien.md). Khác hẳn màn Thiền định: KHÔNG đếm ngược, KHÔNG chuông
// mở/đóng phiên — chạm bài nào nghe bài đó (phát lặp liền mạch), rời màn vẫn nghe tiếp,
// vào lại thấy bài đang phát và dừng được ngay.
// Phát qua cơ chế setAmbience có sẵn (AMBIENCE_FILES + makeFile lặp vô hạn trong lib/audio.js);
// bài đang nghe lưu store.music.playing, App.jsx gộp vào danh sách nền âm đang chạy.
import { useN2, Haptic } from '../ds';
import { usePalette } from '../palette';
import { useStore, store } from '../../lib/store';
import { NHAC_THIEN, NHAC_THIEN_CAT } from '../data';
import { AppCard, BadgePill } from '../ui';
import { IllusIconBox } from '../illus';
import { MIcon } from '../icons';
import { back } from '../../lib/router';

const SUBJECT = { bowl: 'singing_bowl', bell: 'bell', drone: 'temple', nature: 'temple', instrument: 'lotus_bloom' };

export default function NhacThien() {
  const n2 = useN2();
  const pal = usePalette();
  const playing = useStore((s) => s.music?.playing);
  const playingInfo = playing ? NHAC_THIEN.find(([id]) => id === playing) : null;

  const play = (id) => {
    Haptic.light();
    store.update('music', (x) => ({ ...x, playing: x.playing === id ? null : id }));
  };
  const stop = () => {
    Haptic.light();
    store.update('music', { playing: null });
  };

  return (
    <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', paddingTop: n2.top, paddingLeft: 16, paddingRight: 16 }}>
      {/* Nút quay lại BÊN TRÁI (v2.4.1) + tiêu đề + bộ đếm */}
      <div style={{ paddingTop: 6, paddingBottom: 12, display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
        <button type="button" onClick={() => back()} aria-label="Quay lại" style={{ width: 36, height: 36, borderRadius: 14, backgroundColor: pal.surface, border: `1px solid ${pal.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0, flexShrink: 0 }}>
          <MIcon name="arrow_back" size={16} color={pal.primaryDark} />
        </button>
        <div style={{ width: 10 }} />
        <span style={{ fontSize: 24, fontWeight: 800, color: pal.textPrimary }}>Nhạc thiền</span>
        <div style={{ marginLeft: 10, padding: '5px 11px', backgroundColor: pal.primaryTint, borderRadius: 999, border: `1px solid ${pal.border}` }}>
          <span style={{ fontSize: 10.5, fontWeight: 800, color: pal.primaryDark }}>{NHAC_THIEN.length} bài</span>
        </div>
        <div style={{ flex: 1 }} />
      </div>
      <div style={{ fontSize: 12, color: pal.textSecondary, paddingBottom: 12 }}>
        Nhạc Phật giáo không lời — chạm bài để nghe, phát lặp liền mạch; rời màn vẫn nghe tiếp.
      </div>

      {/* Bài đang phát + nút Dừng */}
      {playingInfo && (
        <AppCard padding={12} color={pal.primaryTint} style={{ marginBottom: 12 }}>
          <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
            <div style={{ width: 10, height: 10, borderRadius: 999, backgroundColor: pal.primary, marginRight: 10, animation: 'n2-breath 3s ease-in-out infinite' }} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: pal.textSecondary }}>ĐANG PHÁT</div>
              <div style={{ fontSize: 15, fontWeight: 800, color: pal.textPrimary, marginTop: 2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{playingInfo[1]}</div>
            </div>
            <button type="button" onClick={stop} aria-label="Dừng nhạc" style={{ height: 36, padding: '0 16px', borderRadius: 999, backgroundColor: pal.primaryDark, color: '#fff', fontSize: 13, fontWeight: 700, border: 0, flexShrink: 0 }}>
              Dừng
            </button>
          </div>
        </AppCard>
      )}

      {/* Danh sách 20 bài */}
      <div className="n2-scroll" style={{ flex: 1, minHeight: 0, paddingBottom: 24 }}>
        {NHAC_THIEN.map(([id, title, cat], i) => {
          const on = playing === id;
          return (
            <div key={id} style={{ marginTop: i ? 10 : 0 }}>
              <AppCard padding={13} onTap={() => play(id)} color={on ? pal.primaryTint : undefined}>
                <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
                  <IllusIconBox subject={SUBJECT[cat]} size={42} illus={34} />
                  <div style={{ width: 12 }} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 14.5, lineHeight: 1.25, fontWeight: 700, color: pal.textPrimary }}>{title}</div>
                    <div style={{ height: 5 }} />
                    <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
                      <span style={{ fontSize: 11.5, color: pal.textSecondary }}>2:00 · lặp liền mạch</span>
                      <div style={{ flex: 1 }} />
                      <BadgePill text={NHAC_THIEN_CAT[cat]} />
                    </div>
                  </div>
                  <div style={{ width: 6 }} />
                  <button
                    type="button"
                    aria-label={on ? `Dừng ${title}` : `Phát ${title}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      play(id);
                    }}
                    style={{ width: 40, height: 40, borderRadius: 999, backgroundColor: on ? pal.primaryDark : pal.primary, border: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, padding: 0 }}
                  >
                    <MIcon name={on ? 'pause' : 'play_arrow'} size={20} color="#fff" />
                  </button>
                </div>
              </AppCard>
            </div>
          );
        })}
      </div>
    </div>
  );
}
