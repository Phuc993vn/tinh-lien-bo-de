// Khung app + thanh điều hướng đáy dựng theo ĐÚNG mockup từng mẫu (port của lib/fit/shell.dart).
//   Mẫu 1 (ivory)   frosted trắng mờ, gạch chỉ báo vàng bên trái, 4 tab
//   Mẫu 2 (jade)    trắng tinh, gạch chỉ báo ngọc phía trên, 4 tab
//   Mẫu 3 (apricot) trắng ấm, gạch chỉ báo vàng-cam, 5 tab
import { createContext, useContext } from 'react';
import { useN2 } from './ds';
import { usePalette } from './palette';
import { Illus, illusDesign } from './illus';

/** Toạ độ theo dp chuẩn 390 (đo từ mockup). */
const NAV_STYLES = {
  // Mẫu 1 — nav y918..992 (px, màn 493 rộng): chỉ báo 15→110, icon tâm 955, nhãn 976
  ivory: {
    inset: 15 * (390 / 493),
    barW: 95 * (390 / 493),
    barH: 3 * (390 / 493),
    iconC: 37 * (390 / 493),
    labelC: 58 * (390 / 493),
    contentH: 74 * (390 / 493),
    labelSize: 13.4 * (390 / 493),
    bar: '#CBA55F',
    active: '#B39A66',
    inactive: '#6E6E6C',
    line: 'rgba(184,130,42,0.10)',
    bg: '#FFFFFF',
    bgAlpha: 0.84,
    blur: 18,
  },
  // Mẫu 2 — nav y878..950 (px, màn 492 rộng): chỉ báo 14→112, icon tâm 912, nhãn 937
  jade: {
    inset: 14 * (390 / 492),
    barW: 98 * (390 / 492),
    barH: 3 * (390 / 492),
    iconC: 34.5 * (390 / 492),
    labelC: 59 * (390 / 492),
    contentH: 72 * (390 / 492),
    labelSize: 13.5 * (390 / 492),
    bar: '#2C8C82',
    active: '#0F766E',
    inactive: '#5E7470',
    line: '#D9E8E6',
    bg: '#FFFFFF',
    bgAlpha: 0.95,
    blur: 14,
  },
  // Mẫu 3 — nav y1003..1064 (px, màn 514 rộng): chỉ báo 25→90, icon tâm 1031, nhãn 1053
  apricot: {
    inset: 25 * (390 / 514),
    barW: 65 * (390 / 514),
    barH: 3 * (390 / 514),
    iconC: 28 * (390 / 514),
    labelC: 50 * (390 / 514),
    contentH: 61 * (390 / 514),
    labelSize: 14.6 * (390 / 514),
    bar: '#E9A23B',
    active: '#D9772B',
    inactive: '#7D6B5B',
    line: 'rgba(217,119,43,0.10)',
    bg: '#FFFDF9',
    bgAlpha: 0.95,
    blur: 14,
  },
};

/** Chiều cao thanh nav (đã nhân tỉ lệ màn + khoảng an toàn đáy). */
export const specNavHeight = (n2, key) => (NAV_STYLES[key] || NAV_STYLES.ivory).contentH * n2.s + n2.bottom;

/**
 * Khoảng đệm của trang trong khung (tương đương MediaQuery.paddingOf trong bản Flutter, shell dùng extendBody):
 *   top    = chiều cao thanh trạng thái
 *   bottom = chiều cao thanh điều hướng (nội dung cuộn cần chừa đúng khoảng này)
 */
const ShellCtx = createContext({ top: 0, bottom: 0, nav: 0 });
export const useShell = () => useContext(ShellCtx);

export function SpecNavBar({ index, tabs, onTap }) {
  const n2 = useN2();
  const st = NAV_STYLES[usePalette().key] || NAV_STYLES.ivory;
  const s = n2.s;
  return (
    <nav
      aria-label="Điều hướng chính"
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
        height: st.contentH * s + n2.bottom,
        backgroundColor: `rgba(${parseInt(st.bg.slice(1, 3), 16)},${parseInt(st.bg.slice(3, 5), 16)},${parseInt(st.bg.slice(5, 7), 16)},${st.bgAlpha})`,
        borderTop: `1px solid ${st.line}`,
        backdropFilter: `blur(${st.blur}px)`,
        WebkitBackdropFilter: `blur(${st.blur}px)`,
        boxSizing: 'border-box',
        zIndex: 20,
      }}
    >
      {index >= 0 && index < tabs.length && (
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: (n2.width / tabs.length) * index + st.inset * s,
            width: st.barW * s,
            height: st.barH * s,
            backgroundColor: st.bar,
            borderBottomLeftRadius: st.barH * s,
            borderBottomRightRadius: st.barH * s,
            transition: 'left .2s ease-out',
          }}
        />
      )}
      <div style={{ display: 'flex', flexDirection: 'row', height: st.contentH * s }}>
        {tabs.map((tab, i) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => onTap(i)}
            aria-label={tab.label}
            aria-current={i === index ? 'page' : undefined}
            style={{ flex: 1, position: 'relative', minWidth: 0, height: '100%' }}
          >
            <NavItem tab={tab} selected={i === index} st={st} />
          </button>
        ))}
      </div>
    </nav>
  );
}

function NavItem({ tab, selected, st }) {
  const n2 = useN2();
  const s = n2.s;
  const icon = selected ? tab.iconOn : tab.iconOff || tab.iconOn;
  const tint = selected ? tab.tintOn : tab.tintOff;
  const iconH = illusDesign(icon).h * s;
  const lineH = st.labelSize * s * 1.25;
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <div style={{ position: 'absolute', top: st.iconC * s - iconH / 2, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
        <Illus name={icon} tint={tint} />
      </div>
      <div style={{ position: 'absolute', top: st.labelC * s - lineH / 2, left: 2 * s, right: 2 * s, display: 'flex', justifyContent: 'center' }}>
        <span style={n2.t(st.labelSize, { color: selected ? st.active : st.inactive, weight: 500, height: 1.25, maxLines: 1, overflow: 'ellipsis' })}>{tab.label}</span>
      </div>
    </div>
  );
}

/**
 * Khung app: thân trang (tự cuộn, chừa khoảng đáy bằng chiều cao nav) + nav đáy.
 * `children` nhận `{ top, bottom }` qua hook useShell().
 */
export function SpecShell({ tabs, index, onTap, children }) {
  const n2 = useN2();
  const key = usePalette().key;
  const nav = specNavHeight(n2, key);
  const value = { top: n2.top, bottom: nav, nav };
  return (
    <ShellCtx.Provider value={value}>
      <div style={{ position: 'relative', flex: 1, minHeight: 0, overflow: 'hidden' }}>
        <div key={`page-${index}-${key}`} style={{ position: 'absolute', inset: 0 }}>
          {children}
        </div>
        <SpecNavBar index={index} tabs={tabs} onTap={onTap} />
      </div>
    </ShellCtx.Provider>
  );
}
