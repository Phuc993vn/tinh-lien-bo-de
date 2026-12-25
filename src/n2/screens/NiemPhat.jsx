// NIỆM PHẬT – vòng Tràng Hạt 108 (port của lib/screens/tu_tap.dart): ảnh bitmap vòng tràng hạt,
// chạm để niệm (đếm hạt của vòng hiện tại + hôm nay + tích luỹ, nhún nhẹ mỗi hạt, đủ 108 → trọn vòng
// và hoàn thành nhiệm vụ ngày), nút đặt lại vòng hôm nay; 4 mục thực hành + thẻ Tìm chùa.
// Riêng của app này (thêm phía dưới): mục tiêu số câu, hồi hướng công đức, đổi danh hiệu niệm,
// công tắc mõ / chuông.
import { useState } from 'react';
import { useN2, Haptic } from '../ds';
import { usePalette } from '../palette';
import { useBeads, beadTap, resetBeadsToday, dedicateBeads, BEAD_ROUND } from '../data';
import { AppCard, SectionHeader, PrimaryButton, GhostButton, PillChip, ChipRow, AppSwitchRow } from '../ui';
import { ThemeIllus, IllusIconBox } from '../illus';
import { MIcon } from '../icons';
import { dialog, snack } from '../overlay';
import { showPending } from '../pending';
import { go, back } from '../../lib/router';
import { store, useStore } from '../../lib/store';
import { BUDDHA_NAMES, GOAL_PRESETS, HOI_HUONG_KE } from '../../data/content';
import { playBell, playMokugyo } from '../../lib/audio';
import { vibrate } from '../../lib/haptics';
import { addLeavesToWallet } from '../../lib/economy';

const VERSE_FONT = "'Cormorant Garamond', Georgia, serif";
const fmtN = (n) => Number(n || 0).toLocaleString('en-US');

export default function NiemPhat() {
  const n2 = useN2();
  const pal = usePalette();
  const beads = useBeads();
  const [bump, setBump] = useState(0);
  const soundOn = useStore((x) => x.ui?.sound ?? true);

  // ── Chạm vòng tràng hạt: +1 hạt, rung nhẹ, đủ 108 → trọn vòng ──
  const onBeadTap = () => {
    Haptic.light();
    setBump((v) => v + 1);
    const r = beadTap();
    if (soundOn && beads.sound) playMokugyo();
    if (r.completed) {
      // Đủ 108 hạt: +5 lá vàng (đúng lib/screens/tu_tap.dart), hoàn thành nhiệm vụ, mở vòng mới.
      addLeavesToWallet(5);
      if (soundOn && beads.bell) setTimeout(() => playBell(0.5, 392), 90);
      vibrate([20, 80, 20]);
      snack(`Hoàn thành vòng Tràng Hạt ${BEAD_ROUND} · +5 lá vàng`);
    }
  };

  const confirmReset = async () => {
    Haptic.selection();
    await dialog({
      title: <div style={{ fontSize: 17, fontWeight: 800, color: pal.textPrimary }}>Đặt lại vòng tràng hạt hôm nay?</div>,
      body: (done) => (
        <div>
          <div style={{ fontSize: 13.5, lineHeight: 1.55, color: pal.textSecondary }}>
            Số hạt đã niệm hôm nay sẽ về 0.
            <br />
            Tổng số hạt tích luỹ vẫn được giữ nguyên.
          </div>
          <div style={{ height: 22, marginLeft: -24, marginRight: -8, display: 'flex', flexDirection: 'row' }}>
            <div style={{ flex: 1 }}>
              <GhostButton height={42} onTap={() => done(0)}>
                Giữ nguyên
              </GhostButton>
            </div>
            <div style={{ width: 8 }} />
            <div style={{ flex: 1 }}>
              <PrimaryButton height={42} onTap={() => done(1)}>
                Đặt lại
              </PrimaryButton>
            </div>
          </div>
        </div>
      ),
    }).then((i) => {
      if (i === 1) {
        resetBeadsToday();
        snack('Đã đặt lại vòng tràng hạt hôm nay');
      }
    });
  };

  const push = (route) => go(route);

  const menuCard = (subject, title, desc, onTap) => (
    <AppCard onTap={onTap}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
        <IllusIconBox subject={subject} />
        <div style={{ height: 10 }} />
        <div style={{ fontSize: 15.5, fontWeight: 800, color: pal.textPrimary }}>{title}</div>
        <div style={{ height: 2 }} />
        <div style={{ fontSize: 11, color: pal.textSecondary }}>{desc}</div>
      </div>
    </AppCard>
  );

  // ── Mục tiêu & hồi hướng (riêng của app này) ──
  const pct = Math.min(1, beads.count / Math.max(1, beads.goal));
  const editGoal = async () => {
    const draft = { value: '' };
    const i = await dialog({
      title: <div style={{ fontSize: 17, fontWeight: 800, color: pal.textPrimary, textAlign: 'center' }}>Mục tiêu số câu niệm</div>,
      body: (done) => (
        <div>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 8 }}>
            {GOAL_PRESETS.map((g) => (
              <PillChip key={g} label={fmtN(g)} selected={beads.goal === g} onTap={() => done(g)} />
            ))}
          </div>
          <div style={{ height: 16, display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
            <input type="number" inputMode="numeric" min={10} placeholder="Nhập số câu khác…" aria-label="Số câu mục tiêu" onChange={(e) => (draft.value = e.target.value)} className="n2-field" style={{ flex: 1, background: pal.surfaceElevated, borderColor: pal.border, color: pal.textPrimary }} />
            <div style={{ width: 8 }} />
            <PrimaryButton height={42} onTap={() => done(Number(draft.value))} style={{ paddingLeft: 16, paddingRight: 16 }}>
              Lưu
            </PrimaryButton>
          </div>
        </div>
      ),
    });
    if (i === null || i === 0) return;
    const g = Number(i);
    if (g >= 10 && g <= 1000000) {
      store.update('nianfo', { goal: g });
      snack(`Đã đặt mục tiêu ${fmtN(g)} câu`);
    } else snack('Số câu mục tiêu không hợp lệ');
  };

  const dedicate = async () => {
    Haptic.light();
    await dialog({
      title: <div style={{ fontSize: 17, fontWeight: 800, color: pal.textPrimary, textAlign: 'center' }}>Hồi Hướng Công Đức</div>,
      body: (done) => (
        <div>
          <div style={{ textAlign: 'center', fontSize: 12.5, color: pal.textSecondary }}>
            {beads.count ? (
              <>
                Công đức <span style={{ fontWeight: 700, color: pal.primary }}>{fmtN(beads.count)}</span> câu <span style={{ fontWeight: 600, color: pal.textPrimary }}>{beads.name}</span>
              </>
            ) : (
              'Chưa có câu niệm nào để hồi hướng.'
            )}
          </div>
          <div style={{ marginTop: 12, padding: 16, borderRadius: 18, backgroundColor: pal.surfaceElevated, display: 'flex', flexDirection: 'column', gap: 8 }}>
            {HOI_HUONG_KE.map((l) => (
              <div key={l.han}>
                <div style={{ fontFamily: "'Be Vietnam Pro', sans-serif", fontSize: 14, fontWeight: 700, lineHeight: 1.35, color: pal.textPrimary }}>{l.han}</div>
                <div style={{ fontFamily: VERSE_FONT, fontSize: 13, fontStyle: 'italic', lineHeight: 1.35, color: pal.textSecondary }}>{l.vi}</div>
              </div>
            ))}
          </div>
          <div style={{ height: 16, marginLeft: -24, marginRight: -24 }}>
            <PrimaryButton height={44} onTap={() => done(1)} style={{ borderRadius: 999 }}>
              Hồi Hướng Công Đức
            </PrimaryButton>
          </div>
        </div>
      ),
    }).then((i) => {
      if (i !== 1) return;
      const n = dedicateBeads();
      if (soundOn) {
        playBell(0.6, 440);
        setTimeout(() => playBell(0.5, 523.25), 700);
        setTimeout(() => playBell(0.45, 659.25), 1500);
      }
      vibrate([20, 80, 20, 80, 20]);
      snack(n ? `Đã hồi hướng công đức ${fmtN(n)} câu niệm Phật` : 'Đã hồi hướng công đức');
    });
  };

  return (
    <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', paddingTop: n2.top }}>
      <div className="n2-scroll" style={{ flex: 1, minHeight: 0 }}>
        <div style={{ padding: `6px 16px ${n2.bottom + 24}px` }}>
          <div style={{ position: 'relative', display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
            {/* nút quay lại BÊN TRÁI (v2.4.1 — bản N2 dùng nút Back của hệ thống; trên web cần nút nhìn thấy được) */}
            <button type="button" onClick={() => back()} aria-label="Quay lại" style={{ width: 36, height: 36, borderRadius: 14, backgroundColor: pal.surface, border: `1px solid ${pal.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0, flexShrink: 0 }}>
              <MIcon name="arrow_back" size={16} color={pal.primaryDark} />
            </button>
            <div style={{ width: 10 }} />
            <span style={{ fontSize: 21, fontWeight: 800, color: pal.textPrimary }}>Tu tập</span>
            <div style={{ flex: 1 }} />
          </div>

          <SectionHeader title="Tràng Hạt 108" />
          {/* Vòng tràng hạt 108: ảnh bitmap + nhún nhẹ mỗi hạt + số đếm ở tâm */}
          <AppCard padding={16}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'stretch' }}>
              <button type="button" onClick={onBeadTap} aria-label="Chạm để niệm" style={{ width: 280, height: 280, alignSelf: 'center', position: 'relative', padding: 0, background: 'none' }}>
                <div key={bump} style={{ position: 'absolute', inset: 0, animation: bump ? 'n2-bead-pulse .42s ease-out 1' : 'none' }}>
                  <ThemeIllus subject="mala" w={276} style={{ position: 'absolute', left: 2, top: 2 }} />
                </div>
                <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none' }}>
                  <div style={{ fontSize: 24, fontWeight: 800, color: pal.primaryDark }}>{beads.round}</div>
                  <div style={{ height: 3 }} />
                  <div style={{ fontSize: 11, color: pal.textSecondary }}>Chạm để niệm · 108</div>
                  {beads.rounds > 0 && (
                    <>
                      <div style={{ height: 3 }} />
                      <div style={{ fontSize: 10, fontWeight: 600, color: pal.primary }}>Đã xong {beads.rounds} vòng hôm nay</div>
                    </>
                  )}
                </div>
              </button>
              <div style={{ height: 10 }} />
              <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
                <div style={{ flex: 1, fontSize: 12.5, fontWeight: 600, color: pal.textSecondary }}>
                  Hôm nay: {beads.today} · Tổng: {beads.total}
                </div>
                <button type="button" onClick={confirmReset} aria-label="Đặt lại vòng tràng hạt hôm nay" style={{ width: 34, height: 34, borderRadius: 12, backgroundColor: pal.surface, border: `1px solid ${pal.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0 }}>
                  <MIcon name="restart_alt" size={17} color={pal.primaryDark} />
                </button>
              </div>
            </div>
          </AppCard>

          <SectionHeader title="Thực Hành Tu Tập" />
          {/* Menu tu tập: 4 thẻ lưới 2 cột */}
          <div style={{ display: 'flex', flexDirection: 'row' }}>
            <div style={{ flex: 1 }}>{menuCard('leaf_big', 'Dát vàng tượng Phật', '19 tôn tượng · lá vàng', () => push('gild'))}</div>
            <div style={{ width: 10 }} />
            <div style={{ flex: 1 }}>{menuCard('bell', 'Chuông mõ', 'Thỉnh chuông · gõ mõ', () => push('chuong'))}</div>
          </div>
          <div style={{ height: 10 }} />
          <div style={{ display: 'flex', flexDirection: 'row' }}>
            <div style={{ flex: 1 }}>{menuCard('music', 'Nhạc thiền', 'Âm thanh tĩnh lặng', () => push('thien'))}</div>
            <div style={{ width: 10 }} />
            <div style={{ flex: 1 }}>{menuCard('meditator', 'Thiền định', 'Đếm ngược · chuông phiên', () => push('thien'))}</div>
          </div>
          <div style={{ height: 12 }} />
          <AppCard onTap={() => showPending('Tìm chùa gần đây', 'Cần bản đồ và dữ liệu vị trí — đang chờ yêu cầu triển khai.')}>
            <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
              <IllusIconBox subject="temple" />
              <div style={{ width: 12 }} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 15.5, fontWeight: 800, color: pal.textPrimary }}>Tìm chùa gần đây</div>
                <div style={{ height: 2 }} />
                <div style={{ fontSize: 11, color: pal.textSecondary }}>Bản đồ chùa quanh bạn · chỉ đường</div>
              </div>
              <MIcon name="chevron_right" size={22} color={pal.primary} />
            </div>
          </AppCard>

          {/* ── Mục tiêu & hồi hướng (riêng của app này) ── */}
          <SectionHeader title="Mục Tiêu & Hồi Hướng" />
          <AppCard padding={16}>
            <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
              <div style={{ flex: 1, fontSize: 15, fontWeight: 700, color: pal.textPrimary, whiteSpace: 'nowrap' }}>
                Mục tiêu: <span style={{ fontWeight: 800 }}>{fmtN(beads.goal)}</span> câu
              </div>
              <button type="button" onClick={editGoal} style={{ fontSize: 14, color: pal.textSecondary, padding: '4px 0 4px 12px' }}>
                Chỉnh sửa
              </button>
            </div>
            <div style={{ height: 12 }} />
            <div style={{ height: 9, borderRadius: 999, backgroundColor: pal.ringTrack, overflow: 'hidden' }}>
              <div style={{ width: `${pct * 100}%`, height: '100%', borderRadius: 999, backgroundColor: pal.primary, transition: 'width .3s ease-out' }} />
            </div>
            <div style={{ height: 4 }} />
            <div style={{ fontSize: 11.5, color: pal.textSecondary }}>
              {fmtN(beads.count)} / {fmtN(beads.goal)} câu
            </div>
            <div style={{ height: 12 }} />
            <PrimaryButton height={38} onTap={dedicate} style={{ borderRadius: 8, backgroundColor: pal.surface, border: `1px solid ${pal.primary}` }} textStyle={{ color: pal.textPrimary, fontSize: 15, fontWeight: 700 }}>
              Hồi Hướng Công Đức
            </PrimaryButton>
          </AppCard>

          <SectionHeader title="Danh Hiệu Niệm" />
          <ChipRow>
            {BUDDHA_NAMES.map((n) => (
              <PillChip
                key={n}
                label={n}
                selected={beads.name === n}
                onTap={() => {
                  Haptic.selection();
                  store.update('nianfo', { name: n });
                }}
              />
            ))}
          </ChipRow>

          <div style={{ height: 14 }} />
          <AppSwitchRow
            leading={<IllusIconBox subject="woodfish" size={34} illus={28} radius={10} />}
            title="Mõ khi niệm"
            value={!!beads.sound}
            onChanged={(v) => {
              Haptic.selection();
              store.update('nianfo', { sound: v });
            }}
          />
          <div style={{ height: 10 }} />
          <AppSwitchRow
            leading={<IllusIconBox subject="bell" size={34} illus={28} radius={10} />}
            title="Chuông khi tròn vòng 108"
            value={!!beads.bell}
            onChanged={(v) => {
              Haptic.selection();
              store.update('nianfo', { bell: v });
            }}
          />
          <div style={{ height: 8 }} />
        </div>
      </div>
    </div>
  );
}
