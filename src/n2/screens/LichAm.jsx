// LỊCH ÂM DƯƠNG (port của lib/screens/lich.dart): thanh điều hướng tháng, lưới 7 cột hiển thị song song
// ngày Dương – ngày Âm, đánh dấu Ngày Trai Thanh Tịnh, Rằm, Mùng 1 và Lễ/vía Phật giáo; hàng chú giải
// màu + thẻ chi tiết ngày đang chọn (ảnh Phật trong ngày, LỜI HAY NGÀY NÀY).
// Riêng của app này: thêm khối "Giờ công phu hôm nay" ở cuối trang.
import { useMemo, useState } from 'react';
import { useN2, Haptic } from '../ds';
import { usePalette, alpha } from '../palette';
import { AppCard, BadgePill, SectionHeader } from '../ui';
import { ThemeIllus } from '../illus';
import { MIcon } from '../icons';
import { back } from '../../lib/router';
import { toLunar, canChiYear, canChiDay, canChiMonth, PRACTICE_TIMES, CHI } from '../../lib/lunar';
import { dayQuality, HOUR_RANGES } from '../../lib/almanac';
import { EVENTS } from '../../data/events';
import { DAILY_WISDOM, DAILY_IMAGES } from '../../data/wisdom';

const BASE = import.meta.env.BASE_URL;
/** Ngày Trai Thanh Tịnh = 1, 8, 14, 15, 23, 29, 30 ÂL. */
const TRAI_DAYS = new Set([1, 8, 14, 15, 23, 29, 30]);
const WEEKDAY_NAMES = ['Chủ nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
const WEEKDAY_SHORT = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
const VERSE_FONT = "'Cormorant Garamond', Georgia, serif";

const dayOf = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const sameDay = (a, b) => a && b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
const dayOfYear = (d) => Math.round((dayOf(d) - new Date(d.getFullYear(), 0, 1)) / 86400000) + 1;
const pad2 = (n) => String(n).padStart(2, '0');

export default function LichAm() {
  const n2 = useN2();
  const pal = usePalette();
  const now = dayOf(new Date());
  const [view, setView] = useState(() => new Date(now.getFullYear(), now.getMonth(), 1));
  const [selected, setSelected] = useState(now);

  const first = new Date(view.getFullYear(), view.getMonth(), 1);
  const offset = (first.getDay() + 6) % 7; // T2 đứng đầu cột
  const daysInMonth = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate();
  const cells = useMemo(() => {
    const out = Array.from({ length: offset }, () => null);
    for (let d = 1; d <= daysInMonth; d++) out.push(new Date(view.getFullYear(), view.getMonth(), d));
    return out;
  }, [view, offset, daysInMonth]);
  const rows = Math.ceil(cells.length / 7);

  const eventFor = (s, l) => {
    if (!l) return null;
    return EVENTS.find((e) => (e.lunar ? e.day === l.day && e.month === l.month : e.day === s.getDate() && e.month === s.getMonth() + 1)) || null;
  };
  // Chấm dưới ô: tối đa 2 chấm, ưu tiên Lễ > Ngày Trai > Rằm/Mùng 1
  const dotsFor = (s, l, isToday) => {
    const dots = [];
    if (eventFor(s, l)) dots.push(pal.warning); // Lễ/vía Phật giáo
    if (TRAI_DAYS.has(l.day)) dots.push(pal.secondary); // Ngày Trai
    if (l.day === 15 || l.day === 1) dots.push(pal.primary); // Rằm / Mùng 1
    if (dots.length > 2) dots.pop();
    return dots.slice(0, 2).map((c) => (isToday ? '#FFFFFF' : c));
  };

  const shiftMonth = (d) => setView((v) => new Date(v.getFullYear(), v.getMonth() + d, 1));
  const goToday = () => {
    const t = dayOf(new Date());
    setView(new Date(t.getFullYear(), t.getMonth(), 1));
    setSelected(t);
  };

  const s = selected;
  const l = toLunar(s.getFullYear(), s.getMonth() + 1, s.getDate());
  const wd = WEEKDAY_NAMES[s.getDay()];
  const event = eventFor(s, l);
  const isR = l?.day === 15;
  const isM1 = l?.day === 1;
  const isTrai = TRAI_DAYS.has(l?.day);
  const wisdom = DAILY_WISDOM[dayOfYear(s) % DAILY_WISDOM.length];
  const img = DAILY_IMAGES[dayOfYear(s) % DAILY_IMAGES.length];
  // Ngày tốt xấu theo truyền thống (v2.8.0): trực + hoàng đạo/hắc đạo + giờ tốt xấu
  const q = dayQuality(l);

  const arrow = (icon, onTap) => (
    <button
      type="button"
      onClick={() => {
        Haptic.selection();
        onTap();
      }}
      aria-label={icon === 'chevron_left' ? 'Tháng trước' : 'Tháng sau'}
      style={{ width: 36, height: 36, borderRadius: 14, backgroundColor: pal.surface, border: `1px solid ${pal.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0 }}
    >
      <MIcon name={icon} size={20} color={pal.primaryDark} />
    </button>
  );
  const legendPill = (label, dot) => (
    <div style={{ padding: '5px 10px', backgroundColor: pal.surface, borderRadius: 999, border: `1px solid ${pal.border}`, display: 'inline-flex', flexDirection: 'row', alignItems: 'center' }}>
      <span style={{ width: 6, height: 6, borderRadius: 999, backgroundColor: dot }} />
      <span style={{ marginLeft: 5, fontSize: 10, fontWeight: 600, color: pal.textSecondary }}>{label}</span>
    </div>
  );

  return (
    <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', paddingTop: n2.top }}>
      <div className="n2-scroll" style={{ flex: 1, minHeight: 0 }}>
        <div style={{ padding: '6px 16px 130px' }}>
          {/* Nút quay lại BÊN TRÁI (v2.3.0 theo yêu cầu) + tiêu đề minh họa trăng & mái chùa */}
          <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
            {/* nút quay lại (bản N2 dùng nút Back của hệ thống; trên web cần nút nhìn thấy được) */}
            <button type="button" onClick={() => back()} aria-label="Quay lại" style={{ width: 36, height: 36, borderRadius: 14, backgroundColor: pal.surface, border: `1px solid ${pal.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0, flexShrink: 0 }}>
              <MIcon name="arrow_back" size={16} color={pal.primaryDark} />
            </button>
            <div style={{ width: 10 }} />
            <ThemeIllus subject="moon" h={44} />
            <span style={{ marginLeft: 10, fontSize: 21, fontWeight: 800, color: pal.textPrimary }}>Lịch Âm Dương</span>
          </div>
          <div style={{ height: 12 }} />

          {/* Thanh điều hướng tháng: ‹ Tháng MM/YYYY › + nút "Hôm nay" */}
          <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
            {arrow('chevron_left', () => shiftMonth(-1))}
            <div style={{ width: 10 }} />
            <div style={{ flex: 1, textAlign: 'center', fontSize: 16, fontWeight: 800, color: pal.textPrimary, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              Tháng {view.getMonth() + 1}/{view.getFullYear()}
            </div>
            <div style={{ width: 10 }} />
            {arrow('chevron_right', () => shiftMonth(1))}
            <div style={{ width: 10 }} />
            <button
              type="button"
              onClick={() => {
                Haptic.light();
                goToday();
              }}
              style={{ padding: '8px 12px', backgroundColor: pal.primaryTint, borderRadius: 999, border: `1px solid ${alpha(pal.primary, 0.45)}` }}
            >
              <span style={{ fontSize: 11, fontWeight: 800, color: pal.primaryDark }}>Hôm nay</span>
            </button>
          </div>
          <div style={{ height: 10 }} />

          {/* Lưới 7 cột (T2 → CN) trong thẻ trắng bo 22 */}
          <AppCard radius={22} padding="12px 10px">
            <div style={{ display: 'flex', flexDirection: 'row' }}>
              {WEEKDAY_SHORT.map((w) => (
                <div key={w} style={{ flex: 1, textAlign: 'center', fontSize: 10, fontWeight: 700, color: pal.textSecondary }}>
                  {w}
                </div>
              ))}
            </div>
            <div style={{ height: 6 }} />
            {Array.from({ length: rows }, (_, r) => (
              <div key={r} style={{ display: 'flex', flexDirection: 'row', marginTop: r ? 4 : 0 }}>
                {Array.from({ length: 7 }, (_, c) => {
                  const date = cells[r * 7 + c];
                  if (!date) return <div key={c} style={{ flex: 1, aspectRatio: '0.78' }} />;
                  const li = toLunar(date.getFullYear(), date.getMonth() + 1, date.getDate());
                  const isToday = sameDay(date, now);
                  const isSel = sameDay(date, selected);
                  const m1 = li?.day === 1;
                  const dots = dotsFor(date, li, isToday);
                  // v2.13.0: thanh màu tốt/xấu trên ô ngày — 2 hệ cùng kết luận mới đánh dấu
                  // (tốt = Hoàng Đạo + Trực tốt/rất tốt · xấu = Hắc Đạo + Trực xấu)
                  const qc = dayQuality(li);
                  const qBar = qc.god.good && qc.truc.level.includes('tốt') ? (isToday ? 'rgba(255,255,255,0.92)' : pal.success) : !qc.god.good && qc.truc.level.includes('xấu') ? (isToday ? 'rgba(255,255,255,0.92)' : pal.warning) : null;
                  return (
                    <div
                      key={c}
                      role="button"
                      tabIndex={0}
                      onClick={() => {
                        Haptic.selection();
                        setSelected(date);
                      }}
                      style={{ flex: 1, aspectRatio: '0.78' }}
                    >
                      <div
                        style={{
                          position: 'relative',
                          width: '100%',
                          height: '100%',
                          boxSizing: 'border-box',
                          backgroundColor: isToday ? pal.primary : 'transparent',
                          borderRadius: 10,
                          border: isSel ? `1.5px solid ${isToday ? pal.primaryTint : pal.primary}` : '1.5px solid transparent',
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        {qBar && <div style={{ position: 'absolute', top: 4, left: '26%', right: '26%', height: 3, borderRadius: 2, backgroundColor: qBar }} />}
                        <div style={{ fontSize: 13.5, fontWeight: 700, lineHeight: 1.2, color: isToday ? '#FFFFFF' : pal.textPrimary }}>{date.getDate()}</div>
                        <div style={{ height: 1 }} />
                        <div style={{ fontSize: 9.5, fontWeight: m1 ? 700 : 500, lineHeight: 1.2, color: isToday ? '#FFFFFF' : m1 ? pal.primary : pal.textSecondary }}>{m1 ? `1/${li?.month}` : li?.day}</div>
                        <div style={{ height: 3 }} />
                        <div style={{ height: 4, display: 'flex', flexDirection: 'row', justifyContent: 'center' }}>
                          {dots.map((d, i) => (
                            <span key={i} style={{ width: 4, height: 4, borderRadius: 999, backgroundColor: d, marginLeft: i ? 3 : 0 }} />
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ))}
          </AppCard>
          <div style={{ height: 10 }} />

          {/* Hàng chú giải dưới lưới */}
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 6 }}>
            {legendPill('Hôm nay', pal.primary)}
            {legendPill('Ngày tốt (Hoàng Đạo · Trực tốt)', pal.success)}
            {legendPill('Ngày xấu (Hắc Đạo · Trực xấu)', pal.warning)}
            {legendPill('Ngày Trai', pal.secondary)}
            {legendPill('Rằm – Mùng 1', pal.primary)}
            {legendPill('Lễ Phật giáo', pal.warning)}
          </div>

          {/* Thẻ chi tiết ngày đang chọn */}
          <SectionHeader title="Chi Tiết Ngày" />
          <AppCard radius={22}>
            <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
              {/* Ô ngày to nền primaryTint */}
              <div style={{ width: 66, padding: '10px 0', backgroundColor: pal.primaryTint, borderRadius: 14, border: `1px solid ${pal.border}`, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <div style={{ fontSize: 24, fontWeight: 800, lineHeight: 1.15, color: pal.primaryDark }}>{s.getDate()}</div>
                <div style={{ height: 1 }} />
                <div style={{ fontSize: 10, fontWeight: 700, color: pal.textSecondary }}>tháng {s.getMonth() + 1}</div>
              </div>
              <div style={{ width: 12 }} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 14.5, fontWeight: 800, color: pal.textPrimary }}>{wd}</div>
                <div style={{ height: 3 }} />
                <div style={{ fontSize: 11.5, fontWeight: 600, color: pal.textSecondary }}>
                  ÂL {pad2(l?.day)}/{pad2(l?.month)}
                  {l?.leap ? ' (nhuận)' : ''} · Năm {l ? canChiYear(l.year) : ''}
                </div>
                <div style={{ height: 2 }} />
                <div style={{ fontSize: 10.5, color: pal.textSecondary }}>
                  Ngày {l ? canChiDay(l.jd) : ''} · Tháng {l ? canChiMonth(l.year, l.month) : ''}
                </div>
              </div>
            </div>
            {(isR || isM1 || isTrai) && (
              <div style={{ marginTop: 10, display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {isR && <BadgePill text="Rằm · Ngày 15 ÂL" />}
                {isM1 && <BadgePill text="Mùng 1 ÂL" />}
                {isTrai && <BadgePill text="Ngày Trai Thanh Tịnh" />}
              </div>
            )}
            {/* ── Ngày tốt xấu (v2.8.0): Trực + Hoàng Đạo/Hắc Đạo + giờ tốt + Nên/Tránh ── */}
            {q && (
              <div style={{ marginTop: 12, padding: 13, borderRadius: 14, border: `1px solid ${pal.border}`, backgroundColor: pal.surfaceElevated }}>
                <div style={{ display: 'flex', flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
                  <BadgePill text={`Ngày ${q.god.good ? 'Hoàng Đạo' : 'Hắc Đạo'} · ${q.god.name}`} leading={<span style={{ width: 7, height: 7, borderRadius: 999, backgroundColor: q.god.good ? pal.secondary : pal.warning }} />} />
                  <BadgePill text={`Trực ${q.truc.name}`} leading={<span style={{ width: 7, height: 7, borderRadius: 999, backgroundColor: pal.primary }} />} />
                </div>
                <div style={{ marginTop: 8, fontSize: 11.5, fontWeight: 600, color: pal.textSecondary }}>Trực {q.truc.name}: {q.truc.level} — {q.truc.meaning}</div>
                <div style={{ marginTop: 10, display: 'flex', flexDirection: 'row', gap: 10 }}>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 9.5, letterSpacing: 1.8, fontWeight: 800, color: pal.secondary }}>NÊN LÀM</div>
                    <div style={{ height: 5 }} />
                    {q.truc.nen.map((x) => (
                      <div key={x} style={{ display: 'flex', flexDirection: 'row', alignItems: 'flex-start', marginTop: 3 }}>
                        <span style={{ width: 13, height: 13, flexShrink: 0, borderRadius: 999, backgroundColor: alpha(pal.secondary, 0.16), color: pal.secondary, fontSize: 9, fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>✓</span>
                        <span style={{ marginLeft: 5, fontSize: 11, lineHeight: 1.35, color: pal.textPrimary }}>{x}</span>
                      </div>
                    ))}
                  </div>
                  <div style={{ width: 1, backgroundColor: pal.border }} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 9.5, letterSpacing: 1.8, fontWeight: 800, color: pal.warning }}>NÊN TRÁNH</div>
                    <div style={{ height: 5 }} />
                    {q.truc.ky.map((x) => (
                      <div key={x} style={{ display: 'flex', flexDirection: 'row', alignItems: 'flex-start', marginTop: 3 }}>
                        <span style={{ width: 13, height: 13, flexShrink: 0, borderRadius: 999, backgroundColor: alpha(pal.warning, 0.14), color: pal.warning, fontSize: 9, fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>✕</span>
                        <span style={{ marginLeft: 5, fontSize: 11, lineHeight: 1.35, color: pal.textPrimary }}>{x}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div style={{ marginTop: 10, paddingTop: 9, borderTop: `1px dashed ${pal.border}` }}>
                  <div style={{ fontSize: 10.5, fontWeight: 700, color: pal.textSecondary }}>
                    Giờ hoàng đạo: <span style={{ fontWeight: 800, color: pal.secondary }}>{q.goodHours.map((h) => `${CHI[h]} ${HOUR_RANGES[h]}`).join(' · ')}</span>
                  </div>
                  <div style={{ marginTop: 3, fontSize: 10.5, fontWeight: 700, color: pal.textSecondary }}>
                    Giờ hắc đạo: <span style={{ fontWeight: 800, color: pal.warning }}>{q.badHours.map((h) => `${CHI[h]} ${HOUR_RANGES[h]}`).join(' · ')}</span>
                  </div>
                </div>
                <div style={{ marginTop: 7, fontSize: 9.5, fontStyle: 'italic', color: pal.textSecondary }}>Theo Ngọc Hạp Thông Thư / Thọ Mai Gia Lễ — chỉ mang tính tham khảo.</div>
              </div>
            )}
            {/* Khối lễ/vía: nền hào quang, tên lễ + thơ */}
            {event && (
              <div style={{ marginTop: 12, padding: 14, backgroundColor: pal.halo, borderRadius: 14, border: `1px solid ${pal.border}`, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <div style={{ fontSize: 14, fontWeight: 800, textAlign: 'center', color: pal.primaryDark }}>{event.name}</div>
                {event.quote.length > 0 && <div style={{ height: 8 }} />}
                {event.quote.map((line, i) => (
                  <div key={i} style={{ fontFamily: VERSE_FONT, fontSize: 13, fontStyle: 'italic', lineHeight: 1.45, textAlign: 'center', color: pal.textPrimary }}>
                    {line}
                  </div>
                ))}
              </div>
            )}
            {/* Ảnh cảnh Phật giáo trong ngày (chùa, rừng trúc, nơi thanh tịnh) */}
            {img && <img src={`${BASE}${img}`} alt="Ảnh cảnh Phật giáo trong ngày" draggable={false} style={{ marginTop: 12, width: '100%', height: 150, objectFit: 'cover', borderRadius: 14, display: 'block', backgroundColor: pal.surfaceElevated }} />}
            {/* LỜI HAY NGÀY NÀY */}
            {wisdom && (
              <>
                <div style={{ marginTop: 12, textAlign: 'center', fontSize: 9.5, letterSpacing: 2.2, fontWeight: 700, color: pal.primary }}>LỜI HAY NGÀY NÀY</div>
                <div style={{ height: 6 }} />
                <div style={{ fontFamily: VERSE_FONT, fontSize: 14, fontStyle: 'italic', lineHeight: 1.6, textAlign: 'center', color: pal.textPrimary }}>{wisdom.text}</div>
                {wisdom.source && <div style={{ marginTop: 4, textAlign: 'center', fontSize: 10, fontWeight: 600, color: pal.textSecondary }}>— {wisdom.source}</div>}
              </>
            )}
          </AppCard>

          {/* Giờ công phu hôm nay (riêng của app này) */}
          <SectionHeader title="Giờ Công Phu Hôm Nay" />
          <AppCard>
            {PRACTICE_TIMES.map((p, i) => (
              <div key={p.time} style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', padding: `${i ? 7 : 2}px 0`, borderTop: i ? `1px solid ${pal.border}` : 'none' }}>
                <div style={{ width: 48, fontSize: 13, fontWeight: 800, color: pal.primaryDark }}>{p.time}</div>
                <div style={{ flex: 1, minWidth: 0, fontSize: 13, fontWeight: 600, color: pal.textPrimary }}>{p.title}</div>
                <div style={{ fontSize: 11, color: pal.textSecondary }}>{p.note}</div>
              </div>
            ))}
          </AppCard>
        </div>
      </div>
    </div>
  );
}
