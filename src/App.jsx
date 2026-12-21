import { useEffect, useState } from 'react';
import { Capacitor } from '@capacitor/core';
import AppShell, { Splash } from './components/AppShell';
import BottomNav, { TuVienNav } from './components/BottomNav';
import { AccountSheet, NoticesSheet, TuVienSheet } from './components/Sheets';
import HomeScreen from './screens/Home';
import NianFoScreen from './screens/NianFo';
import MeditationScreen from './screens/Meditation';
import SutraScreen from './screens/SutraList';
import CalendarScreen from './screens/Calendar';
import ReaderScreen from './screens/Reader';
import GildScreen from './screens/Gild';
import SweepScreen from './screens/Sweep';
import { ToastHost } from './lib/toast';
import { TABS, go, useRoute } from './lib/router';
import { rollToday, useStore } from './lib/store';
import { setAmbience } from './lib/audio';
import { fireBack } from './lib/back';
import { SWEEP_LEVELS } from './data/content';
import { session, startWatcher } from './lib/meditationSession';

const SCREENS = {
  home: HomeScreen,
  nianfo: NianFoScreen,
  meditation: MeditationScreen,
  sutra: SutraScreen,
  calendar: CalendarScreen,
};

const native = Capacitor.isNativePlatform();

function parseRoute(route) {
  if (route.name === 'sutra' && route.param.startsWith('read/')) return { tab: null, sub: 'reader', param: route.param.slice(5), nav: 'sutra' };
  if (route.name === 'gild' && !route.param) return { tab: null, sub: 'gild', param: '', nav: 'home' };
  if (route.name === 'sweep' && !route.param) return { tab: null, sub: 'sweep', param: '', nav: 'home' };
  const tab = TABS.includes(route.name) && !route.param ? route.name : 'home';
  return { tab, sub: null, param: '', nav: tab };
}

export default function App() {
  const route = useRoute();
  const theme = useStore((s) => s.theme);
  const medSounds = useStore((s) => s.meditation.sounds);
  const sweepMusic = useStore((s) => s.sweep.music);
  const sweepLevel = useStore((s) => s.sweep.level);
  const medStatus = session.use((s) => s.status);
  const { tab, sub, param, nav } = parseRoute(route);
  const [sheet, setSheet] = useState(null);
  const tuVien = sub === 'gild' || sub === 'sweep';

  // Chế độ Sáng / Đêm
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    let alive = true;
    const apply = async () => {
      const dark = theme === 'dark' || (theme === 'system' && mq.matches);
      document.documentElement.classList.toggle('dark', dark);
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#1a1715' : '#faf6f0');
      if (native) {
        try {
          const { StatusBar, Style } = await import('@capacitor/status-bar');
          if (!alive) return;
          await StatusBar.setStyle({ style: dark ? Style.Dark : Style.Light });
          await StatusBar.setBackgroundColor({ color: dark ? '#1a1715' : '#faf6f0' });
        } catch (e) {
          /* plugin chưa sẵn sàng */
        }
      }
    };
    apply();
    mq.addEventListener('change', apply);
    return () => {
      alive = false;
      mq.removeEventListener('change', apply);
    };
  }, [theme]);

  // Đặt lại bộ đếm khi sang ngày mới
  useEffect(() => {
    rollToday();
    const onVis = () => {
      if (document.visibilityState === 'visible') rollToday();
    };
    document.addEventListener('visibilitychange', onVis);
    const onMidnight = () => rollToday();
    const t = setInterval(onMidnight, 60000);
    return () => {
      document.removeEventListener('visibilitychange', onVis);
      clearInterval(t);
    };
  }, []);

  // Theo dõi phiên thiền kể cả khi đang ở tab khác
  useEffect(() => {
    startWatcher();
  }, []);

  // Android: màn hình chờ gốc giữ nguyên cho đến khi giao diện web vẽ xong màn hình chào
  useEffect(() => {
    if (!native) return undefined;
    let alive = true;
    let raf = 0;
    (async () => {
      try {
        const { SplashScreen } = await import('@capacitor/splash-screen');
        // chờ hai khung hình để logo trên web kịp hiển thị trước khi màn hình chờ gốc mờ dần
        raf = requestAnimationFrame(() =>
          requestAnimationFrame(() => {
            if (alive) SplashScreen.hide().catch(() => {});
          })
        );
      } catch (e) {
        /* không có plugin */
      }
    })();
    return () => {
      alive = false;
      cancelAnimationFrame(raf);
    };
  }, []);

  // Nút Back của Android
  useEffect(() => {
    if (!native) return undefined;
    let handle;
    (async () => {
      try {
        const { App } = await import('@capacitor/app');
        handle = await App.addListener('backButton', ({ canGoBack }) => {
          if (fireBack()) return;
          const [name, ...rest] = window.location.hash.replace(/^#\/?/, '').split('/');
          const r = parseRoute({ name: name || 'home', param: rest.join('/') });
          // Đóng hộp thoại → quay lại trang trước → về Trang Chủ → thu nhỏ ứng dụng
          if (canGoBack) window.history.back();
          else if (r.sub || r.nav !== 'home') go('home', { replace: true });
          else App.minimizeApp();
        });
      } catch (e) {
        /* không có plugin */
      }
    })();
    return () => handle?.remove();
  }, []);

  // Nền âm: âm thanh thiền (khi đang thiền) + nhạc thiền ở màn Dát vàng / Quét lá
  const zenOn = sub === 'gild' || (sub === 'sweep' && sweepMusic);
  const levelPeriod = SWEEP_LEVELS.find((l) => l.id === sweepLevel)?.period ?? 10000;
  const soundKey = `${medStatus === 'running' ? medSounds.join(',') : ''}|${zenOn ? 'zen' : ''}`;
  useEffect(() => {
    const types = soundKey.split('|').filter(Boolean).flatMap((s) => s.split(','));
    if (!types.length) return undefined;
    setAmbience(types, { period: levelPeriod });
    return undefined;
  }, [soundKey, levelPeriod]);

  return (
    <AppShell>
      <main className="relative min-h-0 flex-1">
        {TABS.map((t) => {
          const Screen = SCREENS[t];
          const active = tab === t && !sub;
          return (
            <div key={t} className={`h-full ${active ? '' : 'hidden'}`}>
              <Screen active={active} />
            </div>
          );
        })}
        {sub === 'reader' && (
          <div className="h-full">
            <ReaderScreen id={param} />
          </div>
        )}
        {sub === 'gild' && (
          <div className="h-full">
            <GildScreen />
          </div>
        )}
        {sub === 'sweep' && (
          <div className="h-full">
            <SweepScreen />
          </div>
        )}
      </main>
      {tuVien ? (
        <TuVienNav onPlus={() => setSheet('tuvien')} onBell={() => setSheet('notices')} onUser={() => setSheet('account')} />
      ) : (
        <BottomNav active={nav} replace={!!sub} />
      )}
      <ToastHost />
      <div id="app-overlay" className="pointer-events-none absolute inset-0 z-[55]" />
      <TuVienSheet open={sheet === 'tuvien'} onClose={() => setSheet(null)} />
      <AccountSheet open={sheet === 'account'} onClose={() => setSheet(null)} />
      <NoticesSheet open={sheet === 'notices'} onClose={() => setSheet(null)} />
      <Splash />
    </AppShell>
  );
}
