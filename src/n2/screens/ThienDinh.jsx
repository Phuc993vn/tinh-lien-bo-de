// THIỀN ĐỊNH (port của lib/screens/meditation.dart): chọn thời lượng 5–30 phút, vòng đếm ngược lớn
// viền vàng + hiệu ứng vòng thở, chuông mở / đóng phiên, ghi số phút thiền
// thực tế vào công phu hôm nay. Riêng của app này: chọn âm nền ngay trên màn — 11 lựa chọn
// (chuông/suối/mưa/tĩnh + 6 bài thật CC0 v2.5.0 + im lặng), đổi được cả trong lúc đang thiền.
// v2.16.0 (ý tưởng #1): NHỊP THỞ DẪN THIỀN — vòng hào quang phồng–xẹp theo nhịp chọn:
// Đều 4–4 · Vuông 4·4·4·4 · Thư giãn 4·7·8, nhãn từng pha (Hít vào/Giữ/Thở ra/Nghỉ nhẹ).
import { useEffect, useRef, useState } from 'react';
import { useN2, Haptic } from '../ds';
import { usePalette } from '../palette';
import { useSettings, useEconomy } from '../data';
import { SubviewBar, PillChip, AppSwitchRow, PrimaryButton, GhostButton, SolidButton } from '../ui';
import { ThemeIllus, IllusIconBox } from '../illus';
import { snack } from '../overlay';
import { back } from '../../lib/router';
import { session, startSession, pauseSession, resumeSession, endSession, remainingNow, setFinishListener } from '../../lib/meditationSession';
import { store, useStore } from '../../lib/store';
import { playBell } from '../../lib/audio';

const DURATIONS = [5, 10, 15, 20, 30];
/** Âm nền trong lúc thiền: 4 âm tổng hợp của app (lib/audio.js) + 6 bài thật CC0 phát từ file
 *  (public/audio – id trùng AMBIENCE_FILES trong n2/data.js, v2.5.0) + im lặng. */
const SOUNDS = [
  { id: 'bell', label: 'Tiếng chuông' },
  { id: 'stream', label: 'Suối chảy' },
  { id: 'rain', label: 'Mưa nhẹ' },
  { id: 'zen', label: 'Nhạc tĩnh' },
  { id: 'bat-thien', label: 'Bát thiền' },
  { id: 'bat-tay-tang', label: 'Bát Tây Tạng' },
  { id: 'tan-am', label: 'Tánh âm 432' },
  { id: 'song-bien', label: 'Sóng êm' },
  { id: 'truong-am', label: 'Trường âm' },
  { id: 'chieu-som', label: 'Chim sớm' },
  { id: '', label: 'Im lặng' },
];
const BREATH_MS = 4000;
/** Nhịp thở dẫn thiền (v2.16.0): mỗi pha có thời lượng chuyển (ms) + tỉ lệ phồng (to)
 *  + nhãn. Vòng hào quang co giãn mượt theo đúng giây từng pha. */
const RHYTHMS = {
  '4-4': {
    label: 'Đều 4–4',
    phases: [
      { ms: 4000, to: 1.06, t: 'Hít vào…' },
      { ms: 4000, to: 0.68, t: 'Thở ra…' },
    ],
  },
  '4-4-4-4': {
    label: 'Vuông 4·4·4·4',
    phases: [
      { ms: 4000, to: 1.06, t: 'Hít vào…' },
      { ms: 4000, to: 1.06, t: 'Giữ…' },
      { ms: 4000, to: 0.68, t: 'Thở ra…' },
      { ms: 4000, to: 0.68, t: 'Nghỉ nhẹ…' },
    ],
  },
  '4-7-8': {
    label: 'Thư giãn 4·7·8',
    phases: [
      { ms: 4000, to: 1.06, t: 'Hít vào…' },
      { ms: 7000, to: 1.06, t: 'Giữ…' },
      { ms: 8000, to: 0.68, t: 'Thở ra…' },
    ],
  },
};
const BREATH_KEYS = Object.keys(RHYTHMS);

const mmss = (t) => `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`;

export default function ThienDinh() {
  const n2 = useN2();
  const pal = usePalette();
  const ui = useSettings();
  const eco = useEconomy();
  const med = useStore((s) => s.meditation);
  const status = session.use((s) => s.status);
  const [secsLeft, setSecsLeft] = useState(0);
  const [secsTotal, setSecsTotal] = useState(0);
  const [breathPhase, setBreathPhase] = useState(0); // chỉ số pha trong RHYTHMS
  const latest = useRef({});
  latest.current = { sound: ui.sound, bellOpen: med.bellOpen, bellClose: med.bellClose };

  const running = status === 'running';
  const paused = status === 'paused';
  const busy = running || paused;

  // Đồng hồ đếm ngược theo thời gian thực
  useEffect(() => {
    if (!busy) return undefined;
    const upd = () => setSecsLeft(remainingNow());
    upd();
    const t = setInterval(upd, 250);
    return () => clearInterval(t);
  }, [busy, secsTotal]);

  // Khi bắt đầu một phiên ở chỗ khác (ví dụ từ tab Tu tập) → lấy đủ mốc thời gian
  useEffect(() => {
    if (running && !secsTotal) setSecsTotal(session.get().total);
  }, [running, secsTotal]);

  // Nhịp thở dẫn thiền (v2.16.0): máy pha theo nhịp chọn — chỉ chạy khi đang thiền;
  // đổi nhịp giữa phiên tự bắt đầu lại chu kỳ từ pha "Hít vào".
  const breathKey = med.breath && RHYTHMS[med.breath] ? med.breath : '4-4';
  const rhythm = RHYTHMS[breathKey];
  // chỉ số pha an toàn: đổi nhịp giữa phiên có thể để lại chỉ số vượt mảng mới
  const phaseIdx = Math.min(breathPhase, rhythm.phases.length - 1);
  const curPhase = rhythm.phases[phaseIdx];
  useEffect(() => {
    if (!running) return undefined;
    setBreathPhase(0);
    let i = 0;
    let to = 0;
    const step = () => {
      i = (i + 1) % RHYTHMS[breathKey].phases.length;
      setBreathPhase(i);
      to = setTimeout(step, RHYTHMS[breathKey].phases[i].ms);
    };
    to = setTimeout(step, RHYTHMS[breathKey].phases[0].ms);
    return () => clearTimeout(to);
  }, [running, breathKey]);

  const ring = (base = 440) => {
    if (latest.current.sound) playBell(0.6, base);
  };

  // Kết thúc phiên (hết giờ hoặc bấm dừng) – chuông đóng phiên + ghi phút
  const finish = (auto) => {
    if (latest.current.bellClose) ring();
    const mins = endSession();
    setSecsTotal(0);
    setSecsLeft(0);
    snack(auto ? `Hoàn thành phiên thiền · đã ghi nhận ${mins} phút` : mins ? `Kết thúc phiên · đã ghi nhận ${mins} phút thiền hôm nay` : 'Kết thúc phiên · chưa đủ 1 phút để ghi nhận');
  };
  useEffect(() => {
    setFinishListener((_, auto) => finish(auto));
    return () => setFinishListener(null);
  }, []);

  const start = (min, sounds) => {
    Haptic.light();
    if (sounds) store.update('meditation', { sounds });
    setSecsTotal(min * 60);
    setSecsLeft(min * 60);
    startSession(min);
    if (latest.current.bellOpen) ring(); // chuông mở phiên
  };

  // Mở từ thư viện âm thanh (tab Tu tập Mẫu 1): phiên có sẵn âm nền và thời lượng, bắt đầu ngay
  useEffect(() => {
    const raw = sessionStorage.getItem('tlbd.thien.autostart');
    if (!raw) return;
    sessionStorage.removeItem('tlbd.thien.autostart');
    try {
      const v = JSON.parse(raw);
      store.update('meditation', { duration: v.minutes, sounds: v.sounds });
      start(v.minutes, v.sounds);
    } catch {
      /* bỏ qua */
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const minutes = med.duration || 10;
  const soundId = med.sounds?.[0] ?? 'bell';
  const value = secsTotal > 0 ? Math.max(0, Math.min(1, secsLeft / secsTotal)) : 1;
  const statusText = running ? 'Đang thiền' : paused ? 'Tạm dừng' : 'Sẵn sàng';
  const timeText = busy ? mmss(secsLeft) : `${minutes}:00`;

  // vòng đếm ngược 232px, nét 7px
  const R = (232 - 7) / 2;
  const C = 2 * Math.PI * R;

  return (
    <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', paddingTop: n2.top, paddingBottom: n2.bottom, paddingLeft: 16, paddingRight: 16, boxSizing: 'border-box' }}>
      <div style={{ paddingTop: 8, paddingBottom: 16, display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0 }}>
        <SubviewBar title="Thiền định" onBack={() => back()} />
        <div style={{ height: 16 }} />
        {/* 5 chip thời lượng: 5p · 10p · 15p · 20p · 30p */}
        <div style={{ display: 'flex', flexDirection: 'row' }}>
          {DURATIONS.map((m, i) => (
            <div key={m} style={{ marginLeft: i ? 8 : 0 }}>
              <PillChip
                label={`${m}p`}
                selected={minutes === m}
                onTap={() => {
                  if (busy) return; // trong phiên đang chạy: không đổi thời lượng
                  Haptic.selection();
                  store.update('meditation', { duration: m });
                }}
              />
            </div>
          ))}
        </div>

        {/* Nhịp thở dẫn thiền (v2.16.0): đổi được cả trong phiên (tự bắt đầu lại chu kỳ) */}
        <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', marginTop: 12 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: pal.textSecondary, marginRight: 8, flexShrink: 0 }}>Nhịp thở</div>
          {BREATH_KEYS.map((k, i) => (
            <div key={k} style={{ marginLeft: i ? 6 : 0 }}>
              <PillChip
                label={RHYTHMS[k].label}
                selected={breathKey === k}
                onTap={() => {
                  Haptic.selection();
                  store.update('meditation', { breath: k });
                }}
              />
            </div>
          ))}
        </div>

        {/* Vòng đếm ngược lớn + vòng thở + trạng thái */}
        <div style={{ flex: 1, minHeight: 0, position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          {/* Âm nền trong lúc thiền (thêm của app này) – đặt ở vùng trống phía trên vòng đếm ngược */}
          <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', position: 'absolute', top: 12, left: 0, right: 0 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: pal.textSecondary, marginRight: 8, flexShrink: 0 }}>Âm nền</div>
            <div className="n2-row" style={{ height: 32, alignItems: 'center' }}>
              {SOUNDS.map((s, i) => (
                <div key={s.id || 'none'} style={{ marginRight: i === SOUNDS.length - 1 ? 0 : 6 }}>
                  <PillChip label={s.label} selected={soundId === s.id} onTap={() => store.update('meditation', { sounds: s.id ? [s.id] : [] })} style={{ padding: '5px 10px' }} />
                </div>
              ))}
            </div>
          </div>

          <div style={{ position: 'relative', width: 260, height: 260, flexShrink: 0 }}>
            {/* Vòng hào quang thở: phồng–xẹp theo đúng giây của pha đang chạy (v2.16.0) */}
            <div
              style={{
                position: 'absolute',
                left: 14,
                top: 14,
                width: 232,
                height: 232,
                borderRadius: '50%',
                background: `radial-gradient(circle at 50% 50%, ${pal.halo} 0%, ${pal.haloEnd} 92%)`,
                border: `1px solid ${pal.border}`,
                boxSizing: 'border-box',
                transform: running ? `scale(${curPhase.to})` : 'scale(0.9)',
                transition: `transform ${running ? curPhase.ms : 400}ms ease-in-out`,
              }}
            />
            <svg width={232} height={232} viewBox="0 0 232 232" style={{ position: 'absolute', left: 14, top: 14, transform: 'rotate(-90deg)' }} aria-hidden="true">
              <circle cx={116} cy={116} r={R} fill="none" stroke={pal.ringTrack} strokeWidth={7} />
              <circle cx={116} cy={116} r={R} fill="none" stroke={pal.primary} strokeWidth={7} strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - value)} />
            </svg>
            <div style={{ position: 'absolute', left: 14, top: 14, width: 232, height: 232, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
              <ThemeIllus subject="meditator" h={74} />
              <div style={{ height: 4 }} />
              <div style={{ fontSize: 36, fontWeight: 800, color: pal.primaryDark, lineHeight: 1.2 }}>{timeText}</div>
              <div style={{ height: 4 }} />
              <div style={{ fontSize: 11, fontWeight: 700, color: pal.textSecondary }}>{statusText}</div>
              <div style={{ height: 4 }} />
              <div style={{ fontSize: 12.5, fontWeight: 600, color: pal.secondary, opacity: running ? 1 : 0, transition: 'opacity .3s' }}>{curPhase.t}</div>
            </div>
          </div>
          <div style={{ height: 12 }} />
          <div style={{ fontSize: 11, color: pal.textSecondary }}>Mục tiêu hôm nay: 30 phút · Đã thiền {eco.medMin} phút</div>
        </div>

        {/* Công tắc chuông mở / đóng phiên (icon = ảnh bitmap theo mẫu) */}
        <AppSwitchRow
          leading={<IllusIconBox subject="bell" size={34} illus={28} radius={10} />}
          title="Chuông mở phiên"
          value={!!med.bellOpen}
          onChanged={(v) => {
            Haptic.selection();
            store.update('meditation', { bellOpen: v });
          }}
        />
        <div style={{ height: 10 }} />
        <AppSwitchRow
          leading={<IllusIconBox subject="singing_bowl" size={34} illus={28} radius={10} />}
          title="Chuông đóng phiên"
          value={!!med.bellClose}
          onChanged={(v) => {
            Haptic.selection();
            store.update('meditation', { bellClose: v });
          }}
        />
        <div style={{ height: 12 }} />

        {/* CTA: Bắt đầu thiền ⇄ Tạm dừng/Tiếp tục + Kết thúc phiên */}
        {!busy ? (
          <PrimaryButton height={54} onTap={() => start(minutes)}>
            Bắt đầu thiền
          </PrimaryButton>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'row' }}>
            <div style={{ flex: 1 }}>
              <GhostButton
                height={54}
                onTap={() => {
                  Haptic.light();
                  if (running) pauseSession();
                  else resumeSession();
                }}
              >
                {running ? 'Tạm dừng' : 'Tiếp tục'}
              </GhostButton>
            </div>
            <div style={{ width: 10 }} />
            <div style={{ flex: 2 }}>
              <SolidButton color={pal.primaryDark} height={54} onTap={() => finish(false)}>
                Kết thúc phiên
              </SolidButton>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
