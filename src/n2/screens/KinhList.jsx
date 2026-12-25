// KINH SÁCH (port của lib/screens/kinh_list.dart): tiêu đề + bộ đếm tổng số · thanh tìm kiếm
// 'Tìm kinh, chú...' · chip lọc theo loại · thẻ kinh với minh họa quyển kinh + số chương + badge loại.
// Kho kinh của app này gồm 10 bài (src/data/sutras.js) thay cho 86 bộ kinh của N2.
import { useEffect, useState } from 'react';
import { useN2, Haptic } from '../ds';
import { usePalette } from '../palette';
import { useSutras, SUTRA_TABS, openSutra } from '../data';
import { AppCard, PillChip, ChipRow, BadgePill } from '../ui';
import { IllusIconBox, IllusEmpty } from '../illus';
import { MIcon } from '../icons';
import { completeQuest } from '../../lib/economy';
import { back } from '../../lib/router';

export default function KinhList() {
  const n2 = useN2();
  const pal = usePalette();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('all');
  const items = useSutras(filter, query);
  const total = useSutras().length;

  // Nhiệm vụ ngày: 'Mở màn Kinh sách và đọc một kinh'
  useEffect(() => {
    completeQuest('q_xemkinh');
  }, []);

  return (
    <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', paddingTop: n2.top, paddingLeft: 16, paddingRight: 16 }}>
      {/* Nút quay lại BÊN TRÁI (v2.4.1) + tiêu đề 'Kinh sách' + bộ đếm tổng số */}
      <div style={{ paddingTop: 6, paddingBottom: 12, display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
        {/* nút quay lại (bản N2 dùng nút Back của hệ thống; trên web cần nút nhìn thấy được) */}
        <button type="button" onClick={() => back()} aria-label="Quay lại" style={{ width: 36, height: 36, borderRadius: 14, backgroundColor: pal.surface, border: `1px solid ${pal.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0, flexShrink: 0 }}>
          <MIcon name="arrow_back" size={16} color={pal.primaryDark} />
        </button>
        <div style={{ width: 10 }} />
        <span style={{ fontSize: 24, fontWeight: 800, color: pal.textPrimary }}>Kinh sách</span>
        <div style={{ marginLeft: 10, padding: '5px 11px', backgroundColor: pal.primaryTint, borderRadius: 999, border: `1px solid ${pal.border}` }}>
          <span style={{ fontSize: 10.5, fontWeight: 800, color: pal.primaryDark }}>{total} bộ kinh</span>
        </div>
        <div style={{ flex: 1 }} />
      </div>

      {/* Thanh tìm kiếm bo tròn nền surfaceElevated */}
      <div style={{ height: 48, backgroundColor: pal.surfaceElevated, borderRadius: 16, border: `1px solid ${pal.border}`, display: 'flex', flexDirection: 'row', alignItems: 'center', boxSizing: 'border-box' }}>
        <div style={{ width: 14 }} />
        <MIcon name="search" size={20} color={pal.textSecondary} />
        <div style={{ width: 9 }} />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Tìm kinh, chú..."
          aria-label="Tìm kinh"
          style={{ flex: 1, minWidth: 0, fontSize: 13.5, color: pal.textPrimary, height: '100%' }}
        />
        {query ? (
          <button type="button" onClick={() => setQuery('')} aria-label="Xoá từ khoá" style={{ padding: 11, display: 'flex' }}>
            <MIcon name="close" size={18} color={pal.textSecondary} />
          </button>
        ) : (
          <div style={{ width: 10 }} />
        )}
      </div>
      <div style={{ height: 10 }} />
      <ChipRow>
        {SUTRA_TABS.map((t) => (
          <PillChip
            key={t.id}
            label={t.label}
            selected={filter === t.id}
            onTap={() => {
              Haptic.selection();
              setFilter(t.id);
            }}
          />
        ))}
      </ChipRow>
      <div style={{ height: 10 }} />

      <div className="n2-scroll" style={{ flex: 1, minHeight: 0 }}>
        {items.length === 0 ? (
          <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <IllusEmpty title="Không tìm thấy kinh phù hợp" subtitle="Thử từ khóa khác hoặc chọn lại bộ lọc nhé." />
          </div>
        ) : (
          <div style={{ paddingBottom: 130 }}>
            {items.map((k, i) => (
              <div key={k.id} style={{ marginTop: i ? 10 : 0 }}>
                <AppCard
                  padding={13}
                  onTap={() => {
                    Haptic.light();
                    openSutra(k.id);
                  }}
                >
                  <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
                    <IllusIconBox subject="sutra" size={42} illus={34} />
                    <div style={{ width: 12 }} />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 14.5, lineHeight: 1.25, fontWeight: 700, color: pal.textPrimary, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{k.title}</div>
                      <div style={{ height: 5 }} />
                      <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
                        <span style={{ fontSize: 11.5, color: pal.textSecondary }}>{k.sections} chương{k.reads ? ` · ${k.reads} lượt đọc` : ''}</span>
                        <div style={{ flex: 1 }} />
                        <BadgePill text={k.cat} />
                      </div>
                    </div>
                    <div style={{ width: 6 }} />
                    <MIcon name="chevron_right" size={22} color={pal.primary} />
                  </div>
                </AppCard>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
