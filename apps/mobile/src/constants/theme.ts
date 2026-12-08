import '@/global.css';

import { borderRadius, colors, Fonts, shadows, spacing, themes, typography } from '@/theme/colors';

export { colors };

/** Compatibility shape for the starter components while screens migrate to useAppTheme. */
export const Colors = {
  light: {
    text: colors.text,
    background: colors.background,
    backgroundElement: colors.surface,
    backgroundSelected: colors.secondary,
    textSecondary: colors.secondaryText,
  },
  dark: {
    text: themes.dark.text,
    background: themes.dark.background,
    backgroundElement: themes.dark.surface,
    backgroundSelected: themes.dark.secondary,
    textSecondary: themes.dark.secondaryText,
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Spacing = {
  none: 0,
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 40,
  seven: 40,
  xxs: spacing.xxs,
  xs: spacing.xs,
  sm: spacing.sm,
  md: spacing.md,
  lg: spacing.lg,
  xl: spacing.xl,
  xxl: spacing.xxl,
  xxxl: spacing.xxxl,
} as const;

export const Typography = typography;
export { Fonts };
export const BorderRadius = borderRadius;
export const Shadows = shadows;

export const BottomTabInset = 80;
export const MaxContentWidth = 800;
