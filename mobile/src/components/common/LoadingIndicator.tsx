import {
  ActivityIndicator,
  StyleSheet,
  View,
  type ColorValue,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { AppText } from './AppText';
import { Spacing } from '@/constants/theme';
import { useAppTheme } from '@/theme';

export type LoadingIndicatorProps = {
  size?: 'small' | 'large';
  /** Defaults to the active theme's Sakura primary color. */
  color?: ColorValue;
  label?: string;
  style?: StyleProp<ViewStyle>;
};

export function LoadingIndicator({ label, size = 'large', color, style }: LoadingIndicatorProps) {
  const theme = useAppTheme();
  return (
    <View
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={label ?? 'Loading'}
      accessibilityState={{ busy: true }}
      style={[styles.container, style]}>
      <ActivityIndicator color={color ?? theme.primary} size={size} />
      {label ? (
        <AppText variant="bodySmall" tone={theme.secondaryText} style={styles.label}>
          {label}
        </AppText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
  },
  label: {
    maxWidth: '100%',
    textAlign: 'center',
  },
});
