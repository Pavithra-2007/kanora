import { Platform } from 'react-native';

/** Semantic color palettes. Keep component colors in this file only. */
export const themes = {
  light: {
    primary: '#E096A8',
    primaryDark: '#334236',
    primarySoft: '#FCEBF0',
    cherry: '#542638',
    peachSoft: '#FFF0E5',
    sageSoft: '#EFF4EC',
    sage: '#A8C5A0',
    secondary: '#FFB08A',
    secondarySoft: '#F4EFFA',
    background: '#FFFFFF',
    surface: '#FFFFFF',
    surfaceSecondary: '#FFF7F9',
    text: '#334236',
    secondaryText: '#6E716A',
    muted: '#6E716A',
    success: '#52735B',
    successSoft: '#EFF4EC',
    warning: '#E9B66B',
    error: '#A33F46',
    errorSoft: '#FBEDEC',
    border: '#E9DDE1',
    accent: '#D76583',
    onPrimary: '#334236',
  },
  dark: {
    primary: '#FFC1CC',
    primaryDark: '#F0AFC0',
    primarySoft: '#493641',
    cherry: '#542638',
    peachSoft: '#4A3934',
    sageSoft: '#2E3D34',
    sage: '#A8C5A0',
    secondary: '#584039',
    secondarySoft: '#403548',
    background: '#211B21',
    surface: '#2D252D',
    surfaceSecondary: '#3A2B36',
    text: '#F8F0F3',
    secondaryText: '#C0B2BA',
    muted: '#C0B2BA',
    success: '#A8C5A0',
    successSoft: '#2E3D34',
    warning: '#F0C47F',
    error: '#E78A8A',
    errorSoft: '#462E35',
    border: '#493D47',
    accent: '#C5B4E2',
    onPrimary: '#2D2026',
  },
} as const;

export type ThemeName = keyof typeof themes;
export type AppColors = (typeof themes)[ThemeName];

/** Light colors remain the default and a compatibility export for existing screens. */
export const colors = themes.light;

export const spacing = {
  xxs: 4,
  xs: 8,
  sm: 12,
  md: 16,
  lg: 20,
  xl: 24,
  xxl: 32,
  xxxl: 40,
} as const;

const platformFont = Platform.select({
  ios: 'System',
  android: 'sans-serif',
  default: undefined,
});

export const Fonts = Platform.select({
  ios: { sans: 'System', serif: 'ui-serif', rounded: 'ui-rounded', mono: 'ui-monospace' },
  android: { sans: 'sans-serif', serif: 'serif', rounded: 'sans-serif-rounded', mono: 'monospace' },
  default: { sans: undefined, serif: 'serif', rounded: undefined, mono: 'monospace' },
});

/** Native system fonts include OS Japanese glyph fallback; no bundled font is assumed. */
export const typography = {
  display: { fontSize: 40, lineHeight: 48, fontWeight: '700', fontFamily: platformFont },
  heading1: { fontSize: 32, lineHeight: 40, fontWeight: '700', fontFamily: platformFont },
  heading2: { fontSize: 26, lineHeight: 34, fontWeight: '700', fontFamily: platformFont },
  heading3: { fontSize: 20, lineHeight: 28, fontWeight: '600', fontFamily: platformFont },
  bodyLarge: { fontSize: 18, lineHeight: 28, fontWeight: '400', fontFamily: platformFont },
  bodyMedium: { fontSize: 16, lineHeight: 24, fontWeight: '400', fontFamily: platformFont },
  bodySmall: { fontSize: 14, lineHeight: 21, fontWeight: '400', fontFamily: platformFont },
  caption: { fontSize: 12, lineHeight: 17, fontWeight: '500', fontFamily: platformFont },
  button: { fontSize: 15, lineHeight: 21, fontWeight: '700', fontFamily: platformFont },
  // Existing screen names kept while the UI is migrated to the semantic scale.
  heading: { fontSize: 32, lineHeight: 40, fontWeight: '700', fontFamily: platformFont },
  subheading: { fontSize: 20, lineHeight: 28, fontWeight: '600', fontFamily: platformFont },
  body: { fontSize: 16, lineHeight: 24, fontWeight: '400', fontFamily: platformFont },
} as const;

export const borderRadius = {
  sm: 10,
  md: 16,
  lg: 24,
  xl: 30,
  pill: 999,
} as const;

export const shadows = {
  card: Platform.select({
    ios: {
      shadowColor: themes.light.text,
      shadowOffset: { width: 0, height: 5 },
      shadowOpacity: 0.06,
      shadowRadius: 14,
    },
    android: { elevation: 2 },
    default: {},
  }),
} as const;
