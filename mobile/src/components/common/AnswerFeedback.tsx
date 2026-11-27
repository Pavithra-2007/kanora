import { StyleSheet, View } from 'react-native';

import { Spacing } from '@/constants/theme';
import { useAppTheme } from '@/theme';

import { AnimatedEntrance } from './AnimatedEntrance';
import { AppCard } from './AppCard';
import { AppText } from './AppText';
import { SakuraBloom } from './SakuraBloom';

export function AnswerFeedback({ correct, message }: { correct: boolean; message: string }) {
  const theme = useAppTheme();
  return (
    <AnimatedEntrance>
      <AppCard
        variant="flat"
        accessibilityRole="alert"
        accessibilityLiveRegion="polite"
        style={[styles.card, { backgroundColor: correct ? theme.successSoft : theme.surfaceSecondary, borderColor: correct ? theme.success : theme.border }]}>
        <View style={styles.heading}>
          {correct ? <SakuraBloom style={styles.bloom} /> : <AppText variant="bodyMedium" tone={theme.secondaryText}>🌱</AppText>}
          <AppText variant="bodyMedium" tone={correct ? theme.success : theme.text}>{correct ? 'Nice work!' : 'A helpful correction'}</AppText>
        </View>
        <AppText variant="bodySmall" tone={correct ? theme.success : theme.text}>{message}</AppText>
      </AppCard>
    </AnimatedEntrance>
  );
}

const styles = StyleSheet.create({
  card: { gap: Spacing.xs, borderWidth: 1, padding: Spacing.md },
  heading: { flexDirection: 'row', alignItems: 'center', gap: Spacing.xs },
  bloom: { fontSize: 20, lineHeight: 24 },
});
