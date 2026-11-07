/**
 * Design tokens for GEOEASY
 * Based on Canva reference "Blue and Green Minimalist Modern Water Conservation Presentation"
 * Translated to responsive web UI tokens
 */

export const DESIGN_TOKENS = {
  light: {
    background: '#F9FBFA',
    surface: '#FFFFFF',
    heading: '#3B5374',
    text: '#17202B',
    muted: '#607284',
    primary: '#367EC7',
    primaryHover: '#2968aa',
    accentLime: '#B8FF70',
    mist: '#EAF6F1',
    paleBlue: '#E0F0F6',
    border: '#DDE6EA',
  },
  dark: {
    background: '#0C1F31',
    surface: '#152E45',
    heading: '#E9F4FC',
    text: '#E4EEF6',
    muted: '#B1C6D6',
    primary: '#79B9F2',
    primaryHover: '#99ccf6',
    accentLime: '#B8FF70',
    border: '#315066',
  },
  typography: {
    fontFamily: "'Be Vietnam Pro', system-ui, -apple-system, sans-serif",
  },
  radius: {
    card: '22px',
    image: '24px',
    button: '9999px',
  },
  touchTarget: {
    minSize: '44px',
  },
} as const;

/**
 * GEOEASY Frosted Glass 1.0 Design Tokens
 * Refined editorial liquid glass styling (subtle, high legibility, non-AI template)
 */
export const GEOEASY_FROSTED_GLASS_TOKENS = {
  blur: '8px',
  radius: {
    card: '24px',
    pill: '9999px',
    nested: '16px',
    badge: '12px',
  },
  light: {
    surface: '#F8FAF9',
    glassBg: 'rgba(255, 255, 255, 0.86)',
    glassBgHover: 'rgba(255, 255, 255, 0.94)',
    glassBorder: 'rgba(255, 255, 255, 0.95)',
    glassBorderMuted: 'rgba(221, 230, 234, 0.75)',
    glassShadow: '0 4px 20px -2px rgba(59, 83, 116, 0.06), 0 2px 6px -1px rgba(59, 83, 116, 0.03)',
    glassShadowHover: '0 12px 30px -4px rgba(59, 83, 116, 0.10), 0 4px 10px -2px rgba(59, 83, 116, 0.05)',
    primaryText: '#17202B',
    secondaryText: '#5A6F82',
    headingText: '#2B4260',
    accentBrand: '#367EC7',
    accentWarm: '#F59E0B',
    accentRed: '#EF4444',
  },
  dark: {
    surface: '#0B1C2D',
    glassBg: 'rgba(18, 38, 58, 0.84)',
    glassBgHover: 'rgba(23, 48, 73, 0.92)',
    glassBorder: 'rgba(255, 255, 255, 0.12)',
    glassBorderMuted: 'rgba(49, 80, 102, 0.7)',
    glassShadow: '0 4px 20px -2px rgba(0, 0, 0, 0.35)',
    glassShadowHover: '0 12px 30px -4px rgba(0, 0, 0, 0.45)',
    primaryText: '#E6F0F8',
    secondaryText: '#A5BDCF',
    headingText: '#F0F7FD',
    accentBrand: '#79B9F2',
    accentWarm: '#FBBF24',
    accentRed: '#F87171',
  }
} as const;

