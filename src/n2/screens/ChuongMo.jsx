// CHUÔNG MÕ (port của lib/screens/bell.dart): thanh chuyển đổi Chuông | Mõ dạng pill, vùng chạm lớn
// chuông đồng / mõ gỗ với 3 vòng sóng đồng tâm mờ dần, đếm "Đã thỉnh X lần hôm nay".
// Âm chuông / mõ do app tự tổng hợp (lib/audio.js) thay cho file âm thanh của bản N2.
import { useEffect, useRef, useState } from 'react';
import { useN2, Haptic } from '../ds';
import { usePalette, alpha } from '../palette';
import { useSettings, useEconomy } from '../data';
import { SubviewBar, SOFT_SHADOW } from '../ui';
import { ThemeIllus } from '../illus';
import { back } from '../../lib/router';
import { countBellStrike } from '../../lib/economy';
import { playBell, playMokugyo } from '../../lib/audio';

const RIPPLE_MS = 900;
const BUMP_MS = 260;

export default function ChuongMo() {
  const n2 = useN2();
  const pal = usePalette();
  const ui = useSettings();
  const eco = useEconomy();
  const [isBell, setIsBell] = useState(true);
  const [ripple, setRipple] = useState(null); // { t0 }
  const [now, setNow] = useState(0);
  const bump = useRef(0);
  const [bumpKey, setBumpKey] = useState(0);

  useEffect(() => {
    if (!ripple) return undefined;
    let raf = 0;
    const tick = (t) => {
      setNow(t);
      if (t - ripple.t0 < RIPPLE_MS) raf = requestAnimationFrame(tick);
      else setRipple(null);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [ripple]);

  const strike = () => {
    Haptic.light();
    setRipple({ t0: performance.now() });
    setBumpKey((k) => k + 1);
    if (ui.sound) {
      if (isBell) playBell(0.7, 392);
      else playMokugyo(0.9);
    }
    countBellStrike();
  };

  const t = ripple ? (now - ripple.t0) / RIPPLE_MS : 0;
  const rings = [0, 1, 2].map((i) => {
    const start = i * 0.18;
    const local = Math.max(0, Math.min(1, (t - start) / (1 - start)));
    return { r: 105 + 14 + local * 38 + i * 7, a: (1 - local) * 0.45, on: local > 0 && t > 0 };
  });

  const seg = (label, selected, onTap) => (
    <button
      type="button"
      onClick={() => {
        Haptic.selection();
        onTap();
      }}
      style={{
        flex: 1,
        padding: '9px 0',
        borderRadius: 999,
        backgroundColor: selected ? pal.surface : 'transparent',
        boxShadow: selected ? SOFT_SHADOW : 'none',
        transition: 'background-color .22s, box-shadow .22s',
        textAlign: 'center',
      }}
    >
      <span style={{ fontSize: 13, fontWeight: selected ? 800 : 600, color: selected ? pal.primaryDark : pal.textSecondary }}>{label}</span>
    </button>
  );

  return (
    <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', paddingTop: n2.top, paddingBottom: n2.bottom, paddingLeft: 16, paddingRight: 16, boxSizing: 'border-box' }}>
      <div style={{ paddingTop: 8, paddingBottom: 16, display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0 }}>
        <SubviewBar title="Chuông mõ" onBack={() => back()} />
        <div style={{ height: 16 }} />

        {/* Thanh chuyển đổi Chuông | Mõ dạng pill (nền track) */}
        <div style={{ padding: 4, backgroundColor: pal.surfaceElevated, borderRadius: 999, border: `1px solid ${pal.border}`, display: 'flex', flexDirection: 'row' }}>
          {seg('Chuông', isBell, () => setIsBell(true))}
          {seg('Mõ', !isBell, () => setIsBell(false))}
        </div>
        <div style={{ height: 26 }} />

        {/* Vùng chạm lớn: chuông đồng / mõ gỗ trên nền hào quang */}
        <button type="button" onClick={strike} aria-label={isBell ? 'Thỉnh chuông' : 'Gõ mõ'} style={{ width: 300, height: 300, alignSelf: 'center', position: 'relative', padding: 0, background: 'none' }}>
          <svg width={300} height={300} viewBox="0 0 300 300" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }} aria-hidden="true">
            {rings.map((r, i) => r.on && <circle key={i} cx={150} cy={150} r={r.r} fill="none" stroke={pal.primary} strokeOpacity={r.a} strokeWidth={2.2} />)}
          </svg>
          {/* Nhún nhẹ chuông/mõ khi thỉnh */}
          <div
            key={bumpKey}
            style={{
              position: 'absolute',
              left: 45,
              top: 45,
              width: 210,
              height: 210,
              borderRadius: '50%',
              background: `radial-gradient(circle at 50% 50%, ${pal.halo} 0%, ${pal.haloEnd} 90%)`,
              border: `1px solid ${pal.border}`,
              boxShadow: SOFT_SHADOW,
              boxSizing: 'border-box',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              animation: bumpKey ? `n2-strike-bump ${BUMP_MS}ms ease-out 1` : 'none',
            }}
          >
            <ThemeIllus subject={isBell ? 'bell' : 'woodfish'} h={118} />
            <div style={{ height: 8 }} />
            <span style={{ fontSize: 12.5, fontWeight: 700, color: pal.primaryDark }}>{isBell ? 'Chạm để thỉnh chuông' : 'Chạm để gõ mõ'}</span>
          </div>
        </button>
        <div style={{ height: 26 }} />
        <div style={{ fontSize: 24, fontWeight: 800, textAlign: 'center', color: pal.primaryDark }}>Đã thỉnh {eco.bellCount} lần hôm nay</div>
        <div style={{ height: 6 }} />
        <div style={{ fontSize: 11, textAlign: 'center', color: pal.textSecondary }}>Mục tiêu 50 tiếng · Chuông Mõ</div>
        <div style={{ flex: 1 }} />
        <div style={{ alignSelf: 'center', padding: '8px 14px', backgroundColor: pal.surface, borderRadius: 999, border: `1px solid ${pal.border}`, boxShadow: SOFT_SHADOW }}>
          <span style={{ fontSize: 10.5, color: pal.textSecondary }}>Thỉnh đủ 10 tiếng để hoàn thành nhiệm vụ Chuông mõ hôm nay</span>
        </div>
      </div>
    </div>
  );
}
