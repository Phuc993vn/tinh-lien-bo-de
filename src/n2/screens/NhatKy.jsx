// NHẬT KÝ TU TẬP (v2.17.0 — ý tưởng #2): ghi 1–2 dòng cảm nhận mỗi ngày sau giờ công phu.
// Bài viết lưu trên máy (store.journal, khóa theo ngày); viết NGÀY ĐẦU TIÊN được +1 lá
// công đức; chuỗi ngày viết liên tiếp như chuỗi dâng hương; xem lại danh sách bài viết.
import { useEffect, useState } from 'react';
import { useN2, Haptic } from '../ds';
import { usePalette, alpha } from '../palette';
import { SubviewBar, StatTile, AppCard, SOFT_SHADOW } from '../ui';
import { snack } from '../overlay';
import { back } from '../../lib/router';
import { store, useStore, dateKey } from '../../lib/store';
import { addLeavesToWallet } from '../../lib/economy';
import { toLunar } from '../../lib/lunar';

const WD = ['Chủ nhật', 'Thứ hai', 'Thứ ba', 'Thứ tư', 'Thứ năm', 'Thứ sáu', 'Thứ bảy'];

/** Lưu bài viết hôm nay. Trả về true nếu là lần viết ĐẦU trong ngày (được thưởng lá). */
function saveToday(text) {
  const today = dateKey();
  const j = store.get().journal || { entries: {}, streak: 0, best: 0, total: 0 };
  const entries = j.entries || {};
  const isNew = !entries[today];
  const yest = dateKey(new Date(Date.now() - 86400000));
  const streak = isNew ? (entries[yest] ? (j.streak || 0) + 1 : 1) : j.streak || 0;
  store.update('journal', {
    entries: { ...entries, [today]: text },
    streak,
    best: Math.max(j.best || 0, streak),
    total: (j.total || 0) + (isNew ? 1 : 0),
  });
  return isNew;
}

export default function NhatKy() {
  const n2 = useN2();
  const pal = usePalette();
  const j = useStore((s) => s.journal) || { entries: {}, streak: 0, best: 0, total: 0 };
  const today = dateKey();
  const [draft, setDraft] = useState(j.entries?.[today] || '');
  const [savedFlash, setSavedFlash] = useState(0);

  const now = new Date();
  const l = toLunar(now.getFullYear(), now.getMonth() + 1, now.getDate());
  const dateLine = `${WD[now.getDay()]}, ${now.getDate()} tháng ${now.getMonth() + 1}${l ? ` · ÂL ${l.day}/${l.month}` : ''}`;

  const entries = Object.entries(j.entries || {}).sort((a, b) => (a[0] < b[0] ? 1 : -1)).slice(0, 60);

  const doSave = () => {
    const text = draft.trim();
    if (!text) {
      snack('Con hãy viết vài dòng cảm nhận hôm nay nhé');
      return;
    }
    Haptic.light();
    const first = saveToday(text);
    if (first) {
      addLeavesToWallet(1);
      snack(`Đã lưu nhật ký · +1 lá công đức 🍃 — chuỗi ${store.get().journal.streak} ngày`);
    } else {
      snack('Đã cập nhật bài viết hôm nay');
    }
    setSavedFlash((k) => k + 1);
  };

  const label = (key) => {
    const [y, m, d] = key.split('-').map(Number);
    const dt = new Date(y, m - 1, d);
    return `${WD[dt.getDay()]} · ${d}/${m}/${y}`;
  };

  return (
    <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', paddingTop: n2.top, paddingLeft: 16, paddingRight: 16, paddingBottom: n2.bottom, boxSizing: 'border-box' }}>
      <div style={{ paddingTop: 8, paddingBottom: 16, display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0 }}>
        <SubviewBar title="Nhật ký tu tập" onBack={() => back()} />
        <div style={{ height: 14 }} />

        {/* Viết hôm nay */}
        <AppCard padding={16}>
          <div style={{ fontSize: 10.5, fontWeight: 800, letterSpacing: 1.2, color: pal.primary, textTransform: 'uppercase' }}>Hôm nay</div>
          <div style={{ height: 4 }} />
          <div style={{ fontSize: 12.5, fontWeight: 600, color: pal.textSecondary }}>{dateLine}</div>
          <div style={{ height: 10 }} />
          <textarea
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            aria-label="Nội dung nhật ký hôm nay"
            placeholder="Sau giờ công phu, con cảm thấy trong tâm thế nào…"
            style={{ width: '100%', boxSizing: 'border-box', minHeight: 96, padding: '10px 12px', borderRadius: 12, border: `1px solid ${pal.border}`, backgroundColor: pal.surfaceElevated, fontSize: 14, lineHeight: 1.6, color: pal.textPrimary, fontFamily: 'inherit', resize: 'vertical', outline: 'none' }}
          />
          <div style={{ height: 10 }} />
          <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
            <span style={{ fontSize: 10.5, color: pal.textSecondary }}>{draft.length}/500 · viết đầu ngày hôm nay +1 lá</span>
            <div style={{ flex: 1 }} />
            <button
              type="button"
              onClick={doSave}
              aria-label="Lưu nhật ký hôm nay"
              style={{ height: 40, padding: '0 22px', borderRadius: 999, border: 0, backgroundColor: pal.primary, color: '#fff', fontSize: 13.5, fontWeight: 800, opacity: draft.trim() ? 1 : 0.55 }}
            >
              Lưu
            </button>
          </div>
        </AppCard>
        <div style={{ height: 12 }} />

        {/* Chuỗi viết */}
        <div style={{ display: 'flex', flexDirection: 'row' }}>
          <div style={{ flex: 1 }}><StatTile value={String(j.streak || 0)} label="Chuỗi ngày" /></div>
          <div style={{ width: 10 }} />
          <div style={{ flex: 1 }}><StatTile value={String(j.best || 0)} label="Dài nhất" /></div>
          <div style={{ width: 10 }} />
          <div style={{ flex: 1 }}><StatTile value={String(j.total || 0)} label="Tổng bài" /></div>
        </div>
        <div style={{ height: 14 }} />

        {/* Danh sách bài viết */}
        <div style={{ fontSize: 10.5, fontWeight: 800, letterSpacing: 1.2, color: pal.primary, textTransform: 'uppercase', padding: '0 2px 8px' }}>Bài viết của con</div>
        <div className="n2-scroll" style={{ flex: 1, minHeight: 0 }}>
          {entries.length === 0 && (
            <div style={{ padding: '26px 10px', textAlign: 'center', fontSize: 12.5, color: pal.textSecondary }}>
              Chưa có bài viết nào — viết dòng đầu tiên ở trên để bắt đầu chuỗi tu tập ghi nhận mỗi ngày 🙏
            </div>
          )}
          {entries.map(([key, text], i) => (
            <div key={key} style={{ marginTop: i ? 10 : 0 }}>
              <AppCard padding={13} color={key === today ? pal.primaryTint : undefined}>
                <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
                  <span style={{ fontSize: 11, fontWeight: 700, color: key === today ? pal.primaryDark : pal.textSecondary }}>{label(key)}</span>
                  {key === today && <span style={{ marginLeft: 8, fontSize: 10, fontWeight: 800, color: pal.primaryDark, padding: '2px 8px', borderRadius: 999, backgroundColor: alpha(pal.primary, 0.14) }}>Hôm nay</span>}
                </div>
                <div style={{ height: 6 }} />
                <div style={{ fontSize: 13.5, lineHeight: 1.6, color: pal.textPrimary, whiteSpace: 'pre-wrap' }}>{text}</div>
              </AppCard>
            </div>
          ))}
          <div style={{ height: 24 }} />
        </div>
        <span key={savedFlash} style={{ display: 'none' }} />
      </div>
    </div>
  );
}
