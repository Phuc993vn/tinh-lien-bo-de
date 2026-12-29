// CÁ NHÂN (port của lib/screens/ca_nhan.dart): khối hồ sơ Phật tử + 3 chỉ số thống kê,
// chọn giao diện 3 mẫu (đổi toàn app ngay lập tức) và nhóm Cài đặt: nhắc tu tập, giọng đọc kinh,
// cỡ chữ đọc kinh, âm thanh, rung phản hồi, phiên bản ứng dụng.
// Riêng của app này: ô "Thời khóa & ngày trai hôm nay" (thông báo trong ngày);
// v2.2.0: khối TÀI KHOẢN (đăng nhập / tạo nhanh chỉ bằng email hoặc SĐT — mỗi tài khoản có
// tiến trình & ví lá riêng trên máy, xem src/lib/accounts.js) + ô CHẾ ĐỘ QUẢN TRỊ (tài khoản
// "admin" + mật khẩu — bật để cộng lá vàng TÙY Ý vào ví, xem src/lib/admin.js).
import { useEffect, useRef, useState } from 'react';
import { useN2, Haptic } from '../ds';
import { usePalette, PALETTES, setTemplate, alpha } from '../palette';
import { useSettings, useEconomy } from '../data';
import { SectionHeader, StatTile, AppTile, AppSwitchRow, PillChip, Switch, SOFT_SHADOW } from '../ui';
import { illusUrl } from '../illus';
import { MIcon } from '../icons';
import { dialog, sheet, snack, closeSheet } from '../overlay';
import { showPending } from '../pending';
import { useShell } from '../shell';
import { useStore, store, dateKey } from '../../lib/store';
import { go } from '../../lib/router';
import { useBadgeCount, BADGES } from '../../lib/badges';
import { toLunar, canChiYear, canChiDay, traiInfo, PRACTICE_TIMES } from '../../lib/lunar';
import { setReaderRate } from '../../lib/tts';
import { useAccount, loginIdentity, logoutAccount, listAccounts } from '../../lib/accounts';
import { ADMIN_USER, adminLogin, adminSet, useAdmin, adminAddLeaves } from '../../lib/admin';
import { applyReminders, cancelReminders } from '../../lib/reminders';

const AVATAR = { ivory: 'm1_avatar', jade: 'm2_avatar', apricot: 'm3_avatar' };
const avatarUrl = (key) => illusUrl(AVATAR[key] || 'm1_avatar');
const FONT_OPTIONS = [16, 17, 18, 20, 22, 24];
const VERSE_FONT = "'Cormorant Garamond', Georgia, serif";
const APP_VERSION = '2.19.0'; // giữ đồng bộ versionName trong android/app/build.gradle + package.json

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
        <PillChip label="AI · Nữ (Google)" selected={draft.voice === 'ai'} onTap={() => set({ voice: 'ai' })} />
        <PillChip label="Giọng Nam (thiết bị)" selected={draft.voice === 'nam'} onTap={() => set({ voice: 'nam' })} />
        <PillChip label="Giọng Nữ (thiết bị)" selected={draft.voice === 'nu'} onTap={() => set({ voice: 'nu' })} />
      </div>
      <div style={{ height: 8 }} />
      <div style={{ fontSize: 11.5, lineHeight: 1.45, color: 'var(--n2-text-2)' }}>
        Giọng AI thu sẵn cho 26 bài kinh — nghe được cả khi máy không có giọng tiếng Việt (cần mạng lần đầu trên web).
        Giọng thiết bị đọc mọi văn bản bằng trình đọc của máy.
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

/** Nút dùng trong các bảng đáy của màn này (khớp màu từng mẫu qua palette). */
function SheetBtn({ label, icon, onClick, tone = 'primary', disabled = false, style }) {
  const pal = usePalette();
  const bg = tone === 'danger' ? pal.primaryTint : pal.primary;
  const fg = tone === 'danger' ? '#B3261E' : '#FFFFFF';
  return (
    <button
      type="button"
      className="n2-press"
      onClick={onClick}
      disabled={disabled}
      style={{ height: 46, borderRadius: 14, backgroundColor: bg, color: fg, fontSize: 14.5, fontWeight: 700, border: 'none', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, opacity: disabled ? 0.55 : 1, cursor: disabled ? 'default' : 'pointer', ...style }}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
}

/** Bảng TÀI KHOẢN: chưa đăng nhập → tạo nhanh / đăng nhập bằng email hoặc SĐT;
 *  đã đăng nhập → thông tin tài khoản + Đăng xuất về trạng thái Khách. */
function AccountSheetBody() {
  const pal = usePalette();
  const acct = useAccount();
  const [raw, setRaw] = useState('');
  const [err, setErr] = useState('');
  const fieldStyle = { background: pal.surfaceElevated, borderColor: err ? '#C0392B' : pal.border, color: pal.textPrimary };

  const submit = () => {
    Haptic.light();
    const r = loginIdentity(raw);
    if (!r.ok) {
      setErr(r.err);
      return;
    }
    closeSheet();
    snack(`Đã đăng nhập: ${r.display}${listAccounts().length > 1 ? '' : ' — tài khoản mới đã tạo'}`);
  };

  const head = (icon, title, sub) => (
    <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 14 }}>
      <div style={{ width: 40, height: 40, borderRadius: 12, backgroundColor: pal.primaryTint, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
        <MIcon name={icon} size={20} color={pal.primaryDark} />
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 16.5, fontWeight: 800, color: pal.textPrimary }}>{title}</div>
        {sub && <div style={{ fontSize: 11.5, color: pal.textSecondary, marginTop: 2 }}>{sub}</div>}
      </div>
    </div>
  );

  if (acct.id) {
    return (
      <div style={{ padding: '20px 20px 26px' }}>
        {head('person', acct.display || acct.id, `Thành viên từ ${fmtDate(acct.created) || 'hôm nay'}`)}
        <div style={{ padding: '12px 14px', borderRadius: 14, background: pal.primaryTint, fontSize: 12, lineHeight: 1.5, color: pal.textSecondary }}>
          Mỗi tài khoản có <b style={{ color: pal.textPrimary }}>tiến trình tu tập, ví lá vàng và cài đặt riêng</b> trên máy này. Đăng xuất để trở về trạng thái Khách.
        </div>
        <div style={{ height: 16 }} />
        <SheetBtn label="Đăng xuất" icon={<MIcon name="logout" size={17} />} tone="danger" onClick={() => {
          Haptic.light();
          logoutAccount();
          closeSheet();
          snack('Đã đăng xuất — trở về trạng thái Khách');
        }} />
      </div>
    );
  }

  return (
    <div style={{ padding: '20px 20px 26px' }}>
      {head('person', 'Đăng nhập / Tạo tài khoản', 'Tạo nhanh — chỉ cần email hoặc số điện thoại')}
      <input
        type="text"
        value={raw}
        autoFocus
        placeholder="Email hoặc số điện thoại"
        aria-label="Email hoặc số điện thoại"
        onChange={(e) => { setRaw(e.target.value); setErr(''); }}
        onKeyDown={(e) => { if (e.key === 'Enter') submit(); }}
        className="n2-field"
        style={fieldStyle}
      />
      {err && <div style={{ marginTop: 8, fontSize: 12, fontWeight: 600, color: '#C0392B' }}>{err}</div>}
      <div style={{ height: 14 }} />
      <SheetBtn label="Tiếp tục" onClick={submit} disabled={!raw.trim()} />
      <div style={{ height: 12 }} />
      <div style={{ fontSize: 11.5, lineHeight: 1.5, color: pal.textSecondary, textAlign: 'center' }}>
        Chưa có tài khoản? Nhập email/SĐT là tạo ngay.<br />Mỗi tài khoản có tiến trình và ví lá vàng riêng.
      </div>
    </div>
  );
}

/** Bảng đăng nhập QUẢN TRỊ: tài khoản cố định "admin" + mật khẩu (xem src/lib/admin.js). */
function AdminLoginSheetBody({ onOk }) {
  const pal = usePalette();
  const [pw, setPw] = useState('');
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    if (!pw || busy) return;
    setBusy(true);
    const ok = await adminLogin(pw);
    setBusy(false);
    if (!ok) {
      setErr('Mật khẩu không đúng');
      return;
    }
    adminSet(true);
    closeSheet();
    snack('Đã bật chế độ Quản trị');
    onOk?.();
  };

  return (
    <div style={{ padding: '20px 20px 26px' }}>
      <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 14 }}>
        <div style={{ width: 40, height: 40, borderRadius: 12, backgroundColor: pal.primaryTint, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <MIcon name="shield" size={20} color={pal.primaryDark} />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 16.5, fontWeight: 800, color: pal.textPrimary }}>Đăng nhập Quản trị</div>
          <div style={{ fontSize: 11.5, color: pal.textSecondary, marginTop: 2 }}>Tài khoản: {ADMIN_USER}</div>
        </div>
      </div>
      <input
        type="password"
        value={pw}
        autoFocus
        placeholder="Mật khẩu quản trị"
        aria-label="Mật khẩu quản trị"
        onChange={(e) => { setPw(e.target.value); setErr(''); }}
        onKeyDown={(e) => { if (e.key === 'Enter') submit(); }}
        className="n2-field"
        style={{ background: pal.surfaceElevated, borderColor: err ? '#C0392B' : pal.border, color: pal.textPrimary }}
      />
      {err && <div style={{ marginTop: 8, fontSize: 12, fontWeight: 600, color: '#C0392B' }}>{err}</div>}
      <div style={{ height: 14 }} />
      <SheetBtn label={busy ? 'Đang kiểm tra…' : 'Đăng nhập Quản trị'} onClick={submit} disabled={!pw || busy} />
    </div>
  );
}

/** Bảng QUẢN TRỊ (đã đăng nhập admin): cộng lá vàng TÙY Ý vào ví dùng chung + đăng xuất quản trị. */
function AdminPanelSheetBody() {
  const pal = usePalette();
  const wallet = useEconomy().wallet;
  const [amount, setAmount] = useState('');
  const add = (n) => {
    const v = adminAddLeaves(n);
    if (v > 0) {
      Haptic.light();
      snack(`Đã cộng ${v} lá vào ví — ví hiện có ${store.get().gild.leaves} lá`);
    }
  };

  return (
    <div style={{ padding: '20px 20px 26px' }}>
      <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 14 }}>
        <div style={{ width: 40, height: 40, borderRadius: 12, backgroundColor: pal.primaryTint, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <MIcon name="shield" size={20} color={pal.primaryDark} />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 16.5, fontWeight: 800, color: pal.textPrimary }}>Chế độ Quản trị</div>
          <div style={{ fontSize: 11.5, color: pal.textSecondary, marginTop: 2 }}>Tài khoản: {ADMIN_USER} · cộng lá tùy ý</div>
        </div>
      </div>
      <div style={{ padding: '12px 14px', borderRadius: 14, background: pal.primaryTint, display: 'flex', flexDirection: 'row', alignItems: 'baseline', gap: 8 }}>
        <span style={{ fontSize: 12.5, fontWeight: 600, color: pal.textSecondary }}>Ví lá hiện có</span>
        <span style={{ marginLeft: 'auto', fontSize: 17, fontWeight: 800, color: pal.primaryDark }}>{wallet} lá</span>
      </div>
      <div style={{ height: 14 }} />
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        {[10, 50, 100, 1000].map((n) => (
          <PillChip key={n} label={`+${n} lá`} onTap={() => add(n)} />
        ))}
      </div>
      <div style={{ height: 14 }} />
      <div style={{ display: 'flex', flexDirection: 'row', gap: 8 }}>
        <input
          type="number"
          inputMode="numeric"
          value={amount}
          placeholder="Số lá muốn cộng"
          aria-label="Số lá muốn cộng"
          onChange={(e) => setAmount(e.target.value)}
          className="n2-field"
          style={{ flex: 1, minWidth: 0, background: pal.surfaceElevated, borderColor: pal.border, color: pal.textPrimary }}
        />
        <button
          type="button"
          className="n2-press"
          onClick={() => { if (add(Number(amount))) setAmount(''); }}
          disabled={!Number(amount)}
          style={{ height: 44, padding: '0 18px', borderRadius: 14, backgroundColor: pal.primary, color: '#FFFFFF', fontSize: 14, fontWeight: 700, border: 'none', opacity: Number(amount) ? 1 : 0.55, cursor: Number(amount) ? 'pointer' : 'default', flexShrink: 0 }}
        >
          Cộng vào ví
        </button>
      </div>
      <div style={{ height: 18 }} />
      <SheetBtn label="Đăng xuất Quản trị" icon={<MIcon name="logout" size={17} />} tone="danger" onClick={() => {
        Haptic.light();
        adminSet(false);
        closeSheet();
        snack('Đã tắt chế độ Quản trị');
      }} />
    </div>
  );
}

/** Đọc file ảnh người dùng chọn → dataURL VUÔNG tối đa 320px, nén WebP/JPEG (~20–60KB) cho localStorage. */
function fileToAvatar(file) {
  return new Promise((resolve, reject) => {
    if (!file || !/^image\//.test(file.type || '')) return reject(new Error('Vui lòng chọn file ảnh'));
    if (file.size > 20 * 1024 * 1024) return reject(new Error('Ảnh quá lớn (trên 20MB) — chọn ảnh nhỏ hơn'));
    const fr = new FileReader();
    fr.onerror = () => reject(new Error('Không đọc được ảnh'));
    fr.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Ảnh không hợp lệ'));
      img.onload = () => {
        const S = 320;
        const c = document.createElement('canvas');
        c.width = S;
        c.height = S;
        const ctx = c.getContext('2d');
        const side = Math.min(img.width, img.height); // cắt giữa thành vuông (khớp ô tròn avatar)
        ctx.drawImage(img, (img.width - side) / 2, (img.height - side) / 2, side, side, 0, 0, S, S);
        let out = c.toDataURL('image/webp', 0.9);
        if (!out.startsWith('data:image/webp')) out = c.toDataURL('image/jpeg', 0.85);
        resolve(out);
      };
      img.src = String(fr.result);
    };
    fr.readAsDataURL(file);
  });
}

/** Bảng chọn khi đã có ảnh đại diện riêng: đổi ảnh khác / dùng lại ảnh mặc định. */
function AvatarSheetBody({ onPickFile }) {
  const pal = usePalette();
  return (
    <div style={{ padding: '20px 20px 26px' }}>
      <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 14 }}>
        <div style={{ width: 40, height: 40, borderRadius: 12, backgroundColor: pal.primaryTint, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <MIcon name="person" size={20} color={pal.primaryDark} />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 16.5, fontWeight: 800, color: pal.textPrimary }}>Ảnh đại diện</div>
          <div style={{ fontSize: 11.5, color: pal.textSecondary, marginTop: 2 }}>Tải ảnh của bạn lên — dùng cho cả 3 mẫu giao diện</div>
        </div>
      </div>
      <SheetBtn label="Chọn ảnh mới" icon={<MIcon name="edit" size={17} />} onClick={() => { closeSheet(); onPickFile(); }} />
      <div style={{ height: 10 }} />
      <SheetBtn label="Dùng lại ảnh mặc định" tone="danger" icon={<MIcon name="restart_alt" size={17} />} onClick={() => { store.update('ui', { avatar: '' }); closeSheet(); snack('Đã dùng lại ảnh đại diện mặc định'); }} />
    </div>
  );
}

/** Nội dung hộp thoại NHẮC TU TẬP (v2.3.0): bật/tắt + giờ nhắc sáng/tối — thông báo Android thật. */
function ReminderBody({ draft, set }) {
  const pal = usePalette();
  const timeField = (label, key) => (
    <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 10, padding: '9px 0', borderTop: `1px solid ${pal.border}` }}>
      <div style={{ flex: 1, fontSize: 13, fontWeight: 700, color: pal.textPrimary }}>{label}</div>
      <input
        type="time"
        value={draft[key]}
        disabled={!draft.on}
        onChange={(e) => set({ [key]: e.target.value })}
        aria-label={label}
        className="n2-field"
        style={{ width: 96, textAlign: 'center', background: pal.surfaceElevated, borderColor: pal.border, color: pal.textPrimary, opacity: draft.on ? 1 : 0.5, padding: '7px 8px' }}
      />
    </div>
  );
  return (
    <div>
      <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 10, paddingBottom: 6 }}>
        <div style={{ flex: 1, fontSize: 13, fontWeight: 700, color: pal.textPrimary }}>Bật nhắc tu tập hằng ngày</div>
        <Switch value={!!draft.on} onChanged={(v) => set({ on: v })} />
      </div>
      {timeField('Giờ nhắc sáng (công phu sớm)', 'morning')}
      {timeField('Giờ nhắc tối (công phu tối)', 'evening')}
      <div style={{ marginTop: 10, fontSize: 11, lineHeight: 1.5, color: pal.textSecondary }}>
        Thông báo hiện trên app Android (hệ thống sẽ hỏi quyền thông báo lần đầu). Trên web chỉ lưu cấu hình.
      </div>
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
  const acct = useAccount();
  const isAdminOn = useAdmin();
  const reminders = useStore((s) => s.reminders) || { on: false, morning: '', evening: '' };
  const badges = useBadgeCount();
  const draft = useRef({});
  const fileRef = useRef(null); // input chọn ảnh đại diện (ẩn)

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
    draft.current = { voice: ui.ttsVoice || 'ai', rate: ui.ttsRate ?? 0.45 };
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

  // ── Ảnh đại diện (v2.3.0): chạm ô avatar → tải ảnh riêng / đổi lại ──
  const avatarTap = () => {
    Haptic.light();
    if (!ui.avatar) {
      fileRef.current?.click();
      return;
    }
    sheet(<AvatarSheetBody onPickFile={() => fileRef.current?.click()} />, { safeBottom: true });
  };
  const onPickAvatar = async (e) => {
    const f = e.target.files?.[0];
    e.target.value = ''; // cho phép chọn lại cùng file
    if (!f) return;
    try {
      const out = await fileToAvatar(f);
      store.update('ui', { avatar: out });
      Haptic.light();
      snack('Đã cập nhật ảnh đại diện');
    } catch (err) {
      snack(err?.message || 'Không cập nhật được ảnh đại diện');
    }
  };

  // ── Nhắc tu tập (v2.3.0): cấu hình giờ + lên lịch thông báo Android thật ──
  const remindersDialog = async () => {
    const cur = store.get().reminders || { on: false, morning: '05:30', evening: '20:30' };
    draft.current = { ...cur };
    const i = await dialog({
      title: <div style={{ fontSize: 17, fontWeight: 800, color: pal.textPrimary }}>Nhắc tu tập hằng ngày</div>,
      body: <ReminderBody draft={draft.current} set={(p) => (draft.current = { ...draft.current, ...p })} />,
      actions: [
        { label: 'Đóng', textStyle: { fontWeight: 700, color: pal.textSecondary } },
        {
          label: 'Lưu',
          textStyle: { fontWeight: 800, color: pal.primary },
          onPress: async () => {
            const cfg = { on: !!draft.current.on, morning: draft.current.morning || '05:30', evening: draft.current.evening || '20:30' };
            store.update('reminders', cfg);
            if (cfg.on) {
              const ok = await applyReminders(cfg);
              snack(ok === true ? `Đã hẹn nhắc ${cfg.morning} · ${cfg.evening} hằng ngày` : ok === 'web' ? `Đã lưu giờ nhắc ${cfg.morning} · ${cfg.evening} — thông báo chạy trong app Android` : 'Chưa cấp quyền thông báo — bật lại trong Cài đặt hệ thống');
            } else {
              cancelReminders();
              snack('Đã tắt nhắc tu tập');
            }
          },
        },
      ],
    });
    return i;
  };

  const tileGap = <div style={{ height: 10 }} />;

  return (
    <div className="n2-scroll" style={{ position: 'absolute', inset: 0 }}>
      <div style={{ padding: `${top + 8 * s}px ${14 * s}px ${bottom + 8 * s}px` }}>
        <div style={{ height: 6 * s }} />
        <div style={{ fontSize: n2.dx(21), fontWeight: 800, color: pal.textPrimary }}>Cá nhân</div>
        <div style={{ height: 12 * s }} />

        {/* Khối hồ sơ: ảnh tròn 58 (chạm để tải ảnh riêng — v2.3.0) + tên + mốc "Tu tập từ ngày..." */}
        <div style={{ padding: 16, background: `linear-gradient(135deg, ${pal.surface} 0%, ${pal.primaryTint} 100%)`, borderRadius: 22, border: `1px solid ${pal.border}`, boxShadow: SOFT_SHADOW, display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
          <button
            type="button"
            onClick={avatarTap}
            aria-label={ui.avatar ? 'Đổi hoặc xoá ảnh đại diện' : 'Tải ảnh đại diện riêng'}
            className="n2-press"
            style={{ position: 'relative', width: 58, height: 58, borderRadius: '50%', border: `1px solid ${alpha(pal.primary, 0.4)}`, overflow: 'visible', flexShrink: 0, padding: 0, backgroundColor: 'transparent' }}
          >
            <div style={{ width: '100%', height: '100%', borderRadius: '50%', overflow: 'hidden', boxSizing: 'border-box' }}>
              <img src={ui.avatar || avatarUrl(pal.key)} alt="" draggable={false} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
            </div>
            {/* huy hiệu bút chì góc dưới-phải: dấu hiệu có thể đổi ảnh */}
            <span style={{ position: 'absolute', right: -3, bottom: -3, width: 20, height: 20, borderRadius: '50%', backgroundColor: pal.primary, border: `2px solid ${pal.surface}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <MIcon name="edit" size={10} color="#FFFFFF" />
            </span>
          </button>
          <input ref={fileRef} type="file" accept="image/*" onChange={onPickAvatar} style={{ display: 'none' }} aria-hidden="true" />
          <div style={{ width: 12 }} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 16, fontWeight: 800, color: pal.textPrimary, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{name}</div>
            <div style={{ height: 3 }} />
            <div style={{ fontSize: 11.5, color: pal.textSecondary }}>Tu tập từ ngày {fmtDate(since)}</div>
          </div>
          {isAdminOn && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 4, padding: '5px 10px', borderRadius: 999, backgroundColor: pal.primaryTint, border: `1px solid ${alpha(pal.primary, 0.45)}`, flexShrink: 0 }}>
              <MIcon name="shield" size={12} color={pal.primaryDark} />
              <span style={{ fontSize: 10, fontWeight: 800, color: pal.primaryDark }}>Quản trị</span>
            </div>
          )}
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

        {/* TÀI KHOẢN (v2.2.0): đăng nhập / tạo nhanh bằng email hoặc SĐT — mỗi tài khoản có tiến trình & ví lá riêng */}
        <SectionHeader title="Tài khoản" />
        <AppTile
          leading={<IconBox name="person" />}
          title={acct.id ? acct.display || acct.id : 'Đăng nhập / tạo tài khoản'}
          subtitle={acct.id ? `Thành viên từ ${fmtDate(acct.created) || 'hôm nay'} · dữ liệu riêng của bạn` : 'Tạo nhanh chỉ bằng email hoặc số điện thoại'}
          onTap={() => {
            Haptic.light();
            sheet(<AccountSheetBody />, { safeBottom: true });
          }}
        />

        {/* THÀNH TỰU (v2.3.0): huy hiệu theo tiến độ tu tập thực tế (src/lib/badges.js) */}
        <SectionHeader title="Thành tựu" />
        <AppTile
          leading={<IconBox name="check_circle" />}
          title="Huy hiệu tu tập"
          subtitle={`${badges.unlocked}/${BADGES.length} huy hiệu · động lực mỗi ngày`}
          trailing={badges.unlocked > 0 ? <span style={{ fontSize: 11, fontWeight: 800, color: pal.primaryDark }}>{badges.unlocked}</span> : undefined}
          onTap={() => {
            Haptic.light();
            go('thanhtuu');
          }}
        />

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
        {/* NHẮC TU TẬP (v2.3.0): thông báo Android thật — xem src/lib/reminders.js */}
        <AppTile leading={<IconBox name="alarm" />} title="Nhắc tu tập hằng ngày" subtitle={reminders.on ? `Đang bật · ${reminders.morning} sáng · ${reminders.evening} tối` : 'Chọn giờ nhắc mỗi ngày'} onTap={() => { Haptic.light(); remindersDialog(); }} />
        {tileGap}
        <AppTile leading={<IconBox name="record_voice_over" />} title="Giọng đọc kinh (AI · Nam/Nữ · tốc độ)" subtitle={`Giọng ${ui.ttsVoice === 'ai' ? 'AI · Nữ (Google)' : ui.ttsVoice === 'nam' ? 'Nam' : 'Nữ'} · ${Math.round((ui.ttsRate ?? 0.45) * 100)}%`} onTap={ttsDialog} />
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
        {tileGap}
        {/* CHẾ ĐỘ QUẢN TRỊ (v2.2.0): tài khoản "admin" + mật khẩu — cộng lá vàng tùy ý vào ví */}
        <AppTile
          leading={<IconBox name="shield" />}
          title="Chế độ Quản trị"
          subtitle={isAdminOn ? 'Đang bật · cộng lá vàng tùy ý vào ví' : 'Đăng nhập bằng mật khẩu quản trị'}
          trailing={isAdminOn ? <span style={{ fontSize: 11, fontWeight: 800, color: pal.primaryDark }}>BẬT</span> : undefined}
          onTap={() => {
            Haptic.light();
            if (isAdminOn) sheet(<AdminPanelSheetBody />, { safeBottom: true });
            else sheet(<AdminLoginSheetBody onOk={() => sheet(<AdminPanelSheetBody />, { safeBottom: true })} />, { safeBottom: true });
          }}
        />
        <div style={{ height: 8 }} />
      </div>
    </div>
  );
}
