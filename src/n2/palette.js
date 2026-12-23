// 3 bảng màu của bộ giao diện N2 (đúng token trong lib/theme.dart của bản Flutter):
//   ivory   = Mẫu 01 · Bạch Liên Hiện Đại (Warm Ivory & Soft Gold)
//   jade    = Mẫu 02 · Thanh Ngọc An Nhiên (Jade Mint & Pearl White)
//   apricot = Mẫu 03 · Nắng Mai Ấm Áp (Sunlit Lotus & Warm Apricot)
import { store, useStore } from '../lib/store';

export const PALETTES = {
  ivory: {
    key: 'ivory',
    name: 'Bạch Liên Hiện Đại',
    bg: '#FAF8F3',
    surface: '#FFFFFF',
    surfaceElevated: '#F3EFE6',
    border: '#E8E0D2',
    primary: '#B8822A',
    primaryDark: '#8C5E14',
    primaryTint: '#F7EBD3',
    secondary: '#5E8B7E',
    accentGreen: '#5E8B7E',
    halo: '#FFF6DC',
    haloEnd: '#FAF8F3',
    textPrimary: '#1F1B16',
    textSecondary: '#665E52',
    heroA: '#FFF6DC',
    heroB: '#FAF8F3',
    heroText: '#1F1B16',
    heroTextSub: '#665E52',
    ringTrack: '#EFE7D8',
    success: '#3D8B68',
    warning: '#D98A2B',
    navStyle: 'frosted',
  },
  jade: {
    key: 'jade',
    name: 'Thanh Ngọc An Nhiên',
    bg: '#F6FAFA',
    surface: '#FFFFFF',
    surfaceElevated: '#EDF5F4',
    border: '#D9E8E6',
    primary: '#0F766E',
    primaryDark: '#115E59',
    primaryTint: '#E6F4F1',
    secondary: '#C99A3B',
    accentGreen: '#0D9488',
    halo: '#F9F4E3',
    haloEnd: '#F2F9F8',
    textPrimary: '#0F2624',
    textSecondary: '#526B68',
    heroA: '#D9EFEA',
    heroB: '#F0F9F7',
    heroText: '#0F2624',
    heroTextSub: '#115E59',
    ringTrack: '#D9E8E6',
    success: '#0D9488',
    warning: '#D99B26',
    navStyle: 'indicator',
  },
  apricot: {
    key: 'apricot',
    name: 'Nắng Mai Ấm Áp',
    bg: '#FFFBF4',
    surface: '#FFFFFF',
    surfaceElevated: '#FBF3E4',
    border: '#F0E2CE',
    primary: '#D9772B',
    primaryDark: '#B45614',
    primaryTint: '#FFF0DF',
    secondary: '#E5A93B',
    accentGreen: '#4D9A6A',
    halo: '#FFE9A8',
    haloEnd: '#FFF9EB',
    textPrimary: '#2B2118',
    textSecondary: '#786554',
    heroA: '#F39B6D',
    heroB: '#F7C77E',
    heroText: '#FFFFFF',
    heroTextSub: '#FFFFFF',
    ringTrack: '#F0E2CE',
    success: '#4D9A6A',
    warning: '#E5922E',
    navStyle: 'dot',
  },
};

export const TEMPLATE_KEYS = ['ivory', 'jade', 'apricot'];

export const paletteOf = (key) => PALETTES[key] || PALETTES.ivory;

/** Bảng màu của mẫu giao diện đang chọn (đổi trong Cá nhân → toàn app đổi theo). */
export function usePalette() {
  return paletteOf(useStore((s) => s.ui?.template || 'ivory'));
}

export function setTemplate(key) {
  if (PALETTES[key]) store.update('ui', { template: key });
}

/** Màu hex + độ trong suốt → rgba(). */
export const alpha = (hex, a) => {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
};

/** Bảng màu dưới dạng biến CSS (gán vào phần tử gốc để mọi lớp dùng được var(--n2-…)). */
export const palVars = (p) => ({
  '--n2-bg': p.bg,
  '--n2-surface': p.surface,
  '--n2-surface-2': p.surfaceElevated,
  '--n2-border': p.border,
  '--n2-primary': p.primary,
  '--n2-primary-dark': p.primaryDark,
  '--n2-primary-tint': p.primaryTint,
  '--n2-secondary': p.secondary,
  '--n2-accent': p.accentGreen,
  '--n2-halo': p.halo,
  '--n2-halo-end': p.haloEnd,
  '--n2-text': p.textPrimary,
  '--n2-text-2': p.textSecondary,
  '--n2-hero-a': p.heroA,
  '--n2-hero-b': p.heroB,
  '--n2-hero-text': p.heroText,
  '--n2-hero-text-2': p.heroTextSub,
  '--n2-ring-track': p.ringTrack,
  '--n2-success': p.success,
  '--n2-warning': p.warning,
});
