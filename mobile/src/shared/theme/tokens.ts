export type ThemeName = 'warm' | 'dark' | 'mono';

export interface Theme {
  bg: string;
  surface: string;
  surface2: string;
  text: string;
  textSec: string;
  textTer: string;
  accent: string;
  accent2: string;
  success: string;
  warning: string;
  danger: string;
  info: string;
  border: string;
  borderStrong: string;
  tabBarBg: string;
  mapStyle: 'light' | 'dark' | 'mono';
}

export const THEMES: Record<ThemeName, Theme> = {
  warm: {
    bg: '#F5F1EA',
    surface: '#FFFFFF',
    surface2: '#FAF6EE',
    text: '#1A1814',
    textSec: '#6B6459',
    textTer: '#9A9388',
    accent: '#D97757',
    accent2: '#C15F42',
    success: '#5C8F5C',
    warning: '#D4A34A',
    danger: '#B8543F',
    info: '#7A9BC4',
    border: 'rgba(26,24,20,0.08)',
    borderStrong: 'rgba(26,24,20,0.15)',
    tabBarBg: 'rgba(255,253,248,0.88)',
    mapStyle: 'light',
  },
  dark: {
    bg: '#131417',
    surface: '#1E2025',
    surface2: '#252830',
    text: '#F0EDE8',
    textSec: '#A09B92',
    textTer: '#6A655E',
    accent: '#E5896A',
    accent2: '#D07050',
    success: '#6BA86B',
    warning: '#E0B55A',
    danger: '#CC6655',
    info: '#8AABCC',
    border: 'rgba(240,237,232,0.08)',
    borderStrong: 'rgba(240,237,232,0.15)',
    tabBarBg: 'rgba(19,20,23,0.90)',
    mapStyle: 'dark',
  },
  mono: {
    bg: '#F4F4F4',
    surface: '#FFFFFF',
    surface2: '#F0F0F0',
    text: '#111111',
    textSec: '#555555',
    textTer: '#888888',
    accent: '#333333',
    accent2: '#111111',
    success: '#444444',
    warning: '#666666',
    danger: '#222222',
    info: '#777777',
    border: 'rgba(0,0,0,0.08)',
    borderStrong: 'rgba(0,0,0,0.15)',
    tabBarBg: 'rgba(244,244,244,0.90)',
    mapStyle: 'mono',
  },
};

export const RADIUS = { card: 20, pill: 999, sm: 10, md: 14 } as const;
export const SHADOW = {
  card: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 8,
    elevation: 3,
  },
  strong: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 6,
  },
} as const;
