// TAB 1 — TRANG CHỦ (mẫu 3 · Nắng Mai Ấm Áp, port của lib/m3/home.dart):
// header sen + avatar + badge ngày tu, banner chào buổi sáng, thẻ Quét lá Cây Đa,
// Tiến độ hôm nay (3 thẻ gắn dữ liệu thật) và khối tiện ích / nhiệm vụ ngày (cuộn xuống).
import { useMemo } from 'react';
import { go } from '../../lib/router';
import { upcomingEvents } from '../../data/events';
import { QUESTS, claimBonus6 } from '../../lib/economy';
import { useEconomy, useSettings, useBeads } from '../data';
import { useShell } from '../shell';
import { sheet } from '../overlay';
import { Illus } from '../illus';
import { MIcon } from '../icons';
import { SweepButton } from '../banyan';
import { Haptic } from '../ds';
import { M3C, bannerShadow, m3Shadow, clamp, useM3, Tap, M3Card, M3IconBox, M3SectionTitle, toast, M3Star, M3BanyanPhoto } from './parts';
import { showPending } from '../pending';

const READ_GOAL_SEC = 600; // 10 phút đọc/nghe kinh mỗi ngày
const MED_GOAL_MIN = 20;

export default function Home() {
  const { top, bottom } = useShell();
  const { n2, s, m3, m3y, dx, t } = useM3();
  const eco = useEconomy();
  const settings = useSettings();
  const beads = useBeads();
  // 3 lễ/vía sắp tới (yêu cầu 2026-12-26: lấp khoảng trống cuối Trang chủ)
  const upcoming = useMemo(() => upcomingEvents(new Date(), 3), []);

  const name = settings.name || 'Phật tử';

  // ── 3 thẻ tiến độ (hồng / cam / vàng) gắn dữ liệu thật ──
  const medPct = clamp(Math.trunc((eco.medMin * 100) / MED_GOAL_MIN), 0, 100);
  const readPct = clamp(Math.trunc((eco.kinhSec * 100) / READ_GOAL_SEC), 0, 100);
  const beadDone = beads.rounds > 0 || beads.today >= 108;
  const beadPct = beadDone ? 100 : clamp(Math.trunc((beads.today * 100) / 108), 0, 100);
  const rows = [
    {
      title: 'Thiền sáng',
      sub: `${medPct}% • ${clamp(eco.medMin, 0, MED_GOAL_MIN)}/${MED_GOAL_MIN} phút`,
      illus: 'm3_cell_med',
      go: () => go('thien'),
      done: medPct >= 100,
    },
    {
      title: 'Đọc kinh & Nghe pháp',
      sub: `${readPct}% • ${Math.trunc(eco.kinhSec / 60)}/${READ_GOAL_SEC / 60} phút`,
      illus: 'm3_cell_read',
      go: () => go('kinhlist'),
      done: readPct >= 100,
    },
    {
      title: 'Niệm Phật',
      sub: beadPct >= 100 ? '100% • Hoàn thành' : `${beadPct}% • ${beads.today}/108 hạt`,
      illus: 'm3_cell_pray',
      go: () => go('tutap'),
      done: beadPct >= 100,
    },
  ];

  const utils = [
    { t: 'Lịch âm', s: 'Ngày lễ · ngày trai tấn', i: 'moon', c: '#F6927A', go: () => go('lich') },
    { t: 'Nhạc thiền', s: 'Âm thanh tĩnh lặng', i: 'music', c: '#F7A460', go: () => go('thien') },
    { t: 'Chuông mõ', s: 'Nhịp gõ an yên', i: 'bell', c: '#EBB54B', go: () => go('chuong') },
    { t: 'Tìm chùa', s: 'Bản đồ chùa gần bạn', i: 'temple', c: '#E8A47C', go: () => showPending('Tìm chùa') },
  ];

  const showQuestSheet = () => sheet((close) => <QuestSheet onClose={close} />, { safeBottom: true });

  const textW = (size, color, weight, ls) => t(size, { color, weight, height: 1.265, letterSpacing: ls, maxLines: 1, overflow: 'ellipsis' });

  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', backgroundColor: M3C.bg }}>
      <div className="n2-scroll" style={{ flex: 1, minHeight: 0, overflowY: 'auto', overflowX: 'hidden', paddingTop: top, paddingBottom: bottom }}>
        {/* ═══ Phần nhìn thấy trong mockup (toạ độ px) ═══ */}
        <div style={{ position: 'relative', height: m3y(1005) }}>
          {/* Header: sen vàng + tên app + avatar + badge ngày tu */}
          <Illus name="m3_logo_lotus" style={{ position: 'absolute', left: m3(22), top: m3y(82) }} />
          <div style={{ position: 'absolute', left: m3(78), top: m3y(118) - dx(19), ...textW(19, M3C.ink, 700, -0.6) }}>Tịnh Liên Bồ Đề</div>
          <Tap
            onTap={() => go('canhan')}
            aria-label="Cá nhân"
            style={{ position: 'absolute', left: m3(308), top: m3y(73), width: m3(60), height: m3(60), display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          >
            <Illus name="m3_avatar" />
          </Tap>
          <Tap
            onTap={() => toast(n2, `Tu liên tiếp ${eco.streak} ngày · điểm danh mỗi ngày +1 lá`)}
            style={{ position: 'absolute', left: m3(370), top: m3y(89) - dx(9), padding: `${dx(9)}px 0` }}
          >
            <div
              style={{
                width: m3(119),
                height: m3(38),
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: M3C.badgeBg,
                borderRadius: 999,
                border: `${dx(1.5)}px solid ${M3C.badgeLine}`,
                boxSizing: 'border-box',
              }}
            >
              <Illus name="gen/g_m3_flame" w={15.5} h={18.5} />
              <div style={{ width: dx(5.5) }} />
              <span style={textW(12.5, M3C.inkTan, 500, 0)}>{eco.streak} ngày</span>
            </div>
          </Tap>

          {/* Banner gradient cam→vàng + minh họa sen hồng */}
          <div
            style={{
              position: 'absolute',
              left: m3(25),
              top: m3y(166),
              width: m3(465),
              height: m3(222),
              borderRadius: m3(20),
              background: `linear-gradient(90deg, ${M3C.bannerA} 0%, #F59D74 50%, #F8B27E 66%, ${M3C.bannerC} 100%)`,
              boxShadow: bannerShadow,
              overflow: 'hidden',
            }}
          >
            <Illus name="m3_banner_art" style={{ position: 'absolute', left: m3(237), top: -m3(16) }} />
            <div style={{ position: 'absolute', left: m3(26), top: m3(83) - dx(21.5), ...textW(21.5, M3C.bannerText, 700, 0) }}>Chào ngày mới,</div>
            <div style={{ position: 'absolute', left: m3(26), top: m3(124) - dx(21.5), display: 'flex', flexDirection: 'row', alignItems: 'center', ...textW(21.5, M3C.bannerText, 700, 0) }}>
              <span>{name}!</span>
              <div style={{ width: dx(5) }} />
              <M3Star sizePx={17} color="rgba(255,246,220,0.93)" style={{ marginBottom: dx(8) }} />
            </div>
            <div style={{ position: 'absolute', left: m3(26), top: m3(164) - dx(14.5), ...textW(14.5, M3C.bannerText, 400, -0.3) }}>Tâm an nhiên, ngày an lành</div>
          </div>

          {/* Thẻ trắng "Quét lá Cây Đa" + ảnh cây đa thật */}
          <div style={{ position: 'absolute', left: m3(25), top: m3y(422), width: m3(465), height: m3(195), backgroundColor: M3C.card, borderRadius: m3(20), boxShadow: m3Shadow, overflow: 'hidden' }}>
            <M3BanyanPhoto width={208} height={152} leaves={eco.swept ? 0 : eco.fallen} style={{ position: 'absolute', right: -m3(10), bottom: -m3(3) }} />
            <div style={{ position: 'absolute', left: m3(25), top: m3(48) - dx(16.5), ...textW(16.5, M3C.ink, 700, -0.2) }}>Quét lá Cây Đa</div>
            <div style={{ position: 'absolute', left: m3(25), top: m3(78) - dx(13.5), ...textW(13.5, M3C.inkBody, 400, 0) }}>Chăm sóc Cây Đa • Quét lá</div>
            <div style={{ position: 'absolute', left: m3(25), top: m3(103) - dx(13.5), ...textW(13.5, M3C.inkBody, 400, 0) }}>
              sớm mai ({eco.swept ? eco.fallen : 0}/{eco.fallen})
            </div>
            <div style={{ position: 'absolute', left: m3(25), top: m3(127.5) + dx(5) }}>
              <SweepButton onTap={() => go('cayda')} height={34} />
            </div>
          </div>

          {/* Tiến độ hôm nay */}
          <M3SectionTitle title="Tiến độ hôm nay" style={{ position: 'absolute', left: m3(24), right: m3(25), top: m3y(646.5) }} />
          {rows.map((row, i) => {
            const h = m3(i === 0 ? 93 : 94);
            const topPx = m3y([698, 804, 911][i]);
            return (
              <Tap
                key={row.title}
                onTap={() => {
                  Haptic.light();
                  row.go();
                }}
                style={{
                  position: 'absolute',
                  left: m3(25),
                  top: topPx,
                  width: m3(465),
                  height: h,
                  backgroundColor: M3C.progBg[i],
                  borderRadius: m3(20),
                  border: `${dx(1.5)}px solid ${M3C.progLine[i]}`,
                  boxSizing: 'border-box',
                  overflow: 'hidden',
                }}
              >
                <Illus name={row.illus} style={{ position: 'absolute', left: m3(19), top: (h - m3(54)) / 2, borderRadius: m3(15), overflow: 'hidden' }} />
                <div style={{ position: 'absolute', left: m3(90), top: m3(38) - dx(16.5), ...textW(16.5, M3C.ink, 700, 0) }}>{row.title}</div>
                <div style={{ position: 'absolute', left: m3(90), top: m3(70) - dx(14), ...textW(14, M3C.progSub[i], 400, 0) }}>{row.sub}</div>
                {i === 2 && row.done ? (
                  <div style={{ position: 'absolute', left: m3(416.5), top: (h - m3(26)) / 2, width: m3(26), height: m3(26), borderRadius: '50%', backgroundColor: M3C.tick, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <MIcon name="check" size={19 * s} color="#FFFFFF" />
                  </div>
                ) : (
                  <MIcon name="chevron_right" size={24 * s} color={M3C.chevron} style={{ position: 'absolute', left: m3(438), top: (h - m3(31)) / 2 }} />
                )}
              </Tap>
            );
          })}
        </div>

        {/* ═══ Phần bổ sung (cuộn xuống mới thấy) ═══ */}
        <div style={{ padding: `${m3(22)}px ${m3(25)}px ${m3(16)}px`, display: 'flex', flexDirection: 'column', alignItems: 'stretch' }}>
          <M3SectionTitle title="Tiện ích tu tập" />
          <div style={{ height: m3(14) }} />
          <div style={{ display: 'flex', flexDirection: 'row', gap: m3(13) }}>
            <UtilCard u={utils[0]} />
            <UtilCard u={utils[1]} />
          </div>
          <div style={{ height: m3(13) }} />
          <div style={{ display: 'flex', flexDirection: 'row', gap: m3(13) }}>
            <UtilCard u={utils[2]} />
            <UtilCard u={utils[3]} />
          </div>
          <div style={{ height: m3(30) }} />
          <M3SectionTitle title="Nhiệm vụ ngày" />
          <div style={{ height: m3(14) }} />
          <M3Card onTap={showQuestSheet} radius={20} padding={`${dx(14)}px ${dx(16)}px`}>
            <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
              <Illus name="gen/g_m3_quest_scroll" w={22} h={22} />
              <div style={{ width: 8 * s }} />
              <div style={{ flex: 1, minWidth: 0, ...textW(15.5, M3C.ink, 700, 0) }}>Nhiệm vụ ngày</div>
              <div style={textW(14, M3C.inkGold, 700, 0)}>{eco.questsDone}/5</div>
            </div>
            <div style={{ height: 8 * s }} />
            <div style={{ height: 7 * s, borderRadius: 999, backgroundColor: M3C.ringTrack, overflow: 'hidden' }}>
              <div style={{ width: `${(eco.questsDone / 5) * 100}%`, height: '100%', borderRadius: 999, backgroundColor: M3C.primary }} />
            </div>
            <div style={{ height: 8 * s }} />
            <div style={t(12, { color: M3C.inkBody, height: 1.265 })}>
              {eco.bonus6 ? 'Đã đủ 5 nhiệm vụ — chạm để nhận thưởng +1 lá' : `Hoàn thành 5 nhiệm vụ để nhận thêm 1 lá · ví: ${eco.wallet} lá`}
            </div>
          </M3Card>

          {/* ── Sự kiện sắp tới: 3 lễ/vía gần nhất + nút mở Lịch (lấp khoảng trống cuối Trang chủ) ── */}
          {upcoming.length > 0 && (
            <>
              <div style={{ height: m3(30) }} />
              <M3SectionTitle title="Sự kiện sắp tới" />
              <div style={{ height: m3(14) }} />
              <M3Card radius={20} padding={`${dx(14)}px ${dx(16)}px`} onTap={() => go('lich')}>
                {upcoming.map((ev, i) => (
                  <div
                    key={`${ev.name}-${i}`}
                    style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', minHeight: dx(42), ...(i ? { borderTop: `${dx(1)}px solid ${M3C.ringTrack}`, marginTop: dx(10), paddingTop: dx(10) } : {}) }}
                  >
                    <div style={{ flexShrink: 0, padding: `${dx(3)}px ${dx(9)}px`, backgroundColor: M3C.badgeBg, border: `${dx(1)}px solid ${M3C.badgeLine}`, borderRadius: 999, boxSizing: 'border-box' }}>
                      <span style={t(12, { color: M3C.inkTan, weight: 600, whiteSpace: 'nowrap' })}>{ev.lunar ? `${ev.day}/${ev.month} ÂL` : `${ev.day}/${ev.month} DL`}</span>
                    </div>
                    <div style={{ width: dx(10) }} />
                    <div style={{ flex: 1, minWidth: 0, ...t(13.5, { weight: 600 }) }}>{ev.name}</div>
                    <div style={{ width: dx(10) }} />
                    {ev.daysUntil === 0 ? (
                      <span style={{ flexShrink: 0, ...t(12, { color: M3C.tick, weight: 700, whiteSpace: 'nowrap' }) }}>Hôm nay</span>
                    ) : (
                      <span style={{ flexShrink: 0, ...t(12, { color: M3C.inkBody, whiteSpace: 'nowrap' }) }}>còn {ev.daysUntil} ngày</span>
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
                    marginTop: dx(12),
                    height: dx(42),
                    width: '100%',
                    backgroundColor: M3C.ctaBg,
                    border: 'none',
                    borderRadius: dx(12),
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: dx(4),
                    cursor: 'pointer',
                    boxSizing: 'border-box',
                  }}
                >
                  <span style={t(15, { color: M3C.ctaText, weight: 700 })}>Xem Lịch</span>
                  <MIcon name="chevron_right" size={dx(20)} color={M3C.ctaText} />
                </button>
              </M3Card>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

/** Ô tiện ích (Lịch âm / Nhạc thiền / Chuông mõ / Tìm chùa). */
function UtilCard({ u }) {
  const { dx, t } = useM3();
  const textW = (size, color, weight) => t(size, { color, weight, height: 1.265, maxLines: 1, overflow: 'ellipsis' });
  return (
    <M3Card onTap={u.go} radius={18} padding={dx(14)} style={{ flex: 1, minWidth: 0 }}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
        <M3IconBox illus={u.i} bg={u.c} sizePx={46} />
        <div style={{ height: dx(10) }} />
        <div style={{ ...textW(15.5, M3C.ink, 700), maxWidth: '100%' }}>{u.t}</div>
        <div style={{ height: dx(2) }} />
        <div style={{ ...textW(12.5, M3C.inkBody, 400), maxWidth: '100%' }}>{u.s}</div>
      </div>
    </M3Card>
  );
}

/** Bảng nhiệm vụ hôm nay + nhận thưởng nhiệm vụ 6 khi đủ 5 nhiệm vụ. */
function QuestSheet({ onClose }) {
  const { n2, s, t } = useM3();
  const eco = useEconomy();
  const claim = () => {
    const ok = claimBonus6();
    onClose();
    if (ok) toast(n2, 'Nhận thưởng nhiệm vụ 6 · +1 lá');
  };
  return (
    <div style={{ padding: `${10 * s}px ${16 * s}px ${12 * s + Math.max(0, n2.bottom - 16)}px` }}>
      <div style={{ width: 44 * s, height: 4 * s, borderRadius: 999, backgroundColor: M3C.ringTrack, margin: '0 auto' }} />
      <div style={{ height: 12 * s }} />
      <div style={t(17, { color: M3C.ink, weight: 700 })}>Nhiệm vụ hôm nay</div>
      <div style={{ height: 2 * s }} />
      <div style={t(12, { color: M3C.inkBody })}>Ví lá vàng: {eco.wallet} lá</div>
      <div style={{ height: 6 * s }} />
      {QUESTS.map((d) => {
        const done = !!eco.quests[d.id];
        return (
          <div key={d.id} style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', minHeight: 48 * s }}>
            <MIcon name={done ? 'check_circle' : 'radio_button_unchecked'} size={22 * s} color={done ? M3C.primary : M3C.ringTrack} />
            <div style={{ width: 16 * s }} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={t(13.5, { color: M3C.ink, weight: done ? 600 : 400 })}>{d.title}</div>
              <div style={t(11, { color: M3C.inkBody })}>{d.desc}</div>
            </div>
            <div style={t(11.5, { color: M3C.inkGold, weight: 700 })}>+{d.leaves}</div>
          </div>
        );
      })}
      <div style={{ height: 6 * s }} />
      {eco.bonus6 ? (
        <Tap onTap={claim} style={{ width: '100%', height: 44 * s, backgroundColor: M3C.primary, borderRadius: 14 * s, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <span style={t(13.5, { color: '#FFFFFF', weight: 700 })}>Nhận thưởng đủ 5 nhiệm vụ · +1 lá</span>
        </Tap>
      ) : (
        <div style={{ ...t(11.5, { color: M3C.inkBody }), textAlign: 'center' }}>Đủ 5 nhiệm vụ để mở thưởng +1 lá</div>
      )}
    </div>
  );
}
