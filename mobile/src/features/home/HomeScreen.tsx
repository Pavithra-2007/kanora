import { Link } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import {
  AppButton,
  AppCard,
  AppHeader,
  AppText,
  BrandPlaceholder,
  ScreenContainer,
} from '@/components/common';
import { BorderRadius, Spacing } from '@/constants/theme';
import { useAppTheme } from '@/theme';

export default function HomeScreen() {
  const theme = useAppTheme();

  return (
    <ScreenContainer scrollable contentContainerStyle={styles.content}>
      <View style={styles.topBar}>
        <BrandPlaceholder />
        <Link href="/profile" asChild>
          <AppButton
            label="Profile"
            accessibilityLabel="Open profile"
            variant="outline"
            size="small"
            style={styles.profileButton}
          />
        </Link>
      </View>

      <AppHeader title="こんにちは" subtitle="A little Japanese, at your pace." style={styles.header} />

      <AppCard style={styles.heroCard}>
        <View style={styles.heroCopy}>
          <AppText variant="caption" tone={theme.primaryDark} style={styles.eyebrow}>
            YOUR LEARNING JOURNEY
          </AppText>
          <AppText variant="heading2">Start with the essentials</AppText>
          <AppText variant="bodyMedium" tone={theme.secondaryText}>
            Build a strong foundation in kana before moving on to words, kanji, and JLPT practice.
          </AppText>
        </View>
        <View style={styles.levelRow} accessibilityLabel="JLPT levels from N5 to N1">
          {['N5', 'N4', 'N3', 'N2', 'N1'].map((level, index) => (
            <View
              key={level}
              style={[
                styles.levelPill,
                { backgroundColor: index === 0 ? theme.primarySoft : theme.surfaceSecondary },
              ]}>
              <AppText variant="caption" tone={index === 0 ? theme.primaryDark : theme.secondaryText}>
                {level}
              </AppText>
            </View>
          ))}
        </View>
      </AppCard>

      <View style={styles.sectionHeading}>
        <AppText variant="heading3">A gentle place to begin</AppText>
        <AppText variant="bodySmall" tone={theme.secondaryText}>
          Your learning path starts with the Japanese writing systems.
        </AppText>
      </View>

      <AppCard variant="flat" style={styles.nextStepCard}>
        <View style={[styles.kanaBadge, { backgroundColor: theme.primarySoft }]}>
          <AppText variant="heading2" tone={theme.primaryDark}>あ</AppText>
        </View>
        <View style={styles.nextStepCopy}>
          <AppText variant="caption" tone={theme.primaryDark} style={styles.eyebrow}>
            FIRST MILESTONE
          </AppText>
          <AppText variant="heading3">Hiragana & Katakana</AppText>
          <AppText variant="bodySmall" tone={theme.secondaryText}>
            Get to know the sounds and shapes of Japanese kana.
          </AppText>
        </View>
        <Link href="/(tabs)/lessons" asChild>
          <AppButton label="View learning path" variant="outline" />
        </Link>
      </AppCard>

      <AppCard style={styles.noteCard}>
        <AppText variant="heading3">Your N5 foundation is ready</AppText>
        <AppText variant="bodySmall" tone={theme.secondaryText}>
          Begin with hiragana, everyday introductions, simple sentence patterns, and numbers.
        </AppText>
        <Link href="/(tabs)/lessons" asChild>
          <AppButton label="Browse N5 lessons" variant="outline" />
        </Link>
      </AppCard>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: { paddingVertical: Spacing.xl, gap: Spacing.xl },
  topBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  profileButton: { minWidth: 88 },
  header: { marginTop: Spacing.xs },
  heroCard: { gap: Spacing.lg, borderRadius: BorderRadius.xl, padding: Spacing.xl },
  heroCopy: { gap: Spacing.sm },
  eyebrow: { letterSpacing: 1.4, fontWeight: '700' },
  levelRow: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.xs },
  levelPill: { minWidth: 48, minHeight: 36, alignItems: 'center', justifyContent: 'center', borderRadius: BorderRadius.pill, paddingHorizontal: Spacing.sm },
  sectionHeading: { gap: Spacing.xs },
  nextStepCard: { gap: Spacing.md, alignItems: 'flex-start' },
  kanaBadge: { width: 56, height: 56, borderRadius: BorderRadius.md, alignItems: 'center', justifyContent: 'center' },
  nextStepCopy: { gap: Spacing.xs, width: '100%' },
  noteCard: { gap: Spacing.sm },
});
