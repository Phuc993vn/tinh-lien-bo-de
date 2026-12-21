// Định tuyến bằng hash để nút Back của Android và nút quay lại của trình duyệt hoạt động tự nhiên.
import { useSyncExternalStore } from 'react';

export const TABS = ['home', 'nianfo', 'meditation', 'sutra', 'calendar'];

const subscribe = (cb) => {
  window.addEventListener('hashchange', cb);
  return () => window.removeEventListener('hashchange', cb);
};

/** Trả về { name, param } – ví dụ '#/sutra/read/tam-tinh' → { name: 'sutra', param: 'read/tam-tinh' } */
export function useRoute() {
  const hash = useSyncExternalStore(subscribe, () => window.location.hash, () => '');
  const clean = hash.replace(/^#\/?/, '');
  const slash = clean.indexOf('/');
  const name = slash === -1 ? clean : clean.slice(0, slash);
  const param = slash === -1 ? '' : clean.slice(slash + 1);
  return { name: name || 'home', param };
}

export function go(path, { replace = false } = {}) {
  const target = `#/${String(path).replace(/^#?\/?/, '')}`;
  if (window.location.hash === target) return;
  if (replace) window.location.replace(target);
  else window.location.hash = target;
}

export function back(fallback = 'home') {
  if (window.history.length > 1) window.history.back();
  else go(fallback, { replace: true });
}
