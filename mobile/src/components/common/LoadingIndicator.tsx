import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { AppText } from './AppText';
import { Spacing } from '@/constants/theme';
import { useAppTheme } from '@/theme';

export type LoadingIndicatorProps = { label?: string; size?: 'small' | 'large' };

export function LoadingIndicator({ label, size = 'large' }: LoadingIndicatorProps) {
  const theme = useAppTheme();
  return (
    <View accessibilityRole="progressbar" accessibilityLabel={label ?? 'Loading'} style={styles.container}>
      <ActivityIndicator color={theme.primaryDark} size={size} />
      {label ? <AppText variant="bodySmall" tone={theme.secondaryText}>{label}</AppText> : null}
    </View>
  );
}

const styles = StyleSheet.create({ container: { alignItems: 'center', justifyContent: 'center', gap: Spacing.md } });
