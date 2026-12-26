// Gốc của bộ giao diện N2: chọn bộ tab theo mẫu (ivory / jade / apricot), định tuyến các màn con,
// áp bảng màu, khởi chạy kinh tế lá mỗi ngày.
import { useEffect, useRef } from 'react';
import { Capacitor } from '@capacitor/core';
import { go, useRoute } from '../lib/router';
import { rollToday, store, useStore } from '../lib/store';
import { initDaily, addLeavesToWallet, completeQuest } from '../lib/economy';
import { PALETTES, palVars } from './palette';
import { SpecShell, specNavHeight } from './shell';
import { Haptic, useN2 } from './ds';
import { setSnackBottom, OverlayHost, snack } from './overlay';
import { setReaderRate } from '../lib/tts';
import { bootReminders } from '../lib/reminders';

// Mỗi mẫu có BỘ TAB RIÊNG theo đúng mockup:
//   M1: Trang chủ · Tu tập · Dát vàng · Cá nhân
//   M2: Trang chủ · Kinh sách · Dát vàng · Cá nhân
//   M3: Trang chủ · Tu tập · Dát vàng · Cá nhân (v2.2.0: bỏ tab Cộng đồng theo yêu cầu)
import M1Home from './m1/Home';
import M1TuTap from './m1/TuTap';
import M1Gilding from './m1/Gilding';
import M2Home from './m2/Home';
import M2Kinh from './m2/Kinh';
import M2Gilding from './m2/Gilding';
import M3Home from './m3/Home';
import M3TuTap from './m3/TuTap';
import M3Gilding from './m3/Gilding';
import CaNhan from './screens/CaNhan';
import NiemPhat from './screens/NiemPhat';
import ThienDinh from './screens/ThienDinh';
import KinhList from './screens/KinhList';
import KinhDetail from './screens/KinhDetail';
import NhacThien from './screens/NhacThien';
import NhatKy from './screens/NhatKy';
import LichAm from './screens/LichAm';
import ChuongMo from './screens/ChuongMo';
import Tuong from './screens/Tuong';
import Xem3D from './screens/Xem3D';
import DangHuong from './screens/DangHuong';
import ThanhTuu from './screens/ThanhTuu';
// Màn Cây Đa CŨ (Quét Lá Đa — mini-game chổi tre) giữ nguyên không đổi theo yêu cầu
import SweepScreen from '../screens/Sweep';
import { ToastHost } from '../lib/toast';

const TABS = {
  ivory: [
    { id: 'home', label: 'Trang chủ', iconOn: 'nav_m1_lotus_on', iconOff: 'nav_m1_home_off', Screen: M1Home },
    { id: 'tutap', label: 'Tu tập', iconOn: 'nav_m1_book_on', iconOff: 'nav_m1_book_off', Screen: M1TuTap },
    { id: 'gild', label: 'Dát vàng', iconOn: 'nav_m1_buddha_on', iconOff: 'nav_m1_buddha_off', Screen: M1Gilding },
    { id: 'canhan', label: 'Cá nhân', iconOn: 'nav_m1_user_off', tintOn: '#B39A66', Screen: CaNhan },
  ],
  jade: [
    { id: 'home', label: 'Trang chủ', iconOn: 'nav_m2_lotus_on', iconOff: 'nav_m2_lotus_off', Screen: M2Home },
    { id: 'kinh', label: 'Kinh sách', iconOn: 'nav_m2_book_on', iconOff: 'nav_m2_book_off', Screen: M2Kinh },
    { id: 'gild', label: 'Dát vàng', iconOn: 'nav_m2_lotus2_on', iconOff: 'nav_m2_lotus2_off', Screen: M2Gilding },
    { id: 'canhan', label: 'Cá nhân', iconOn: 'nav_m2_user_off', tintOn: '#0F766E', Screen: CaNhan },
  ],
  apricot: [
    { id: 'home', label: 'Trang chủ', iconOn: 'nav_m3_home_on', iconOff: 'nav_m3_home_off', Screen: M3Home },
    { id: 'tutap', label: 'Tu tập', iconOn: 'nav_m3_cal_on', iconOff: 'nav_m3_cal_off', Screen: M3TuTap },
    { id: 'gild', label: 'Dát vàng', iconOn: 'nav_m3_buddha_on', iconOff: 'nav_m3_buddha_off', Screen: M3Gilding },
    { id: 'canhan', label: 'Cá nhân', iconOn: 'nav_m3_user_off', tintOn: '#D9772B', Screen: CaNhan },
  ],
};

/**
 * Màn Cây Đa CŨ (Quét Lá Đa – mini-game) giữ nguyên 100% như bản 1.0: kéo chổi quét lá,
 * lá bay theo hướng quét, lá vàng tâm thành 25%, đồng hồ tĩnh tâm, nhạc thiền, mức độ,
 * Hoàn Thành Công Quả. Chỉ GẮN thêm vào kinh tế lá của bộ N2: mỗi lần hồi hương công đức
 * một phiên quét (sweep.sessions tăng) → cộng số lá rơi hôm nay vào ví, đánh dấu đã quét
 * trên thẻ Cây Đa ở Trang chủ, hoàn thành nhiệm vụ "Quét lá Cây Đa".
 */
function CayDaCu() {
  const n2 = useN2();
  const sessions = useStore((s) => s.sweep?.sessions || 0);
  const prevSessions = useRef(sessions);
  useEffect(() => {
    if (sessions > prevSessions.current) {
      const e = store.get().eco || {};
      if (!e.swept && (e.fallen || 0) > 0) {
        addLeavesToWallet(e.fallen);
        store.update('eco', { swept: true });
        completeQuest('q_quetla');
      }
    }
    prevSessions.current = sessions;
  }, [sessions]);
  return (
    <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', paddingTop: n2.top }}>
      <ToastHost />
      <SweepScreen />
    </div>
  );
}

/** Các màn con (đẩy lên che cả thanh điều hướng): route → component. 'kinh'/'xem3d' có tham số = id. */
const SUBS = { niemphat: NiemPhat, thien: ThienDinh, nhacthien: NhacThien, nhatky: NhatKy, kinhlist: KinhList, kinh: KinhDetail, lich: LichAm, cayda: CayDaCu, chuong: ChuongMo, tuong: Tuong, xem3d: Xem3D, danghuong: DangHuong, thanhtuu: ThanhTuu };

export const isTabRoute = (name) => name === 'home' || name === 'tutap' || name === 'kinh' || name === 'gild' || name === 'canhan';

/** Định tuyến: { sub, param } cho màn con, hoặc { tab } = chỉ số tab trong bộ tab của mẫu. */
export function parseRoute(route, tabIds) {
  // đọc một bài kinh: 'kinh/<id>'
  if (route.name === 'kinh' && route.param) return { sub: 'kinh', param: route.param, tab: 0, ok: true };
  if (route.name !== 'kinh' && SUBS[route.name]) return { sub: route.name, param: route.param, tab: 0, ok: true };
  const i = tabIds.indexOf(route.name);
  if (i >= 0 && !route.param) return { tab: i, ok: true };
  return { tab: 0, ok: false }; // route không thuộc bộ tab của mẫu này (vd 'kinh' ở mẫu apricot)
}

/** Vùng hiển thị một màn con: chiếm toàn khung, nền theo mẫu. */
export function SubScreen({ children }) {
  return (
    <div className="n2-anim-fade" style={{ position: 'absolute', inset: 0, zIndex: 30, display: 'flex', flexDirection: 'column', background: 'var(--n2-bg)', overflow: 'hidden' }}>
      {children}
    </div>
  );
}

export default function N2Root() {
  const route = useRoute();
  const key = useStore((s) => s.ui?.template || 'ivory');
  const haptic = useStore((s) => s.ui?.haptic ?? true);
  const pal = PALETTES[key] || PALETTES.ivory;
  const tabs = TABS[key] || TABS.ivory;
  const n2 = useN2();
  const { tab, sub, param, ok: routeOk } = parseRoute(route, tabs.map((t) => t.id));
  const Page = tabs[tab].Screen;
  const Sub = sub ? SUBS[sub] : null;

  // Sang ngày mới + điểm danh, Cây Đa rơi lá, nhiệm vụ ngày
  useEffect(() => {
    const daily = () => {
      rollToday();
      const notice = initDaily();
      if (notice) snack(notice);
    };
    bootReminders(); // v2.3.0: dựng lại lịch nhắc tu tập nếu đang bật (Android)
    daily();
    const onVis = () => {
      if (document.visibilityState === 'visible') daily();
    };
    document.addEventListener('visibilitychange', onVis);
    const t = setInterval(daily, 60000);
    return () => {
      document.removeEventListener('visibilitychange', onVis);
      clearInterval(t);
    };
  }, []);

  // Giọng đọc kinh theo cài đặt ở Cá nhân
  const ttsRate = useStore((s) => s.ui?.ttsRate);
  const ttsVoice = useStore((s) => s.ui?.ttsVoice);
  useEffect(() => {
    setReaderRate(ttsRate, ttsVoice);
  }, [ttsRate, ttsVoice]);

  // Đổi mẫu giao diện trong khi đang ở route không có trong mẫu mới (vd 'kinh' ở mẫu apricot) → về Trang chủ
  useEffect(() => {
    if (!routeOk) go('home', { replace: true });
  }, [routeOk]);

  useEffect(() => {
    Haptic.on = !!haptic;
  }, [haptic]);

  // Màu thanh trạng thái và màu khung ứng dụng trùng nền của mẫu đang chọn
  useEffect(() => {
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', pal.bg);
    document.documentElement.style.setProperty('--paper', pal.bg);
    document.documentElement.style.setProperty('--card', pal.surface);
    document.documentElement.style.setProperty('--paper-2', pal.surfaceElevated);
    document.documentElement.style.setProperty('--wood', pal.textPrimary);
    document.documentElement.style.setProperty('--gold', pal.primary);
    if (!Capacitor.isNativePlatform()) return;
    import('@capacitor/status-bar')
      .then(({ StatusBar, Style }) => {
        StatusBar.setStyle({ style: Style.Light });
        StatusBar.setBackgroundColor({ color: pal.bg });
      })
      .catch(() => {});
  }, [pal.bg]);

  useEffect(() => {
    setSnackBottom(specNavHeight(n2, key));
  }, [n2, key]);

  return (
    <div data-n2={key} style={{ flex: 1, minHeight: 0, position: 'relative', display: 'flex', flexDirection: 'column', background: pal.bg, ...palVars(pal) }}>
      <SpecShell tabs={tabs} index={tab} onTap={(i) => go(tabs[i].id)}>
        <Page />
      </SpecShell>
      {Sub && (
        <SubScreen>
          <Sub id={param} />
        </SubScreen>
      )}
      <OverlayHost />
    </div>
  );
}
