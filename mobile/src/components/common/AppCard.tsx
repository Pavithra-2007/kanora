import { View, StyleSheet, type ViewProps } from 'react-native';

import { BorderRadius, Shadows, Spacing, colors } from '@/constants/theme';

export type AppCardProps = ViewProps & {
  padding?: number;
};

export function AppCard({ padding = Spacing.lg, style, ...props }: AppCardProps) {
  return <View style={[styles.card, { padding }, Shadows.card, style]} {...props} />;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: BorderRadius.lg,
  },
});
