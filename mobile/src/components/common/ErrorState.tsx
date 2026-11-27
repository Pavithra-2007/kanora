import { StyleSheet, View } from 'react-native';

import { AppButton } from './AppButton';
import { AppText } from './AppText';
import { Spacing } from '@/constants/theme';
import { useAppTheme } from '@/theme';

export type ErrorStateProps = {
  title?: string;
  description: string;
  retryLabel?: string;
  onRetry?: () => void;
};

export function ErrorState({ title = 'Something went wrong', description, retryLabel = 'Try again', onRetry }: ErrorStateProps) {
  const theme = useAppTheme();
  return (
    <View accessibilityRole="alert" style={styles.container}>
      <AppText variant="heading3" tone={theme.error} style={styles.text}>{title}</AppText>
      <AppText variant="bodySmall" tone={theme.secondaryText} style={styles.text}>{description}</AppText>
      {onRetry ? <AppButton label={retryLabel} variant="outline" onPress={onRetry} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', justifyContent: 'center', gap: Spacing.md, padding: Spacing.xxl },
  text: { textAlign: 'center' },
});
