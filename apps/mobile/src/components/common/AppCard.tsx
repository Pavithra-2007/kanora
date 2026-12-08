import { View, StyleSheet, type ViewProps } from 'react-native';

import { BorderRadius, Shadows, Spacing } from '@/constants/theme';
import { useAppTheme } from '@/theme';

export type AppCardProps = ViewProps & {
  padding?: number;
  variant?: 'default' | 'flat' | 'outlined';
};

export function AppCard({ padding = Spacing.lg, variant = 'default', style, ...props }: AppCardProps) {
  const theme = useAppTheme();
  return (
    <View
      style={[
        styles.card,
        {
          padding,
          backgroundColor: variant === 'flat' ? theme.surfaceSecondary : theme.surface,
          borderColor: theme.border,
        },
        variant === 'default' && Shadows.card,
        variant === 'outlined' && styles.outlined,
        style,
      ]}
      {...props}
    />
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: BorderRadius.lg,
  },
  outlined: { borderWidth: 1 },
});
