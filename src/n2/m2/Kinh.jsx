// MẪU 2 · s2 — KINH SÁCH (port của lib/m2/kinh.dart): H1 + tìm kiếm, ô tìm pill, chip loại,
// thẻ trắng bo góc + ảnh m2_book, nút nổi "Đọc kinh". Dữ liệu: 10 bài kinh của app (src/data/sutras.js).
import { useRef, useState } from 'react';
import { useN2, Haptic } from '../ds';
import { useShell } from '../shell';
import { useStore } from '../../lib/store';
import { useSutras, openSutra, SUTRA_TABS } from '../data';
import { Illus } from '../illus';
import { MIcon } from '../icons';
import { M2C, M2Card, M2Chip, useM2Text } from './parts';

export default function Kinh() {
  const n2 = useN2();
  const m = n2.m2;
  const t = useM2Text();
  const { top, bottom } = useShell();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('all'); // id của chip lọc (theo SUTRA_TABS)
  const inputRef = useRef(null);
  const lastId = useStore((s) => s.sutra.last);

  const items = useSutras(filter, query);
  const all = useSutras('all');

  // Nút nổi "Đọc kinh": kinh đọc gần nhất → kinh đầu danh sách
  const readLast = () => {
    if (!all.length) return;
    const k = all.find((x) => x.id === lastId);
    openSutra((k || all[0]).id);
  };

  const open = (k) => openSutra(k.id); // rung phản hồi do M2Card tự gọi khi chạm

  return (
    <div style={{ position: 'absolute', inset: 0, backgroundColor: M2C.bg, display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', flexShrink: 0, paddingTop: top }}>
        {/* ── H1 "Kinh sách" + icon tìm kiếm ── */}
        <div style={{ alignSelf: 'stretch', height: m(19) + m(56), boxSizing: 'border-box', paddingLeft: m(25), paddingRight: m(12), paddingTop: m(19), display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
          <div style={{ flex: 1, minWidth: 0, ...t(33, { weight: 800 }), whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>Kinh sách</div>
          <button
            type="button"
            aria-label="Tìm kiếm"
            onClick={() => {
              Haptic.light();
              inputRef.current?.focus();
            }}
            style={{ width: 44, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}
          >
            <MIcon name="search" size={m(36)} color={M2C.ink} />
          </button>
        </div>
        <div style={{ height: m(19) }} />

        {/* ── Ô tìm kiếm pill viền mint (lọc thật) ── */}
        <div style={{ alignSelf: 'stretch', paddingLeft: m(25), paddingRight: m(25) }}>
          <div
            style={{
              height: m(56),
              backgroundColor: '#FFFFFF',
              borderRadius: 999,
              border: `1.2px solid ${M2C.searchBorder}`,
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              boxSizing: 'border-box',
            }}
          >
            <div style={{ width: m(13) }} />
            <MIcon name="search" size={m(29)} color={M2C.searchIcon} />
            <div style={{ width: m(9) }} />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm kiếm kinh sách, bài pháp..."
              aria-label="Tìm kiếm kinh sách"
              style={{ flex: 1, minWidth: 0, ...t(19), height: 'auto', lineHeight: 'normal' }}
            />
            {query ? (
              <button
                type="button"
                aria-label="Xoá từ khoá"
                onClick={() => setQuery('')}
                style={{ padding: m(10), display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              >
                <MIcon name="close" size={m(20)} color={M2C.searchIcon} />
              </button>
            ) : (
              <div style={{ width: m(17) }} />
            )}
          </div>
        </div>
        <div style={{ height: m(24) }} />

        {/* ── Hàng chip loại kinh ── */}
        <div className="n2-row" style={{ alignSelf: 'stretch', height: m(36), alignItems: 'center', paddingLeft: m(25) }}>
          {SUTRA_TABS.map((c, i) => (
            <div key={c.id} style={{ marginRight: i === SUTRA_TABS.length - 1 ? 0 : m(11), display: 'flex', alignItems: 'center', flexShrink: 0 }}>
              <M2Chip label={c.label} selected={filter === c.id} onTap={() => setFilter(c.id)} />
            </div>
          ))}
        </div>
      </div>

      {/* ── Danh sách bài kinh ── */}
      {items.length === 0 ? (
        <div style={{ flex: 1, minHeight: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: m(28) }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <MIcon name="search_off" size={44} color={M2C.teal} />
            <div style={{ height: 12 }} />
            <div style={{ ...t(18, { weight: 700 }), textAlign: 'center' }}>Không tìm thấy kinh phù hợp</div>
            <div style={{ height: 5 }} />
            <div style={{ ...t(15, { color: M2C.ink2 }), textAlign: 'center' }}>Thử từ khóa khác hoặc chọn lại bộ lọc nhé.</div>
          </div>
        </div>
      ) : (
        <div className="n2-scroll" style={{ flex: 1, minHeight: 0, paddingTop: m(28), paddingBottom: bottom + 16 }}>
          {items.map((k, i) => (
            <div key={k.id} style={{ paddingLeft: m(25), paddingRight: m(25), marginTop: i ? m(16) : 0 }}>
              <KinhCard k={k} onTap={() => open(k)} />
            </div>
          ))}
        </div>
      )}

      {/* ── Nút nổi pill "Đọc kinh" — góc dưới phải, trên thanh nav ── */}
      <button
        type="button"
        onClick={readLast}
        className="n2-press"
        style={{
          position: 'absolute',
          right: m(25),
          bottom: bottom + m(17),
          height: m(61),
          padding: `0 ${m(20)}px`,
          backgroundColor: M2C.teal,
          borderRadius: 999,
          boxShadow: '0 6px 18px rgba(74,150,137,0.25)',
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <MIcon name="volume_up" size={m(26)} color="#FFFFFF" />
        <div style={{ width: m(9) }} />
        <span style={t(19, { weight: 600, color: '#FFFFFF', whiteSpace: 'nowrap' })}>Đọc kinh</span>
      </button>
    </div>
  );
}

/** Thẻ kinh: ô icon mint m2_book + tên + badge loại + • dòng phụ. */
function KinhCard({ k, onTap }) {
  const n2 = useN2();
  const m = n2.m2;
  const t = useM2Text();
  const sub = `• ${k.note}${k.reads ? ` · ${k.reads} lượt đọc` : ''}`;
  return (
    <M2Card radiusPx={12} padding={19} onTap={onTap} style={{ display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
      <Illus name="m2_book" />
      <div style={{ width: m(19) }} />
      <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
        <div style={{ ...t(22, { weight: 700, height: 1.2, maxLines: 2, overflow: 'ellipsis' }) }}>{k.title}</div>
        <div style={{ height: m(7) }} />
        <div style={{ alignSelf: 'stretch', display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
          <div style={{ flex: '0 1 auto', minWidth: 0, padding: `${m(3.9)}px ${m(7)}px`, backgroundColor: M2C.badgeBg, borderRadius: m(5), boxSizing: 'border-box', ...t(14.5, { color: M2C.badgeText, maxLines: 1, overflow: 'ellipsis' }) }}>{k.cat}</div>
          <div style={{ width: m(13), flexShrink: 0 }} />
          <div style={{ flex: '0 1 auto', minWidth: 0, ...t(15, { color: M2C.subText, maxLines: 1, overflow: 'ellipsis' }) }}>{sub}</div>
        </div>
      </div>
    </M2Card>
  );
}
