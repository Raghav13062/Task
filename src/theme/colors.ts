 
const brand = {
  primary: '#1E7A46',
  primaryDark: '#155C34',
  primaryLight: '#3FAE72',
  accent: '#E9A23B',  
};

const status = {
  success: '#2FBF71',
  warning: '#F4B740',
  danger: '#E5484D',
  info: '#2E8B57',
};

export type Palette = {
  primary: string;
  primaryDark: string;
  primaryLight: string;
  accent: string;

  success: string;
  warning: string;
  danger: string;
  info: string;

  bg: string;
  surface: string;
  card: string;
  border: string;

  text: string;
  textMuted: string;
  textFaint: string;
  onPrimary: string;

  overlay: string;
};

export const lightPalette: Palette = {
  ...brand,
  ...status,

  bg: '#F3F7F4',
  surface: '#FFFFFF',
  card: '#FFFFFF',
  border: '#E2E8E5',

  text: '#1A2420',
  textMuted: '#5C6B64',
  textFaint: '#94A39C',
  onPrimary: '#FFFFFF',

  overlay: 'rgba(0,0,0,0.45)',
};

export const darkPalette: Palette = {
  ...brand,
  primaryLight: '#4FBE82',
  ...status,

  bg: '#0F1512',
  surface: '#161D19',
  card: '#1B231E',
  border: '#2A332D',

  text: '#EAF1EC',
  textMuted: '#9FB0A7',
  textFaint: '#67766D',
  onPrimary: '#FFFFFF',

  overlay: 'rgba(0,0,0,0.6)',
};
