// MÀN CÂY ĐA (port của lib/screens/cay_da.dart): cây đa THẬT to giữa màn hình + N lá vàng nằm quanh
// gốc + nút "Quét lá" vàng → lá bay đi + nhận lá vào ví.
// Riêng của app này: mỗi lá quét được có tỉ lệ nhặt thêm một lá vàng tâm thành (xem lib/economy.js).
import { useEffect, useRef, useState } from 'react';
import { useN2 } from '../ds';
import { usePalette } from '../palette';
import { useEconomy } from '../data';
import { sweepLeaves } from '../../lib/economy';
import { back } from '../../lib/router';
import { Illus } from '../illus';
import { BanyanPhoto, SweepButton } from '../banyan';

const FLY_MS = 1400;

export default function CayDa() {
  const n2 = useN2();
  const s = n2.s;
  const pal = usePalette();
  const eco = useEconomy();
  const [flying, setFlying] = useState(null); // { leaves, t0 }
  const [now, setNow] = useState(0);
  const [notice, setNotice] = useState('');
  const timer = useRef(0);

  const lying = eco.swept ? 0 : eco.fallen;

  useEffect(() => {
    if (!flying) return undefined;
    let raf = 0;
    const tick = (t) => {
      setNow(t);
      if (t - flying.t0 < FLY_MS) raf = requestAnimationFrame(tick);
      else setFlying(null);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [flying]);

  const say = (msg) => {
    clearTimeout(timer.current);
    setNotice(msg);
    timer.current = setTimeout(() => setNotice(''), 3000);
  };
  useEffect(() => () => clearTimeout(timer.current), []);

  const sweep = () => {
    if (eco.swept || eco.fallen === 0) {
      say(eco.swept ? 'Đã quét hết lá hôm nay' : 'Chưa có lá rơi dưới Cây Đa');
      return;
    }
    // lá bay ngang ra xa + rơi nhẹ rồi mờ dần
    const rnd = mulberry32(7 + eco.fallen);
    setFlying({
      t0: performance.now(),
      leaves: Array.from({ length: Math.min(eco.fallen, 6) }, (_, i) => ({
        x: 40 + rnd() * 250,
        y: 210 + rnd() * 70,
        dx: (rnd() - 0.3) * 160,
        dy: -60 - rnd() * 90,
        rot: (rnd() - 0.5) * 2.4,
        size: 17 + rnd() * 7,
        delay: i * 0.09,
      })),
    });
    const r = sweepLeaves();
    say(`Quét được ${r.picked} lá vàng — đã cộng vào ví${r.bonus ? ` (nhặt thêm ${r.bonus} lá vàng tâm thành)` : ''}`);
  };

  const t = flying ? (now - flying.t0) / FLY_MS : 1;

  return (
    <div style={{ flex: 1, minHeight: 0, position: 'relative', display: 'flex', flexDirection: 'column', overflow: 'hidden', background: `linear-gradient(180deg, ${pal.halo} 0%, ${pal.bg} 100%)` }}>
      <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: n2.top + 6 * s, paddingLeft: 14 * s, paddingRight: 14 * s }}>
        {/* thanh đầu */}
        <div style={{ alignSelf: 'stretch', display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
          <button
            type="button"
            onClick={() => back()}
            aria-label="Quay lại"
            style={{ width: 40 * s, height: 40 * s, borderRadius: 13 * s, backgroundColor: pal.surface, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}
          >
            <svg viewBox="0 0 24 24" width={15 * s} height={15 * s} fill={pal.primaryDark} aria-hidden="true">
              <path d="M12.7 5.3a1 1 0 0 0-1.41 0l-6 6a1 1 0 0 0 0 1.41l6 6a1 1 0 0 0 1.41-1.41L7.41 12l5.29-5.29a1 1 0 0 0 0-1.41z" />
            </svg>
          </button>
          <span style={{ marginLeft: 12 * s, fontSize: 21 * s, fontWeight: 800, color: pal.textPrimary }}>Cây Đa</span>
          <div style={{ flex: 1 }} />
          {/* ví lá */}
          <div style={{ padding: `${6 * s}px ${12 * s}px`, backgroundColor: pal.primaryTint, borderRadius: 999, display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
            <Illus name="m1_leaf" w={13} h={16} />
            <span style={{ marginLeft: 5 * s, fontSize: 12.5 * s, fontWeight: 700, color: pal.primaryDark }}>{eco.wallet} lá</span>
          </div>
        </div>

        {/* cây đa lớn */}
        <div style={{ height: 18 * s }} />
        <div style={{ fontSize: 15 * s, fontWeight: 700, color: eco.swept ? pal.textSecondary : pal.primaryDark }}>{eco.swept ? 'Đã quét hết lá hôm nay' : `${eco.fallen} lá đã rơi dưới gốc`}</div>
        <div style={{ height: 14 * s }} />
        <div
          style={{
            width: 330 * s,
            height: 300 * s,
            backgroundColor: pal.surface,
            borderRadius: 26 * s,
            border: `1px solid ${pal.border}`,
            boxShadow: '0 6px 18px rgba(15,23,42,0.08)',
            overflow: 'hidden',
            position: 'relative',
            boxSizing: 'border-box',
          }}
        >
          <div style={{ position: 'absolute', left: 0, right: 0, top: 10 * s, bottom: 0 }}>
            <BanyanPhoto width={330} height={290} leaves={lying} leafScale={1.5} />
          </div>
          {/* lá bay khi quét */}
          {flying &&
            flying.leaves.map((l, i) => {
              const lt = Math.max(0, Math.min(1, (t - l.delay) / (1 - l.delay)));
              return (
                <div
                  key={i}
                  style={{
                    position: 'absolute',
                    left: (l.x + l.dx * lt) * s,
                    top: (l.y + l.dy * lt) * s,
                    transform: `rotate(${l.rot * lt}rad)`,
                    opacity: Math.max(0, 1 - lt),
                    pointerEvents: 'none',
                  }}
                >
                  <Illus name="m1_leaf" w={l.size} h={l.size * 1.17} />
                </div>
              );
            })}
        </div>
        <div style={{ height: 20 * s }} />
        <SweepButton onTap={sweep} height={46} label="Quét lá" />
        <div style={{ height: 12 * s }} />
        <div style={{ fontSize: 12.5 * s, color: pal.textSecondary, textAlign: 'center' }}>Quét lá mỗi ngày để nhặt lá vàng dát tôn tượng</div>
        <div style={{ height: 10 * s }} />
        {/* thông báo nổi (không che nút) */}
        <div style={{ fontSize: 13 * s, fontWeight: 700, color: pal.primaryDark, textAlign: 'center', opacity: notice ? 1 : 0, transition: 'opacity .2s', minHeight: 18 * s }}>{notice}</div>
      </div>
    </div>
  );
}

/** Hàm ngẫu nhiên có hạt giống (để hiệu ứng lá bay ổn định). */
export function mulberry32(a) {
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
