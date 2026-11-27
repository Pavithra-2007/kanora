import { StyleSheet, View, type ViewProps } from 'react-native';

import { AppText } from './AppText';
import { useAppTheme } from '@/theme';

/** Temporary typeset wordmark. Replace its rendering with the approved logo when supplied. */
export function BrandPlaceholder(props: ViewProps) {
  const theme = useAppTheme();
  return (
    <View
      accessible
      accessibilityRole="image"
      accessibilityLabel="KANORA brand placeholder"
      {...props}
      style={[styles.container, props.style]}>
      <AppText variant="heading1" tone={theme.text} style={styles.wordmark}>KANORA</AppText>
      <AppText variant="caption" tone={theme.secondaryText}>BRAND PLACEHOLDER</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'flex-start', gap: 2 },
  wordmark: { letterSpacing: 3 },
});
