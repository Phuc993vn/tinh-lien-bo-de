import { useEffect } from 'react';
import { Capacitor } from '@capacitor/core';
import AppShell, { Splash } from './components/AppShell';
import N2Root, { isTabRoute } from './n2/root';
import { DesignProvider } from './n2/ds';
import { go, useRoute } from './lib/router';
import { useStore, store } from './lib/store';
import { setAmbience } from './lib/audio';
import { fireBack } from './lib/back';
import { hideNativeSplash } from './lib/nativeSplash';
import { session, startWatcher } from './lib/meditationSession';
import { SWEEP_LEVELS } from './data/content';
import './n2/n2.css';

const native = Capacitor.isNativePlatform();

export default function App() {
  const route = useRoute();
  const medStatus = session.use((s) => s.status);
  const medSounds = useStore((s) => s.meditation.sounds);
  const sound = useStore((s) => s.ui?.sound ?? true);
  // Nhạc thiền (màn Nhạc thiền v2.7.0): id bài đang nghe — phát lặp, nghe được ở mọi màn
  const musicPlaying = useStore((s) => s.music?.playing ?? null);
  const musicTimer = useStore((s) => s.music?.timer ?? null);
  // Nhạc thiền của màn Cây Đa cũ (Quét Lá Đa) — phát khi đang ở màn đó và nhạc bật
  const sweepMusic = useStore((s) => s.sweep?.music !== false);
  const sweepLevel = useStore((s) => s.sweep?.level || 'Chậm rãi');
  const onSweep = route.name === 'cayda' && sweepMusic && sound;
  const levelPeriod = SWEEP_LEVELS.find((l) => l.id === sweepLevel)?.period ?? 10000;

  // Theo dõi phiên thiền kể cả khi rời khỏi màn Thiền định (đếm ngược, kết thúc đúng giờ)
  useEffect(() => {
    startWatcher();
  }, []);

  // Android: màn hình chờ gốc được đóng đúng lúc video mở đầu bắt đầu (xem components/AppShell.jsx);
  // hẹn giờ này chỉ là lưới an toàn phòng khi video không tải được
  useEffect(() => {
    if (!native) return undefined;
    const t = setTimeout(hideNativeSplash, 6000);
    return () => clearTimeout(t);
  }, []);

  // Nút Back của Android: đóng hộp thoại/bảng chọn → quay lại trang trước → về Trang Chủ → thu nhỏ ứng dụng
  useEffect(() => {
    if (!native) return undefined;
    let handle;
    (async () => {
      try {
        const { App } = await import('@capacitor/app');
        handle = await App.addListener('backButton', ({ canGoBack }) => {
          if (fireBack()) return;
          const name = window.location.hash.replace(/^#\/?/, '').split('/')[0] || 'home';
          if (canGoBack) window.history.back();
          else if (name !== 'home') go('home', { replace: true });
          else App.minimizeApp();
        });
      } catch (e) {
        /* không có plugin */
      }
    })();
    return () => handle?.remove();
  }, []);

  // Âm nền: tiếng thiền khi phiên thiền đang chạy (mọi màn) + nhạc thiền ở màn Quét Lá Đa
  // + bài nhạc thiền người dùng chọn nghe (màn Nhạc thiền v2.7.0) — cùng chạy qua setAmbience
  useEffect(() => {
    const types = medStatus === 'running' && sound ? [...medSounds] : [];
    if (musicPlaying && sound) types.push(musicPlaying);
    if (onSweep) types.push('zen');
    setAmbience(types, { period: levelPeriod });
  }, [medStatus, medSounds, sound, onSweep, levelPeriod, musicPlaying]);

  // Hẹn tắt nhạc thiền (v2.14.0 — ý tưởng #4): hết hạn → dừng bài đang nghe.
  // Hẹn lưu mốc giờ tuyệt đối (ISO) nên đóng/mở lại app vẫn đúng hạn.
  useEffect(() => {
    if (!musicTimer || !musicPlaying) return undefined;
    const msLeft = Math.max(0, new Date(musicTimer).getTime() - Date.now());
    const t = setTimeout(() => store.update('music', { playing: null, timer: null }), msLeft);
    return () => clearTimeout(t);
  }, [musicTimer, musicPlaying]);

  return (
    <AppShell>
      <DesignProvider>
        <N2Root />
        {/* lớp chứa hộp thoại / bảng chọn (phía trên MỌI màn — kể cả màn con z=30; v2.1.1: dùng
            inline zIndex vì class z-[55] của Tailwind v4 không được sinh ra trong CSS build,
            khiến bảng chọn tượng/dialog bị màn con che kín → chạm không tới trên mobile/web) */}
        <div id="app-overlay" className="pointer-events-none absolute inset-0" style={{ zIndex: 90 }} />
      </DesignProvider>
      <Splash />
    </AppShell>
  );
}
