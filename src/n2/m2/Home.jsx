// MẪU 2 · s1 — TRANG CHỦ (Thanh Ngọc An Nhiên), port của lib/m2/home.dart:
// header avatar + ngày âm, thẻ hero gradient xanh ngọc + minh họa, 3 nút mint, thẻ "Theo dõi tinh tấn"
// 3 vòng %. Phần dưới (cuộn): Tiện ích tu tập, Cây Đa, Nhiệm vụ ngày.
import { useEffect, useMemo, useState } from 'react';
import { useN2, Haptic } from '../ds';
import { useShell } from '../shell';
import { go } from '../../lib/router';
import { toLunar } from '../../lib/lunar';
import { upcomingEvents } from '../../data/events';
import { initDaily } from '../../lib/economy';
import { useEconomy, useSettings, QUESTS } from '../data';
import { Illus } from '../illus';
import { sheet } from '../overlay';
import { showPending } from '../pending';
import { BanyanPhoto, SweepButton } from '../banyan';
import { MIcon } from '../icons';
import { M2C, M2Card, M2IconBox, M2H2, M2Ring, m2Percent, m2LunarLabel, m2Toast, kM2, useM2Text } from './parts';

const TRAI_DAYS = new Set([1, 8, 14, 15, 23, 29, 30]); // đồng bộ Lịch

/** Nút nền mint: minh họa + nhãn (Thiền định · Nghe pháp · Lịch âm). */
function QuickBtn({ illus, label, onTap }) {
  const n2 = useN2();
  const m = n2.m2;
  const t = useM2Text();
  return (
    <button
      type="button"
      onClick={() => {
        Haptic.light();
        onTap();
      }}
      className="n2-press"
      style={{ flex: 1, minWidth: 0, height: m(118), backgroundColor: M2C.mint, borderRadius: m(12), display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-start' }}
    >
      <div style={{ height: m(14) }} />
      <Illus name={illus} />
      <div style={{ height: m(16.4) }} />
      <span style={t(16, { weight: 600 })}>{label}</span>
    </button>
  );
}

/** Vòng % + nhãn (thẻ "Theo dõi tinh tấn"). */
function RingCol({ pct, label, onTap, align = 'center' }) {
  const n2 = useN2();
  const m = n2.m2;
  const t = useM2Text();
  return (
    <button
      type="button"
      onClick={() => {
        Haptic.light();
        onTap();
      }}
      style={{ display: 'flex', flexDirection: 'column', alignItems: align, padding: 0, minWidth: 0, flex: 1 }}
    >
      <M2Ring value={pct / 100} label={`${pct}%`} />
      <div style={{ height: m(14.5) }} />
      <span style={t(16, { color: '#1C1C1C', maxLines: 1, overflow: 'ellipsis' })}>{label}</span>
    </button>
  );
}

/** Ô tiện ích: thẻ trắng + ô icon mint + nhãn. */
function Tile({ illus, label, onTap }) {
  const n2 = useN2();
  const m = n2.m2;
  const t = useM2Text();
  return (
    <M2Card radiusPx={15} padding={12} onTap={onTap} style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
      <M2IconBox illus={illus} />
      <div style={{ height: m(10) }} />
      <span style={{ ...t(15, { weight: 600, maxLines: 1, overflow: 'ellipsis' }), maxWidth: '100%' }}>{label}</span>
    </M2Card>
  );
}

/** Thanh tiến độ nhiệm vụ (chạy từ 0 → giá trị trong 500ms như TweenAnimationBuilder). */
function QuestBar({ value }) {
  const n2 = useN2();
  const [w, setW] = useState(0);
  useEffect(() => {
    const id = requestAnimationFrame(() => setW(Math.max(0, Math.min(1, value))));
    return () => cancelAnimationFrame(id);
  }, [value]);
  return (
    <div style={{ alignSelf: 'stretch', height: n2.m2(5), backgroundColor: M2C.ringTrack, borderRadius: n2.m2(4), overflow: 'hidden' }}>
      <div style={{ width: `${w * 100}%`, height: '100%', backgroundColor: M2C.tealDeep, transition: 'width .5s' }} />
    </div>
  );
}

/** Danh sách nhiệm vụ hôm nay (bottom sheet, giữ logic cũ). */
function QuestSheet() {
  const n2 = useN2();
  const m = n2.m2;
  const t = useM2Text();
  const eco = useEconomy();
  return (
    <div style={{ padding: `0 ${m(18)}px ${n2.bottom}px` }}>
      <div style={{ height: m(10) }} />
      <div style={{ width: m(44), height: m(4), borderRadius: 999, backgroundColor: M2C.ringTrack, margin: '0 auto' }} />
      <div style={{ height: m(12) }} />
      <div style={{ ...t(22, { weight: 700 }), textAlign: 'center' }}>Nhiệm vụ hôm nay</div>
      <div style={{ ...t(14, { color: M2C.ink2 }), textAlign: 'center' }}>Ví lá vàng: {eco.wallet} lá</div>
      <div style={{ height: m(8) }} />
      {QUESTS.map((d) => {
        const done = !!eco.quests[d.id];
        return (
          <div key={d.id} style={{ minHeight: 64, display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
            <MIcon name={done ? 'check_circle' : 'radio_button_unchecked'} size={22} color={done ? M2C.ring : M2C.ringTrack} />
            <div style={{ flex: 1, minWidth: 0, marginLeft: 16 }}>
              <div style={t(16, { weight: done ? 500 : 400 })}>{d.title}</div>
              <div style={t(13, { color: M2C.ink2 })}>{d.desc}</div>
            </div>
            <div style={{ marginLeft: 16, flexShrink: 0, ...t(14, { weight: 700, color: M2C.goldDeep }) }}>+{d.leaves}</div>
          </div>
        );
      })}
      <div style={{ height: m(8) }} />
    </div>
  );
}
const showQuestSheet = () => sheet(<QuestSheet />, { background: '#FFFFFF', style: { borderRadius: '24px 24px 0 0' } });

export default function Home() {
  const n2 = useN2();
  const m = n2.m2;
  const t = useM2Text();
  const { top, bottom } = useShell();
  const eco = useEconomy();
  const name = (useSettings().name || '').trim() || 'Phật tử';
  const lunar = useMemo(() => {
    const d = new Date();
    return toLunar(d.getFullYear(), d.getMonth() + 1, d.getDate());
  }, []);
  // 3 lễ/vía sắp tới (yêu cầu 2026-12-26: lấp khoảng trống cuối Trang chủ)
  const upcoming = useMemo(() => upcomingEvents(new Date(), 3), []);

  const pMed = m2Percent(eco.medMin, 45);
  const pKinh = m2Percent(eco.kinhSec / 60, 30);
  const pChu = m2Percent(eco.beadsToday, 108);
  const sweptToday = eco.swept || eco.fallen === 0;

  // "Bắt đầu ngày mới": điểm danh (initDaily) rồi mở Thiền
  const startDay = () => {
    Haptic.light();
    const notice = initDaily();
    go('thien');
    if (notice) m2Toast(notice);
  };

  return (
    <div className="n2-scroll" style={{ position: 'absolute', inset: 0, backgroundColor: M2C.bg, paddingTop: top, paddingBottom: bottom, overflowY: 'auto', overflowX: 'hidden' }}>
      {/* ── Header: avatar tròn + "Chào bạn, <tên>" + badge ngày âm · logo sen ── */}
      <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'flex-start', paddingTop: m(19.6) }}>
        <div style={{ width: m(23), flexShrink: 0 }} />
        <button type="button" onClick={() => go('canhan')} aria-label="Cá nhân" style={{ paddingTop: m(2.7), flexShrink: 0 }}>
          <Illus name="m2_avatar" />
        </button>
        <div style={{ width: m(12), flexShrink: 0 }} />
        <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
          <div style={{ height: m(0.8) }} />
          <span style={{ ...t(23, { weight: 700, maxLines: 1, overflow: 'ellipsis' }), maxWidth: '100%' }}>Chào bạn, {name}</span>
          <div style={{ height: m(4.9) }} />
          <div style={{ ...t(15, { color: M2C.lunarBadgeText, whiteSpace: 'nowrap' }), padding: `${m(2.8)}px ${m(9)}px`, backgroundColor: M2C.lunarBadgeBg, borderRadius: m(6), flexShrink: 0 }}>
            {lunar ? m2LunarLabel(lunar.day, lunar.month, { leap: lunar.leap }) : '…'}
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0 }}>
          <button type="button" onClick={() => go('canhan')} aria-label="Cá nhân">
            <Illus name="m2_logo_lotus" />
          </button>
          <div style={{ height: m(0.8) }} />
          <span style={t(14, { weight: 500, whiteSpace: 'nowrap' })}>Tịnh Liên Bồ Đề</span>
        </div>
        <div style={{ width: m(25), flexShrink: 0 }} />
      </div>

      <div style={{ height: m(28.3) }} />

      {/* ── Thẻ hero: gradient ngọc + minh họa cây thông/chùa (mép phải) ── */}
      <div style={{ paddingLeft: m(25), paddingRight: m(25) }}>
        <div
          style={{
            position: 'relative',
            height: m(287),
            borderRadius: m(15),
            overflow: 'hidden',
            background: `linear-gradient(to bottom right, ${M2C.heroA} 0%, ${M2C.heroB} 100%)`,
          }}
        >
          <div style={{ position: 'absolute', right: 0, top: m(3) }}>
            <Illus name="m2_hero_art" />
          </div>
          {/* Badge chỉ hiện vào ngày trai (1, 8, 14, 15, 23, 29, 30 ÂL) */}
          {lunar && TRAI_DAYS.has(lunar.day) && (
            <div style={{ position: 'absolute', left: m(30), top: m(25), height: m(31), padding: `0 ${m(8)}px`, backgroundColor: M2C.heroBadgeBg, borderRadius: 999, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={t(16, { weight: 500, color: M2C.heroBadgeText, whiteSpace: 'nowrap' })}>Ngày trai thanh tịnh</span>
            </div>
          )}
          <div style={{ position: 'absolute', left: m(25), top: m(66.2) }}>
            <div style={{ ...t(29, { weight: 700 }), whiteSpace: 'pre-line' }}>{'Thân tâm an lạc,\nhưởng thiền lành'}</div>
          </div>
          <div style={{ position: 'absolute', left: m(25), top: m(155) }}>
            <div style={{ ...t(17, { color: M2C.heroDesc, height: 1.4 }), whiteSpace: 'pre-line' }}>{'Hôm nay gửi tâm thanh tịnh,\ntích luyện phước lành.'}</div>
          </div>
          {/* Nút viền "Bắt đầu ngày mới" (vùng chạm ≥44dp: đệm trong suốt) */}
          <button type="button" onClick={startDay} className="n2-press" style={{ position: 'absolute', left: m(25), top: m(216.8), padding: `${m(8.2)}px 0`, display: 'block' }}>
            <div style={{ width: m(178), height: m(39), boxSizing: 'border-box', border: `1.2px solid ${M2C.heroBorder}`, borderRadius: m(10), display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={t(17, { weight: 500, color: M2C.heroBtnText, whiteSpace: 'nowrap' })}>Bắt đầu ngày mới</span>
            </div>
          </button>
        </div>
      </div>

      <div style={{ height: m(34) }} />

      {/* ── 3 nút nền mint ── */}
      <div style={{ display: 'flex', flexDirection: 'row', paddingLeft: m(25), paddingRight: m(25) }}>
        <QuickBtn illus="m2_cell_med" label="Thiền định" onTap={() => go('thien')} />
        <div style={{ width: m(16) }} />
        <QuickBtn illus="m2_cell_listen" label="Nghe pháp" onTap={() => go('kinhlist')} />
        <div style={{ width: m(16) }} />
        <QuickBtn illus="m2_cell_cal" label="Lịch âm" onTap={() => go('lich')} />
      </div>

      <div style={{ height: m(30) }} />

      {/* ── Thẻ trắng "Theo dõi tinh tấn": 3 vòng % dữ liệu thật ── */}
      <div style={{ paddingLeft: m(25), paddingRight: m(25) }}>
        <M2Card radiusPx={15} padding={[21, 17.3, 21, 19.5]} style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
          <span style={t(20, { weight: 700 })}>Theo dõi tinh tấn</span>
          <div style={{ height: m(19.7) }} />
          {/* Mép ngoài vòng cách mép trong thẻ 24px (đo từ mockup) */}
          <div style={{ alignSelf: 'stretch', paddingLeft: m(8.5), paddingRight: m(8.5), display: 'flex', flexDirection: 'row', justifyContent: 'space-between' }}>
            <RingCol pct={pMed} label="Tịnh tâm • 45p" onTap={() => go('thien')} align="flex-start" />
            <RingCol pct={pKinh} label="Tung kinh • 30p" onTap={() => go('kinhlist')} />
            <RingCol pct={pChu} label="Trì chú • 15p" onTap={() => go('niemphat')} align="flex-end" />
          </div>
        </M2Card>
      </div>

      {/* ── Phần dưới (cuộn): Tiện ích tu tập · Cây Đa · Nhiệm vụ ngày ── */}
      <div style={{ paddingLeft: m(25), paddingRight: m(25), paddingTop: m(28), paddingBottom: m(28), display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
        <M2H2 text="Tiện ích tu tập" />
        <div style={{ height: m(14) }} />
        <div style={{ alignSelf: 'stretch', display: 'flex', flexDirection: 'row' }}>
          <Tile illus="gen/g_m2_mala_big" label="Tràng hạt 108" onTap={() => go('niemphat')} />
          <div style={{ width: m(12) }} />
          <Tile illus="gen/g_m2_bell" label="Chuông mõ" onTap={() => go('chuong')} />
          <div style={{ width: m(12) }} />
          <Tile illus="gen/g_m2_music" label="Nhạc thiền" onTap={() => go('thien')} />
        </div>
        <div style={{ height: m(12) }} />
        <div style={{ alignSelf: 'stretch', display: 'flex', flexDirection: 'row' }}>
          <Tile illus="gen/g_m2_temple" label="Tìm chùa" onTap={() => showPending('Tìm chùa')} />
          <div style={{ width: m(12) }} />
          <Tile illus="gen/g_m2_leaf_big" label="Dát vàng" onTap={() => go('tuong')} />
        </div>
        <div style={{ height: m(12) }} />
        <div style={{ alignSelf: 'stretch', display: 'flex', flexDirection: 'row', alignItems: 'flex-start' }}>
          {/* Cây Đa: ảnh thật + số lá đang nằm + nút quét lá */}
          <M2Card radiusPx={15} padding={13} style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
            <div style={{ borderRadius: m(10), overflow: 'hidden' }}>
              <BanyanPhoto width={138 * kM2} height={60 * kM2} leaves={sweptToday ? 0 : eco.fallen} leafScale={0.8} />
            </div>
            <div style={{ height: m(8) }} />
            <span style={t(15, { weight: 700 })}>Cây Đa</span>
            <div style={{ height: m(8) }} />
            <span style={t(13, { weight: sweptToday ? 500 : 700, color: sweptToday ? M2C.ink2 : M2C.tealDeep, whiteSpace: 'nowrap' })}>{sweptToday ? 'Đã quét hết lá hôm nay' : `${eco.fallen} lá đã rơi`}</span>
            <div style={{ height: m(10) }} />
            <SweepButton height={30} onTap={() => go('cayda')} style={{ alignSelf: 'stretch' }} />
          </M2Card>
          <div style={{ width: m(12) }} />
          {/* Nhiệm vụ ngày: x/5 + thanh tiến độ */}
          <M2Card radiusPx={15} padding={13} onTap={showQuestSheet} style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
            <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', alignSelf: 'stretch' }}>
              <M2IconBox illus="gen/g_m2_quest_scroll" sizePx={34} />
              <div style={{ width: m(8) }} />
              <span style={{ ...t(15, { weight: 700 }), whiteSpace: 'nowrap' }}>Nhiệm vụ ngày</span>
            </div>
            <div style={{ height: m(8) }} />
            <span style={{ ...t(13, { color: M2C.ink2 }), whiteSpace: 'nowrap' }}>Hoàn thành: {eco.questsDone}/5 nhiệm vụ</span>
            <div style={{ height: m(10) }} />
            <QuestBar value={eco.questsDone / 5} />
          </M2Card>
        </div>

        {/* ── Sự kiện sắp tới: 3 lễ/vía gần nhất theo âm lịch (chạm mở Lịch) ── */}
        {upcoming.length > 0 && (
          <>
            <div style={{ height: m(28) }} />
            <M2H2 text="Sự kiện sắp tới" />
            <div style={{ height: m(14) }} />
            <M2Card
              radiusPx={15}
              padding={[13, 15, 13, 15]}
              onTap={() => {
                Haptic.light();
                go('lich');
              }}
              style={{ alignSelf: 'stretch', cursor: 'pointer' }}
            >
              {upcoming.map((ev, i) => (
                <div
                  key={`${ev.name}-${i}`}
                  style={{
                    alignSelf: 'stretch',
                    ...(i ? { borderTop: `1px solid ${M2C.mint}`, paddingTop: m(10) } : null),
                    display: 'flex',
                    flexDirection: 'row',
                    alignItems: 'center',
                  }}
                >
                  <div style={{ flexShrink: 0, padding: `${m(2.8)}px ${m(9)}px`, backgroundColor: M2C.lunarBadgeBg, borderRadius: m(6) }}>
                    <span style={t(12, { color: M2C.lunarBadgeText, weight: 600, whiteSpace: 'nowrap' })}>{ev.lunar ? `${ev.day}/${ev.month} ÂL` : `${ev.day}/${ev.month} DL`}</span>
                  </div>
                  <div style={{ width: m(10) }} />
                  <div style={{ flex: 1, minWidth: 0, ...t(13.5, { weight: 600 }) }}>{ev.name}</div>
                  <div style={{ width: m(10) }} />
                  {ev.daysUntil === 0 ? (
                    <span style={{ flexShrink: 0, ...t(12, { weight: 700, color: M2C.tealDeep, whiteSpace: 'nowrap' }) }}>Hôm nay</span>
                  ) : (
                    <span style={{ flexShrink: 0, ...t(12, { color: M2C.ink2, whiteSpace: 'nowrap' }) }}>còn {ev.daysUntil} ngày</span>
                  )}
                </div>
              ))}
              <button
                type="button"
                aria-label="Xem Lịch"
                onClick={(e) => {
                  e.stopPropagation();
                  Haptic.light();
                  go('lich');
                }}
                className="n2-press"
                style={{
                  marginTop: m(12),
                  height: m(38),
                  width: '100%',
                  backgroundColor: M2C.teal,
                  border: 'none',
                  borderRadius: m(10),
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: m(4),
                  cursor: 'pointer',
                  boxSizing: 'border-box',
                }}
              >
                <span style={t(15, { color: '#FFFFFF', weight: 700 })}>Xem Lịch</span>
                <MIcon name="chevron_right" size={m(20)} color="#FFFFFF" />
              </button>
            </M2Card>
          </>
        )}
      </div>
    </div>
  );
}
