import { StyleSheet, View } from 'react-native';

import { AppCard, AppText, LoadingIndicator, ScreenContainer } from '@/components/common';
import { Spacing } from '@/constants/theme';
import { useAppTheme } from '@/theme';

/** Temporary development preview for reviewing LoadingIndicator variants. */
export default function LoadingPreviewScreen() {
  const theme = useAppTheme();

  return (
    <ScreenContainer scrollable contentContainerStyle={styles.content}>
      <View style={styles.heading}>
        <AppText variant="heading2">Loading indicator</AppText>
        <AppText variant="bodySmall" tone={theme.secondaryText}>
          Preview of the shared Sakura loading states.
        </AppText>
      </View>

      <AppCard style={styles.card}>
        <AppText variant="heading3">Small · without label</AppText>
        <LoadingIndicator size="small" />
      </AppCard>

      <AppCard style={styles.card}>
        <AppText variant="heading3">Large · without label</AppText>
        <LoadingIndicator size="large" />
      </AppCard>

      <AppCard style={styles.card}>
        <AppText variant="heading3">With loading message</AppText>
        <LoadingIndicator size="large" label="Preparing your lesson…" />
      </AppCard>

      <AppCard style={styles.card}>
        <AppText variant="heading3">Custom color</AppText>
        <LoadingIndicator size="large" color={theme.accent} label="Loading with the accent color" />
      </AppCard>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: Spacing.lg, paddingVertical: Spacing.xl },
  heading: { gap: Spacing.xs },
  card: { gap: Spacing.md, alignItems: 'center' },
});
