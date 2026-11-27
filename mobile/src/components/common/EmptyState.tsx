import { StyleSheet, View } from 'react-native';
import type { ReactNode } from 'react';

import { AppText } from './AppText';
import { Spacing } from '@/constants/theme';
import { useAppTheme } from '@/theme';

export type EmptyStateProps = { title: string; description?: string; action?: ReactNode };

export function EmptyState({ title, description, action }: EmptyStateProps) {
  const theme = useAppTheme();
  return (
    <View style={styles.container}>
      <AppText variant="heading3" style={styles.title}>{title}</AppText>
      {description ? <AppText variant="bodySmall" tone={theme.secondaryText} style={styles.description}>{description}</AppText> : null}
      {action}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', justifyContent: 'center', gap: Spacing.md, padding: Spacing.xxl },
  title: { textAlign: 'center' },
  description: { textAlign: 'center', maxWidth: 420 },
});
