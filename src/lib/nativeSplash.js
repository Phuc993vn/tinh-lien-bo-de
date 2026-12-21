// Đóng màn hình chờ gốc của Android đúng lúc video mở đầu bắt đầu phát.
import { Capacitor } from '@capacitor/core';

let done = false;

/** Gọi nhiều lần cũng chỉ thực hiện một lần; trên web không làm gì. */
export function hideNativeSplash() {
  if (done || !Capacitor.isNativePlatform()) return;
  done = true;
  import('@capacitor/splash-screen')
    .then(({ SplashScreen }) => SplashScreen.hide())
    .catch(() => {});
}
