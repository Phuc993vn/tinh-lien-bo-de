// Thông báo ngắn (toast) trong khung ứng dụng.
import { useEffect, useState } from 'react';

let items = [];
let listeners = new Set();
let seq = 0;

export function toast(message, { duration = 2200, icon } = {}) {
  const id = ++seq;
  items = [...items, { id, message, icon }];
  listeners.forEach((l) => l());
  setTimeout(() => {
    items = items.filter((t) => t.id !== id);
    listeners.forEach((l) => l());
  }, duration);
}

export function ToastHost() {
  const [, force] = useState(0);
  useEffect(() => {
    const l = () => force((n) => n + 1);
    listeners.add(l);
    return () => listeners.delete(l);
  }, []);
  if (!items.length) return null;
  const last = items[items.length - 1];
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-28 z-[70] flex justify-center px-8">
      <div key={last.id} className="animate-rise-fade relative flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-medium text-[#FFF9EC] shadow-lift" style={{ background: 'color-mix(in oklab, var(--wood) 92%, #C8A252)' }}>
        {last.icon}
        <span className="whitespace-pre-line text-center">{last.message}</span>
      </div>
    </div>
  );
}
