// TAB 2 — TU TẬP (mẫu 3, port của lib/m3/tutap.dart): chuỗi 108 hạt bồ đề chạm để niệm
// (dùng useBeads()/beadTap() của app: +1 hạt, tròn vòng 108 hoàn thành nhiệm vụ tràng hạt),
// tiếng gõ mõ theo cài đặt âm thanh, nhún nhẹ mỗi lần chạm, đặt lại vòng; thẻ Chuông & Mõ /
// Nhạc thiền / Thiền định; phía dưới là Tìm chùa, Kinh sách, Lịch âm và thống kê hạt.
import { Fragment, useEffect, useRef, useState } from 'react';
import { go } from '../../lib/router';
import { addLeavesToWallet } from '../../lib/economy';
import { beadTap, resetBeadsToday, useBeads, useSettings } from '../data';
import { playMokugyo, playBell } from '../../lib/audio';
import { useShell } from '../shell';
import { Illus } from '../illus';
import { MIcon } from '../icons';
import { Haptic } from '../ds';
import { M3C, m3Shadow, clamp, useM3, Tap, M3Card, M3IconBox, M3SectionTitle, toast, m3Confirm } from './parts';
import { showPending } from '../pending';

const TOTAL = 108;
const PULSE_MS = 420;

export default function TuTap() {
  const { top, bottom } = useShell();
  const { n2, s, m3, m3y, dx, t } = useM3();
  const beads = useBeads();
  const settings = useSettings();
  const sound = settings.sound !== false;
  const [scale, setScale] = useState(1);
  const pulseT0 = useRef(0);
  const raf = useRef(0);

  // Vòng hạt nhún nhẹ (1 → 1.035 → 1 trong 840ms) mỗi lần chạm.
  const pulse = () => {
    pulseT0.current = performance.now();
    cancelAnimationFrame(raf.current);
    const tick = (now) => {
      const el = now - pulseT0.current;
      if (el >= PULSE_MS * 2) {
        setScale(1);
        return;
      }
      const u = el < PULSE_MS ? el / PULSE_MS : 1 - (el - PULSE_MS) / PULSE_MS;
      const e = 1 - Math.pow(1 - u, 3); // easeOutCubic
      setScale(1 + 0.035 * e);
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
  };
  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  const count = beads.round; // hạt của vòng hiện tại (0..107)
  const pct = clamp(count / TOTAL, 0, 1);

  // ── Chạm vòng tràng hạt: +1 hạt, rung nhẹ, gõ mõ ──
  const onBeadTap = () => {
    if (count >= TOTAL) return;
    Haptic.light();
    if (sound) playMokugyo();
    pulse();
    const r = beadTap();
    if (r.completed) {
      // Đủ 108 hạt: +5 lá vàng (đúng lib/m3/tutap.dart), hoàn thành nhiệm vụ, mở vòng mới.
      addLeavesToWallet(5);
      if (sound) playBell(0.5);
      toast(n2, 'Hoàn thành vòng Tràng Hạt 108 · +5 lá vàng');
    }
  };

  // ── Đặt lại vòng tràng hạt hôm nay (giữ tổng tích lũy) ──
  const confirmReset = async () => {
    Haptic.selection();
    const ok = await m3Confirm(n2, {
      title: 'Đặt lại vòng tràng hạt hôm nay?',
      body: 'Số hạt đã niệm hôm nay sẽ về 0.\nTổng số hạt tích lũy vẫn được giữ nguyên.',
      cancel: 'Giữ nguyên',
      ok: 'Đặt lại',
    });
    if (!ok) return;
    resetBeadsToday();
  };

  const textW = (size, color, weight, ls = 0) => t(size, { color, weight, height: 1.265, letterSpacing: ls, maxLines: 1, overflow: 'ellipsis' });

  // ── Vòng tràng hạt + tâm tiến độ + nút chạm ──
  // Vòng hạt trong mockup trải 69..444 × 230..611 (376×382px, tâm (257,421)); khối chừa mép an toàn 4px.
  const m = 4;
  const ox = 69 - m;
  const oy = 230 - m;
  const stageW = m3(376 + 2 * m);
  const stageH = m3(382 + 2 * m);
  const ringR = m3(56);
  const stroke = m3(8.5);
  const ringSize = ringR * 2;
  const ringRad = (ringSize - stroke) / 2;
  const circ = 2 * Math.PI * ringRad;
  const tiles = [
    { t: 'Tìm chùa gần đây', sub: 'Bản đồ chùa quanh bạn · chỉ đường', i: 'temple', c: '#F6927A', go: () => showPending('Tìm chùa') },
    { t: 'Kinh sách', sub: 'Kho kinh · nghe đọc · lưu vị trí', i: 'sutra', c: '#F7A460', go: () => go('kinhlist') },
    { t: 'Lịch âm', sub: 'Ngày lễ · ngày trai tấn', i: 'moon', c: '#EBB54B', go: () => go('lich') },
  ];

  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', backgroundColor: M3C.bg }}>
      <div className="n2-scroll" style={{ flex: 1, minHeight: 0, overflowY: 'auto', overflowX: 'hidden', paddingTop: top, paddingBottom: bottom }}>
        {/* ═══ Phần nhìn thấy trong mockup (toạ độ px) ═══ */}
        <div style={{ position: 'relative', height: m3y(1007) }}>
          <div style={{ position: 'absolute', left: m3(26), top: m3y(110) - dx(20), ...textW(20, M3C.ink, 700) }}>Tu tập</div>
          <div style={{ position: 'absolute', left: m3(27), top: m3y(140) - dx(14), ...textW(14, M3C.inkSub, 400) }}>Nuôi dưỡng tâm từ bi • 108 hạt bồ đề</div>
          <div style={{ position: 'absolute', left: m3(26), top: m3y(204.5) - dx(16.5), ...textW(16.5, M3C.ink, 700) }}>Chuỗi 108 hạt</div>

          <Tap onTap={onBeadTap} aria-label="Chạm để niệm" style={{ position: 'absolute', left: m3(69), top: m3y(230), width: stageW, height: stageH }}>
            {/* Vòng hạt (nhún nhẹ mỗi lần chạm) */}
            <div style={{ position: 'absolute', left: m3(m), top: m3(m), width: m3(376), height: m3(382), transform: `scale(${scale})`, transformOrigin: 'center' }}>
              <Illus name="m3_mala" style={{ position: 'absolute', left: 0, top: 0 }} />
            </div>
            {/* Vòng tròn tiến độ mảnh */}
            <svg width={ringSize} height={ringSize} viewBox={`0 0 ${ringSize} ${ringSize}`} style={{ position: 'absolute', left: m3(257 - ox) - ringR, top: m3(356.5 - oy) - ringR, pointerEvents: 'none' }} aria-hidden="true">
              <circle cx={ringSize / 2} cy={ringSize / 2} r={ringRad} fill="none" stroke={M3C.ringTrack} strokeWidth={stroke} />
              {pct > 0 && (
                <circle cx={ringSize / 2} cy={ringSize / 2} r={ringRad} fill="none" stroke={M3C.ringArc} strokeWidth={stroke} strokeLinecap="round" strokeDasharray={circ} strokeDashoffset={circ * (1 - pct)} transform={`rotate(-90 ${ringSize / 2} ${ringSize / 2})`} />
              )}
            </svg>
            <div style={{ position: 'absolute', left: 0, right: 0, top: m3(344.5 - oy) - 0.63 * dx(27), ...textW(27, M3C.ink, 700, -1), textAlign: 'center' }}>{count}</div>
            <div style={{ position: 'absolute', left: 0, right: 0, top: m3(378.5 - oy) - 0.63 * dx(16), ...textW(16, M3C.inkMuted, 400), textAlign: 'center' }}>/{TOTAL}</div>
            <div style={{ position: 'absolute', left: 0, right: 0, top: m3(452 - oy) - dx(20), ...textW(20, M3C.ink, 700, -0.3), textAlign: 'center' }}>{beads.name || 'Nam Mô A Di Đà Phật'}</div>
            <div style={{ position: 'absolute', left: m3(172 - ox), top: m3(477 - oy), width: m3(170), height: m3(45), backgroundColor: M3C.tapBtnBg, borderRadius: 999, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={textW(14.5, M3C.inkBrown, 500)}>Chạm để niệm</span>
            </div>
          </Tap>

          {/* Chuông & Mõ · Nhạc thiền */}
          <div style={{ position: 'absolute', left: m3(25), top: m3y(646), display: 'flex', flexDirection: 'row', alignItems: 'flex-start' }}>
            <Tap onTap={() => go('chuong')} haptic style={{ position: 'relative', width: m3(224), height: m3(220), backgroundColor: M3C.card, borderRadius: m3(20), boxShadow: m3Shadow, overflow: 'hidden', flexShrink: 0 }}>
              <Illus name="m3_bellcard" style={{ position: 'absolute', left: m3(11), top: -m3(4) }} />
              <div style={{ position: 'absolute', left: m3(23), top: m3(166) - dx(17.5), ...textW(17.5, M3C.ink, 700) }}>Chuông & Mõ</div>
              <div style={{ position: 'absolute', left: m3(23), top: m3(196) - dx(14), ...textW(14, M3C.inkCardSub, 400) }}>Nhịp gõ an yên</div>
            </Tap>
            <div style={{ width: m3(16) }} />
            <Tap onTap={() => go('thien')} haptic style={{ position: 'relative', width: m3(224), height: m3(220), backgroundColor: M3C.card, borderRadius: m3(20), boxShadow: m3Shadow, overflow: 'hidden', flexShrink: 0 }}>
              <Illus name="m3_headset" style={{ position: 'absolute', left: m3(9), top: m3(2) }} />
              <Illus name="m3_wave" style={{ position: 'absolute', left: m3(127), top: m3(32) }} />
              <div style={{ position: 'absolute', left: m3(24), top: m3(166) - dx(17.5), ...textW(17.5, M3C.ink, 700) }}>Nhạc thiền</div>
              <div style={{ position: 'absolute', left: m3(24), top: m3(196) - dx(14), ...textW(14, M3C.inkCardSub, 400) }}>Âm thanh tĩnh lặng</div>
            </Tap>
          </div>

          {/* Thiền định */}
          <Tap onTap={() => go('thien')} haptic style={{ position: 'absolute', left: m3(25), top: m3y(883), width: m3(465), height: m3(124), backgroundColor: M3C.card, borderRadius: m3(20), boxShadow: m3Shadow, overflow: 'hidden' }}>
            <Illus name="m3_meditator" style={{ position: 'absolute', left: m3(315), top: -m3(4) }} />
            <div style={{ position: 'absolute', left: m3(23), top: m3(57) - dx(17.5), ...textW(17.5, M3C.ink, 700) }}>Thiền định</div>
            <div style={{ position: 'absolute', left: m3(23), top: m3(84) - dx(14), ...textW(14, M3C.inkCardSub, 400) }}>Hẹn giờ & Tĩnh tâm</div>
          </Tap>
        </div>

        {/* ═══ Phần bổ sung (cuộn xuống mới thấy) ═══ */}
        <div style={{ padding: `${m3(18)}px ${m3(25)}px ${m3(16)}px`, display: 'flex', flexDirection: 'column', alignItems: 'stretch' }}>
          <M3SectionTitle title="Thực hành khác" />
          <div style={{ height: m3(14) }} />
          {tiles.map((tb) => (
            <Fragment key={tb.t}>
              <M3Card onTap={tb.go} radius={18} padding={`${dx(12)}px ${dx(14)}px`}>
                <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
                  <M3IconBox illus={tb.i} bg={tb.c} sizePx={46} />
                  <div style={{ width: 12 * s }} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={textW(15.5, M3C.ink, 700)}>{tb.t}</div>
                    <div style={{ height: 2 * s }} />
                    <div style={textW(12.5, M3C.inkBody, 400)}>{tb.sub}</div>
                  </div>
                  <MIcon name="chevron_right" size={22 * s} color={M3C.chevron} />
                </div>
              </M3Card>
              <div style={{ height: m3(12) }} />
            </Fragment>
          ))}

          {/* Thống kê hạt + đặt lại vòng */}
          <M3Card radius={18} padding={dx(14)}>
            <div style={textW(13.5, M3C.inkSub, 600)}>Hôm nay: {beads.today} hạt · Tổng: {beads.total} hạt</div>
            {beads.rounds > 0 && (
              <>
                <div style={{ height: 3 * s }} />
                <div style={textW(12.5, M3C.inkGold, 600)}>Đã xong {beads.rounds} vòng 108 hôm nay</div>
              </>
            )}
            <div style={{ height: 10 * s }} />
            <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
              <div style={{ flex: 1, ...t(11.5, { color: M3C.inkBody, height: 1.265 }) }}>Mỗi hạt +1 · đủ 108 hạt nhận +5 lá vàng</div>
              <div style={{ width: 8 * s }} />
              <Tap onTap={confirmReset} style={{ padding: `${dx(7)}px ${dx(12)}px`, borderRadius: 999, border: `${dx(1.5)}px solid ${M3C.outlineLine}`, backgroundColor: M3C.card, display: 'inline-flex', flexDirection: 'row', alignItems: 'center', flexShrink: 0 }}>
                <MIcon name="restart_alt" size={16 * s} color={M3C.inkBtnOutline} />
                <div style={{ width: 4 * s }} />
                <span style={textW(12.5, M3C.inkBtnOutline, 600)}>Đặt lại vòng</span>
              </Tap>
            </div>
          </M3Card>
        </div>
      </div>
    </div>
  );
}
