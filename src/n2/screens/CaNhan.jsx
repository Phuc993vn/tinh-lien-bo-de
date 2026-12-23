// CÁ NHÂN (port của lib/screens/ca_nhan.dart): khối hồ sơ Phật tử + 3 chỉ số thống kê,
// chọn giao diện 3 mẫu (đổi toàn app ngay lập tức) và nhóm Cài đặt: nhắc tu tập, giọng đọc kinh,
// cỡ chữ đọc kinh, âm thanh, rung phản hồi, phiên bản ứng dụng.
// Riêng của app này: thêm ô "Thời khóa & ngày trai hôm nay" (thông báo trong ngày).
import { useEffect, useRef, useState } from 'react';
import { useN2, Haptic } from '../ds';
import { usePalette, PALETTES, setTemplate, alpha } from '../palette';
import { useSettings, useEconomy } from '../data';
import { SectionHeader, StatTile, AppTile, AppSwitchRow, PillChip, SOFT_SHADOW } from '../ui';
import { illusUrl } from '../illus';
import { MIcon } from '../icons';
import { dialog, sheet, snack } from '../overlay';
import { showPending } from '../pending';
import { useShell } from '../shell';
import { useStore, store, dateKey } from '../../lib/store';
import { toLunar, canChiYear, canChiDay, traiInfo, PRACTICE_TIMES } from '../../lib/lunar';
import { setReaderRate } from '../../lib/tts';

const AVATAR = { ivory: 'm1_avatar', jade: 'm2_avatar', apricot: 'm3_avatar' };
const avatarUrl = (key) => illusUrl(AVATAR[key] || 'm1_avatar');
const FONT_OPTIONS = [16, 17, 18, 20, 22, 24];
const VERSE_FONT = "'Cormorant Garamond', Georgia, serif";
const APP_VERSION = '2.0.0';

const pad2 = (n) => String(n).padStart(2, '0');
const fmtDate = (iso) => {
  const d = new Date(`${iso}T00:00:00`);
  return Number.isNaN(d.getTime()) ? '' : `${pad2(d.getDate())}/${pad2(d.getMonth() + 1)}/${d.getFullYear()}`;
};

/** Ô icon tròn tint: 42 (AppTile) hoặc 34 (AppSwitchRow). */
function IconBox({ name, size = 42 }) {
  const pal = usePalette();
  return (
    <div style={{ width: size, height: size, borderRadius: size > 36 ? 13 : 10, backgroundColor: pal.primaryTint, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
      <MIcon name={name} size={size > 36 ? 21 : 18} color={pal.primaryDark} />
    </div>
  );
}

/** Nội dung hộp thoại chọn giọng đọc (giữ bản nháp trong `draft`). */
function VoiceBody({ draft, set }) {
  return (
    <div>
      <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--n2-text-2)' }}>Giọng đọc</div>
      <div style={{ height: 8 }} />
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        <PillChip label="Giọng Nam" selected={draft.voice === 'nam'} onTap={() => set({ voice: 'nam' })} />
        <PillChip label="Giọng Nữ" selected={draft.voice !== 'nam'} onTap={() => set({ voice: 'nu' })} />
      </div>
      <div style={{ height: 16 }} />
      <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--n2-text-2)' }}>Tốc độ đọc: {Math.round(draft.rate * 100)}%</div>
      <input type="range" min={0.3} max={0.8} step={0.05} value={draft.rate} onChange={(e) => set({ rate: Number(e.target.value) })} aria-label="Tốc độ đọc" className="n2-range" />
    </div>
  );
}

/** Nội dung hộp thoại chọn cỡ chữ đọc kinh mặc định. */
function FontBody({ draft, set }) {
  return (
    <div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        {FONT_OPTIONS.map((v) => (
          <PillChip key={v} label={String(v)} selected={draft.font === v} onTap={() => set({ font: v })} />
        ))}
      </div>
      <div style={{ height: 14 }} />
      <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--n2-text-2)' }}>Xem thử</div>
      <div style={{ height: 4 }} />
      <div style={{ fontFamily: VERSE_FONT, fontSize: draft.font, fontStyle: 'italic', lineHeight: 1.5, color: 'var(--n2-text)' }}>Trí tuệ vượt trên tất cả, giữ tâm an lành mỗi ngày.</div>
    </div>
  );
}

/** Thông báo trong ngày (riêng của app này): âm lịch hôm nay, ngày trai, giờ công phu kế tiếp, tiến độ hôm nay. */
function TodaySheet() {
  const n2 = useN2();
  const pal = usePalette();
  const eco = useEconomy();
  const d = new Date();
  const l = toLunar(d.getFullYear(), d.getMonth() + 1, d.getDate());
  const trai = traiInfo(l);
  const cur = d.getHours() * 60 + d.getMinutes();
  const next = PRACTICE_TIMES.find((p) => {
    const [h, m] = p.time.split(':').map(Number);
    return h * 60 + m > cur;
  });
  const name = l ? (l.day === 1 ? 'Mùng 1' : l.day === 15 ? 'Rằm' : `Ngày ${l.day}`) : '';
  const row = (t, s) => (
    <div style={{ padding: '7px 0', display: 'flex', flexDirection: 'row', alignItems: 'baseline', gap: 10, borderTop: `1px solid ${pal.border}` }}>
      <div style={{ flex: 1, fontSize: 13, fontWeight: 700, color: pal.textPrimary }}>{t}</div>
      <div style={{ flex: 1.3, fontSize: 12, color: pal.textSecondary, textAlign: 'right' }}>{s}</div>
    </div>
  );
  return (
    <div style={{ padding: '6px 18px 10px' }}>
      <div style={{ fontSize: n2.dx(17), fontWeight: 700, color: pal.textPrimary, textAlign: 'center', marginBottom: 8 }}>Thời khóa & ngày trai hôm nay</div>
      {row('Âm lịch', l ? `${name} tháng ${l.month}${l.leap ? ' (nhuận)' : ''}, năm ${canChiYear(l.year)} · ${canChiDay(l.jd)}` : '')}
      {row('Ngày trai', trai.trai ? (trai.soc ? 'Ngày Sóc (Mùng 1) – giữ trai giới, niệm Phật' : trai.vong ? 'Ngày Vọng (Rằm) – giữ trai giới, niệm Phật' : 'Ngày Thập trai – giữ trai giới, làm việc lành') : 'Ngày thường – duy trì công phu sáng tối')}
      {row('Giờ công phu kế tiếp', next ? `${next.time} · ${next.title}${next.note ? ` (${next.note})` : ''}` : 'Các giờ công phu hôm nay đã qua')}
      {row('Niệm Phật', `${eco.beadsToday} hạt hôm nay`)}
      {row('Thiền định', `${eco.medMin} / 30 phút`)}
      {row('Đọc kinh', `${eco.kinhRead} bài hôm nay`)}
    </div>
  );
}

export default function CaNhan() {
  const n2 = useN2();
  const s = n2.s;
  const pal = usePalette();
  const ui = useSettings();
  const { top, bottom } = useShell();
  const beadsTotal = useStore((x) => x.nianfo.total);
  const kinhTotal = useStore((x) => x.sutra.readTotal);
  const draft = useRef({});

  // Ghi ngày bắt đầu dùng app (để tính "Ngày tu")
  useEffect(() => {
    const first = store.get().ui.firstUse;
    if (!first) store.update('ui', { firstUse: dateKey() });
  }, []);

  const name = ui.name?.trim() || 'Phật tử';
  const since = ui.firstUse || dateKey();
  const first = new Date(`${since}T00:00:00`);
  const ngayTu = Math.max(1, Math.round((new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate()) - first) / 86400000) + 1);

  const editName = async () => {
    Haptic.light();
    draft.current = { name: name === 'Phật tử' ? '' : name };
    const i = await dialog({
      title: <div style={{ fontSize: 17, fontWeight: 800, color: pal.textPrimary }}>Tên hiển thị</div>,
      body: (
        <input
          type="text"
          defaultValue={draft.current.name}
          maxLength={24}
          autoFocus
          placeholder="VD: Phật tử An Nhơn"
          onChange={(e) => (draft.current.name = e.target.value)}
          className="n2-field"
          style={{ background: pal.surfaceElevated, borderColor: pal.border, color: pal.textPrimary }}
        />
      ),
      actions: [
        { label: 'Đóng', textStyle: { fontWeight: 700, color: pal.textSecondary } },
        {
          label: 'Lưu',
          textStyle: { fontWeight: 800, color: pal.primary },
          onPress: () => {
            const n = String(draft.current.name || '').trim();
            store.update('ui', { name: n });
          },
        },
      ],
    });
    if (i === 1) snack('Đã lưu tên hiển thị');
  };

  const ttsDialog = async () => {
    draft.current = { voice: ui.ttsVoice || 'nu', rate: ui.ttsRate ?? 0.45 };
    const i = await dialog({
      title: <div style={{ fontSize: 17, fontWeight: 800, color: pal.textPrimary }}>Giọng đọc kinh</div>,
      body: <VoiceBody draft={draft.current} set={(p) => (draft.current = { ...draft.current, ...p })} />,
      actions: [
        { label: 'Đóng', textStyle: { fontWeight: 700, color: pal.textSecondary } },
        {
          label: 'Lưu',
          textStyle: { fontWeight: 800, color: pal.primary },
          onPress: () => {
            const rate = Math.max(0.3, Math.min(0.8, draft.current.rate));
            store.update('ui', { ttsVoice: draft.current.voice, ttsRate: rate });
            setReaderRate(rate, draft.current.voice);
          },
        },
      ],
    });
    if (i === 1) snack('Đã lưu giọng đọc kinh');
  };

  const fontDialog = async () => {
    draft.current = { font: store.get().reader.font || 18 };
    const i = await dialog({
      title: <div style={{ fontSize: 17, fontWeight: 800, color: pal.textPrimary }}>Cỡ chữ đọc kinh</div>,
      body: <FontBody draft={draft.current} set={(p) => (draft.current = { ...draft.current, ...p })} />,
      actions: [
        { label: 'Đóng', textStyle: { fontWeight: 700, color: pal.textSecondary } },
        {
          label: 'Lưu',
          textStyle: { fontWeight: 800, color: pal.primary },
          onPress: () => store.update('reader', { font: draft.current.font }),
        },
      ],
    });
    if (i === 1) snack('Đã lưu cỡ chữ đọc kinh');
  };

  const tileGap = <div style={{ height: 10 }} />;

  return (
    <div className="n2-scroll" style={{ position: 'absolute', inset: 0 }}>
      <div style={{ padding: `${top + 8 * s}px ${14 * s}px ${bottom + 8 * s}px` }}>
        <div style={{ height: 6 * s }} />
        <div style={{ fontSize: n2.dx(21), fontWeight: 800, color: pal.textPrimary }}>Cá nhân</div>
        <div style={{ height: 12 * s }} />

        {/* Khối hồ sơ: ảnh tròn 58 + tên + mốc "Tu tập từ ngày..." */}
        <div style={{ padding: 16, background: `linear-gradient(135deg, ${pal.surface} 0%, ${pal.primaryTint} 100%)`, borderRadius: 22, border: `1px solid ${pal.border}`, boxShadow: SOFT_SHADOW, display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
          <div style={{ width: 58, height: 58, borderRadius: '50%', border: `1px solid ${alpha(pal.primary, 0.4)}`, overflow: 'hidden', flexShrink: 0, boxSizing: 'border-box' }}>
            <img src={avatarUrl(pal.key)} alt="" draggable={false} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
          </div>
          <div style={{ width: 12 }} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 16, fontWeight: 800, color: pal.textPrimary, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{name}</div>
            <div style={{ height: 3 }} />
            <div style={{ fontSize: 11.5, color: pal.textSecondary }}>Tu tập từ ngày {fmtDate(since)}</div>
          </div>
          <div style={{ width: 8 }} />
          <button type="button" onClick={editName} aria-label="Sửa tên hiển thị" style={{ width: 38, height: 38, borderRadius: '50%', backgroundColor: pal.primaryTint, border: `1px solid ${pal.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, padding: 0 }}>
            <MIcon name="edit" size={18} color={pal.primaryDark} />
          </button>
        </div>
        <div style={{ height: 12 * s }} />

        {/* 3 chỉ số thống kê: Ngày tu · Tràng hạt · Chương kinh */}
        <div style={{ display: 'flex', flexDirection: 'row' }}>
          <div style={{ flex: 1 }}>
            <StatTile value={String(ngayTu)} label="Ngày tu" />
          </div>
          <div style={{ width: 10 }} />
          <div style={{ flex: 1 }}>
            <StatTile value={String(beadsTotal)} label="Tràng hạt" />
          </div>
          <div style={{ width: 10 }} />
          <div style={{ flex: 1 }}>
            <StatTile value={String(kinhTotal)} label="Chương kinh" />
          </div>
        </div>

        <SectionHeader title="Giao diện" />
        {/* 3 thẻ chọn giao diện: swatch gradient theo màu chủ đạo từng mẫu */}
        <div style={{ display: 'flex', flexDirection: 'row' }}>
          {Object.values(PALETTES).map((p, i) => {
            const selected = pal.key === p.key;
            return (
              <div key={p.key} style={{ flex: 1, minWidth: 0, marginLeft: i ? 10 : 0 }}>
                <button
                  type="button"
                  onClick={() => {
                    Haptic.selection();
                    setTemplate(p.key);
                  }}
                  aria-pressed={selected}
                  style={{ width: '100%', minWidth: 0, padding: 10, backgroundColor: selected ? pal.primaryTint : pal.surface, borderRadius: 18, border: `${selected ? 1.5 : 1}px solid ${selected ? pal.primary : pal.border}`, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', alignItems: 'center' }}
                >
                  <div style={{ width: '100%', height: 44, borderRadius: 12, background: `linear-gradient(135deg, ${p.primaryTint} 0%, ${p.primary} 100%)`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {selected && <MIcon name="check" size={18} color="#FFFFFF" />}
                  </div>
                  <div style={{ height: 8 }} />
                  <div style={{ fontSize: 11, fontWeight: 700, color: selected ? pal.primaryDark : pal.textPrimary, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '100%' }}>{p.name}</div>
                </button>
              </div>
            );
          })}
        </div>

        <SectionHeader title="Cài đặt" />
        <AppTile leading={<IconBox name="alarm" />} title="Nhắc tu tập hằng ngày" subtitle="Chọn giờ nhắc mỗi ngày" onTap={() => showPending('Nhắc tu tập hằng ngày', 'Cần hệ thống thông báo (notification) hẹn giờ — đang chờ yêu cầu triển khai.')} />
        {tileGap}
        <AppTile leading={<IconBox name="record_voice_over" />} title="Giọng đọc kinh (Nam/Nữ · tốc độ)" subtitle={`Giọng ${ui.ttsVoice === 'nam' ? 'Nam' : 'Nữ'} · ${Math.round((ui.ttsRate ?? 0.45) * 100)}%`} onTap={ttsDialog} />
        {tileGap}
        <AppTile leading={<IconBox name="format_size" />} title="Cỡ chữ đọc kinh mặc định" subtitle={`${store.get().reader.font || 18} px · tùy chỉnh 16–24 px`} onTap={fontDialog} />
        {tileGap}
        <AppTile leading={<IconBox name="map" />} title="Tìm chùa gần đây" subtitle="Chùa trong bán kính 25 km quanh bạn" onTap={() => showPending('Tìm chùa gần đây', 'Cần bản đồ và dữ liệu vị trí — đang chờ yêu cầu triển khai.')} />
        {tileGap}
        {/* Thông báo trong ngày (riêng của app này) */}
        <AppTile leading={<IconBox name="notifications" />} title="Thời khóa & ngày trai hôm nay" subtitle="Âm lịch · giờ công phu · tiến độ hôm nay" onTap={() => { store.update('notices', { readOn: dateKey() }); sheet(<TodaySheet />, { safeBottom: true }); }} />
        {tileGap}
        <AppSwitchRow leading={<IconBox name="volume_up" size={34} />} title="Âm thanh" value={!!ui.sound} onChanged={(v) => store.update('ui', { sound: v })} />
        {tileGap}
        <AppSwitchRow leading={<IconBox name="vibration" size={34} />} title="Rung phản hồi" value={!!ui.haptic} onChanged={(v) => store.update('ui', { haptic: v })} />
        {tileGap}
        <AppTile leading={<IconBox name="info" />} title="Phiên bản ứng dụng" subtitle="Light Unified · offline-first" trailing={<span style={{ fontSize: 11, fontWeight: 700, color: pal.textSecondary }}>{APP_VERSION}</span>} />
        <div style={{ height: 8 }} />
      </div>
    </div>
  );
}
