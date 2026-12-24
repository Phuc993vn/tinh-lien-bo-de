import { useEffect } from 'react';
import { Capacitor } from '@capacitor/core';
import AppShell, { Splash } from './components/AppShell';
import N2Root, { isTabRoute } from './n2/root';
import { DesignProvider } from './n2/ds';
import { go } from './lib/router';
import { useStore } from './lib/store';
import { setAmbience } from './lib/audio';
import { fireBack } from './lib/back';
import { hideNativeSplash } from './lib/nativeSplash';
import { session, startWatcher } from './lib/meditationSession';
import './n2/n2.css';

const native = Capacitor.isNativePlatform();

export default function App() {
  const medStatus = session.use((s) => s.status);
  const medSounds = useStore((s) => s.meditation.sounds);
  const sound = useStore((s) => s.ui?.sound ?? true);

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

  // Âm nền thiền phát khi phiên thiền đang chạy (ở bất kỳ màn nào), tắt khi dừng
  useEffect(() => {
    setAmbience(medStatus === 'running' && sound ? medSounds : []);
  }, [medStatus, medSounds, sound]);

  return (
    <AppShell>
      <DesignProvider>
        <N2Root />
        {/* lớp chứa hộp thoại / bảng chọn (phía trên mọi màn, trong khung ứng dụng) */}
        <div id="app-overlay" className="pointer-events-none absolute inset-0 z-[55]" />
      </DesignProvider>
      <Splash />
    </AppShell>
  );
}
