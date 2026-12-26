// Khung ứng dụng: trên máy tính giả lập viền iPhone, trên điện thoại chiếm toàn màn hình.
import { useCallback, useEffect, useRef, useState } from 'react';
import { BatteryFull, Signal, Wifi } from 'lucide-react';
import { registerBack } from '../lib/back';
import { hideNativeSplash } from '../lib/nativeSplash';

function useFramed() {
  const [framed, setFramed] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 540px) and (min-height: 680px)');
    const upd = () => setFramed(mq.matches);
    upd();
    mq.addEventListener('change', upd);
    return () => mq.removeEventListener('change', upd);
  }, []);
  return framed;
}

function StatusBar() {
  return (
    <div className="flex h-[52px] shrink-0 items-end justify-between bg-paper px-8 pb-1.5 text-wood">
      <span className="w-[84px] text-[14px] font-semibold tabular">9:41</span>
      <div className="flex items-center gap-1.5">
        <Signal size={15} strokeWidth={2} />
        <Wifi size={15} strokeWidth={2} />
        <BatteryFull size={19} strokeWidth={1.8} />
      </div>
    </div>
  );
}

const VIDEO = `${import.meta.env.BASE_URL}video/mo-dau.mp4`;
const POSTER = `${import.meta.env.BASE_URL}video/mo-dau-poster.jpg`;
const LOGO = `${import.meta.env.BASE_URL}logo/splash.jpg`;

/**
 * Đoạn mở đầu khi vào app: chiếu video (public/video/mo-dau.mp4) rồi mờ dần vào giao diện.
 * - v2.5.2: video mang sẵn NHẠC NỀN KHỚP CẢNH (nhét thẳng vào track audio của mp4 nên sync tuyệt đối,
 *   không phụ thuộc JS): 0-2s nền sương + bát xa → ~3.0s tiếng giọt nước chạm mặt nước đúng lúc giọt rơi
 *   → gợn vọng 3.6/4.2s → pad dày + sparkle theo sen nở 3.5-7s → chuông chính ~6.9s lúc logo kết tụ
 *   → chuông nhẹ 8.15s lúc chữ hiện → lắng 9-10s. Bản gốc (audio cũ) dự phòng: assets/mo-dau-goc-khong-nhac-moi.mp4.
 * - v2.6.1: THỬ PHÁT CÓ TIẾNG TRÊN MỌI NỀN TẢNG trước (APK: Capacitor đã tắt yêu cầu chạm
 *   setMediaPlaybackRequiresUserGesture(false) nên phát tiếng ngay). Nếu trình duyệt/WebView chặn
 *   (chính sách autoplay) → phát câm và CHẠM 1 LẦN = BẬT TIẾNG (chưa bỏ qua), chạm lần nữa mới bỏ qua;
 *   nhãn góc đổi thành "Chạm để bật tiếng".
 * - Trong lúc chờ video tải: hiện logo trên nền đen.
 * - Nút Back của Android luôn bỏ qua. Nếu video không phát được: về màn hình chào logo như cũ.
 */
export function Splash() {
  const videoRef = useRef(null);
  const abandoned = useRef(false);
  const [phase, setPhase] = useState('logo'); // logo → video → out → gone
  const [mutedHint, setMutedHint] = useState(false); // video đang chạy nhưng còn câm

  const finish = useCallback(() => {
    videoRef.current?.pause();
    setPhase((p) => (p === 'out' || p === 'gone' ? p : 'out'));
  }, []);

  // Chạm vào màn chiếu: nếu video còn câm (bị chặn tự phát tiếng) → chạm này BẬT TIẾNG;
  // đã có tiếng (hoặc chưa kịp phát) thì bỏ qua như cũ.
  const tapIntro = useCallback(() => {
    const v = videoRef.current;
    if (v && !v.paused && v.muted) {
      v.muted = false;
      v.volume = 1;
      setMutedHint(false);
      return;
    }
    finish();
  }, [finish]);

  useEffect(() => {
    if (phase !== 'out') return undefined;
    const t = setTimeout(() => setPhase('gone'), 750);
    return () => clearTimeout(t);
  }, [phase]);

  // Nút Back của Android khi đang chiếu → bỏ qua
  useEffect(() => registerBack(finish), [finish]);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return undefined;
    let alive = true;
    const fallback = () => {
      if (!alive || abandoned.current) return;
      abandoned.current = true;
      v.pause();
      hideNativeSplash();
      setPhase('logo');
      setTimeout(() => alive && finish(), 1500);
    };
    // Quá 4 giây mà vẫn chưa phát được thì không chờ nữa
    const guard = setTimeout(() => {
      if (v.paused) fallback();
    }, 4000);

    const play = async () => {
      // v2.6.1: thử phát CÓ TIẾNG trước trên mọi nền tảng — trong APK, Capacitor đã đặt
      // setMediaPlaybackRequiresUserGesture(false) nên được luôn; web/trình duyệt chặn
      // thì rơi xuống phát câm (người dùng chạm 1 lần để bật tiếng — xem tapIntro).
      v.muted = false;
      v.volume = 1;
      try {
        await v.play();
      } catch {
        v.muted = true;
        try {
          await v.play();
        } catch {
          fallback();
        }
      }
    };
    const onPlaying = () => {
      if (abandoned.current || !alive) return;
      clearTimeout(guard);
      hideNativeSplash();
      setMutedHint(v.muted);
      setPhase('video');
    };
    // nhãn góc luôn khớp trạng thái câm thật của video (kể cả khi bị thay từ ngoài)
    const onVolumeChange = () => setMutedHint(!!v.muted);
    const onEnded = () => finish();
    const onCanPlay = () => play();
    v.addEventListener('playing', onPlaying);
    v.addEventListener('ended', onEnded);
    v.addEventListener('error', fallback);
    v.addEventListener('canplay', onCanPlay);
    v.addEventListener('volumechange', onVolumeChange);
    if (v.readyState >= 3) play();
    return () => {
      alive = false;
      clearTimeout(guard);
      v.removeEventListener('playing', onPlaying);
      v.removeEventListener('ended', onEnded);
      v.removeEventListener('error', fallback);
      v.removeEventListener('canplay', onCanPlay);
      v.removeEventListener('volumechange', onVolumeChange);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (phase === 'gone') return null;
  return (
    <div
      className="absolute inset-0 z-[90] overflow-hidden bg-[#070605] transition-opacity duration-700"
      style={{ opacity: phase === 'out' ? 0 : 1 }}
      role="button"
      tabIndex={-1}
      aria-label={mutedHint ? 'Video mở đầu – chạm để bật tiếng' : 'Video mở đầu – chạm để bỏ qua'}
      onClick={tapIntro}
    >
      {/* nền mờ lấy từ khung hình đầu */}
      <img src={POSTER} alt="" draggable={false} className="pointer-events-none absolute inset-0 h-full w-full scale-125 object-cover blur-3xl brightness-[0.42]" />
      {/* logo hiện trong lúc chờ video */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center transition-opacity duration-500" style={{ opacity: phase === 'logo' ? 1 : 0 }}>
        <img src={LOGO} alt="" draggable={false} className="w-full max-w-[520px] select-none object-contain" />
      </div>
      <video
        ref={videoRef}
        src={VIDEO}
        poster={POSTER}
        playsInline
        preload="auto"
        className="pointer-events-none absolute inset-x-0 top-1/2 w-full -translate-y-1/2 transition-opacity duration-500"
        style={{ opacity: phase === 'video' ? 1 : 0 }}
      />
      {phase === 'video' && (
        <span className="absolute bottom-[calc(26px+env(safe-area-inset-bottom,0px))] right-[18px] rounded-full bg-black/40 px-4 py-[7px] text-[13px] font-medium leading-none text-white/90">
          {mutedHint ? 'Chạm để bật tiếng' : 'Bỏ qua'}
        </span>
      )}
    </div>
  );
}

/** Các ảnh minh họa nhỏ dùng ở màn sau – tải sẵn trong lúc chiếu video mở đầu. */
const PRELOAD = ['nav_m1_lotus_on', 'nav_m1_home_off', 'nav_m1_book_on', 'nav_m1_book_off', 'nav_m1_buddha_on', 'nav_m1_buddha_off', 'nav_m1_user_off', 'nav_m2_lotus_on', 'nav_m2_lotus_off', 'nav_m2_book_on', 'nav_m2_book_off', 'nav_m2_lotus2_on', 'nav_m2_lotus2_off', 'nav_m2_user_off', 'nav_m3_home_on', 'nav_m3_home_off', 'nav_m3_cal_on', 'nav_m3_cal_off', 'nav_m3_buddha_on', 'nav_m3_buddha_off', 'nav_m3_group_off', 'nav_m3_user_off', 'm3_mala', 'm1_leaf', 'banyan_real', 'gen/g_m1_bud'];

function usePrefetchScenes() {
  useEffect(() => {
    const base = import.meta.env.BASE_URL;
    const load = () => {
      for (const name of PRELOAD) {
        const im = new Image();
        im.decoding = 'async';
        im.src = `${base}n2/illus/${name}.webp`;
      }
    };
    if (typeof window.requestIdleCallback === 'function') {
      const id = window.requestIdleCallback(load, { timeout: 4000 });
      return () => window.cancelIdleCallback?.(id);
    }
    const t = setTimeout(load, 2500);
    return () => clearTimeout(t);
  }, []);
}

export default function AppShell({ children }) {
  const framed = useFramed();
  usePrefetchScenes();
  // Khoảng an toàn trên/dưới do bộ giao diện N2 tự chừa (useN2().top / .bottom) nên khung không thêm padding.
  if (!framed) {
    return (
      <div className="relative flex h-[100dvh] w-full flex-col overflow-hidden bg-paper">
        {children}
      </div>
    );
  }
  return (
    <div className="flex h-full items-center justify-center p-4">
      <div
        className="relative flex h-[min(882px,calc(100vh-32px))] w-[406px] flex-col overflow-hidden rounded-[52px] bg-paper shadow-[0_2px_0_1px_#4a4a4a_inset,0_40px_90px_-10px_rgba(70,45,20,0.5)] ring-[11px] ring-[#17140f]"
      >
        {/* Dynamic island */}
        <div className="absolute left-1/2 top-[12px] z-[95] h-[27px] w-[104px] -translate-x-1/2 rounded-full bg-[#0b0a08]" />
        <StatusBar />
        <div className="relative flex min-h-0 flex-1 flex-col bg-paper">{children}</div>
        <div className="flex h-[24px] shrink-0 items-center justify-center bg-card">
          <span className="h-[5px] w-[130px] rounded-full bg-wood/80" />
        </div>
      </div>
    </div>
  );
}
