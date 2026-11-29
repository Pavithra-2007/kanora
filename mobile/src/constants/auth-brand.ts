import { themes } from '../theme/colors';

/** Brand aliases mapped to the shared semantic palette to prevent UI color drift. */
export const AuthBrand = {
  blossomPink: themes.light.primary,
  blossomSoft: themes.light.primarySoft,
  cherry: themes.light.cherry,
  peachCoral: themes.light.secondary,
  peachSoft: themes.light.peachSoft,
  sageGreen: themes.light.sage,
  sageSoft: themes.light.sageSoft,
  softCream: themes.light.background,
  forestGreen: themes.light.text,
  muted: themes.light.secondaryText,
  surface: themes.light.surface,
  border: themes.light.border,
  error: themes.light.error,
  errorSoft: themes.light.errorSoft,
} as const;
