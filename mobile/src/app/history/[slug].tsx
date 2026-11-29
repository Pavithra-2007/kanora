import { Link, useLocalSearchParams } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { AnimatedEntrance, AppButton, AppCard, AppText, ScreenContainer } from '@/components/common';
import { AuthBrand } from '@/constants/auth-brand';
import { BorderRadius, Spacing } from '@/constants/theme';
import { historyPeriods } from '@/features/history/history-data';
import { useAppTheme } from '@/theme';

export default function HistoryPeriodScreen() {
  const theme = useAppTheme();
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const period = historyPeriods.find((item) => item.slug === slug);
  const index = historyPeriods.findIndex((item) => item.slug === slug);

  if (!period) {
    return <ScreenContainer scrollable contentContainerStyle={styles.content}>
      <AppText variant="heading2">This chapter is unavailable</AppText>
      <AppText variant="bodySmall" tone={theme.secondaryText}>Choose an era from the NIHONGO history timeline.</AppText>
      <Link href="/explore" asChild><AppButton label="Back to the timeline" variant="outline" /></Link>
    </ScreenContainer>;
  }

  const previous = historyPeriods[index - 1];
  const next = historyPeriods[index + 1];
  return (
    <ScreenContainer scrollable contentContainerStyle={styles.content}>
      <AnimatedEntrance>
        <Link href="/explore" asChild><AppButton label="‹  NIHONGO timeline" variant="ghost" size="small" /></Link>
        <View style={[styles.hero, { backgroundColor: theme.primarySoft }]}>
          <View style={[styles.orbit, { backgroundColor: theme.surface }]} />
          <AppText variant="display" tone={AuthBrand.forestGreen} style={styles.heroArt} accessibilityLabel={`${period.name} period illustration`}>{period.art}</AppText>
          <View style={styles.heroCopy}>
            <AppText variant="caption" tone={AuthBrand.peachCoral} style={styles.eyebrow}>CHAPTER {String(index + 1).padStart(2, '0')} · JAPANESE HISTORY</AppText>
            <AppText variant="heading1" tone={AuthBrand.forestGreen}>{period.name}</AppText>
            <AppText variant="bodyMedium" tone={theme.secondaryText}>{period.dates}</AppText>
          </View>
        </View>
      </AnimatedEntrance>

      <AnimatedEntrance delay={45}>
        <AppCard style={styles.summaryCard}>
          <AppText variant="heading3" tone={AuthBrand.forestGreen}>The story, in a moment</AppText>
          <AppText variant="bodyMedium">{period.summary}</AppText>
          <AppText variant="bodySmall" tone={theme.secondaryText}>{period.story}</AppText>
        </AppCard>
      </AnimatedEntrance>

      <AnimatedEntrance delay={90}>
        <AppCard variant="flat" style={[styles.detailCard, { backgroundColor: theme.surfaceSecondary }]}>
          <AppText variant="caption" tone={AuthBrand.peachCoral} style={styles.eyebrow}>PEOPLE & MOMENTS</AppText>
          <AppText variant="bodyMedium">{period.peopleAndEvents}</AppText>
        </AppCard>
      </AnimatedEntrance>

      <AnimatedEntrance delay={130}>
        <AppCard variant="flat" style={[styles.factCard, { backgroundColor: theme.sageSoft }]}>
          <AppText variant="caption" tone={AuthBrand.forestGreen} style={styles.eyebrow}>A DETAIL TO REMEMBER</AppText>
          <AppText variant="bodyMedium">{period.curiousFact}</AppText>
        </AppCard>
      </AnimatedEntrance>

      <View style={styles.navigation}>
        {previous ? <HistoryNeighbor period={previous} direction="← Previous chapter" /> : <View style={styles.navPlaceholder} />}
        {next ? <HistoryNeighbor period={next} direction="Next chapter →" /> : <Link href="/culture" asChild><Pressable style={[styles.neighborCard, { backgroundColor: theme.surface, borderColor: theme.border }]}><AppText variant="caption" tone={theme.secondaryText}>CONTINUE EXPLORING</AppText><AppText variant="subheading" tone={AuthBrand.forestGreen}>Culture & food →</AppText></Pressable></Link>}
      </View>
      <Link href="/explore" asChild><AppButton label="Return to the full timeline" variant="outline" /></Link>
    </ScreenContainer>
  );
}

function HistoryNeighbor({ period, direction }: { period: (typeof historyPeriods)[number]; direction: string }) {
  const theme = useAppTheme();
  return <Link href={{ pathname: '/history/[slug]', params: { slug: period.slug } }} asChild>
    <Pressable accessibilityRole="link" style={({ pressed }) => [styles.neighborCard, { backgroundColor: theme.surface, borderColor: theme.border, opacity: pressed ? 0.8 : 1 }]}>
      <AppText variant="caption" tone={theme.secondaryText}>{direction}</AppText>
      <AppText variant="subheading" tone={AuthBrand.forestGreen}>{period.name}</AppText>
      <AppText variant="caption" tone={theme.secondaryText}>{period.dates}</AppText>
    </Pressable>
  </Link>;
}

const styles = StyleSheet.create({
  content: { paddingVertical: Spacing.xl, gap: Spacing.md },
  hero: { minHeight: 230, borderRadius: BorderRadius.lg, overflow: 'hidden', padding: Spacing.lg, justifyContent: 'flex-end' },
  orbit: { position: 'absolute', top: -28, right: -12, width: 180, height: 180, borderRadius: BorderRadius.pill, opacity: 0.82 },
  heroArt: { position: 'absolute', right: 30, top: 34, fontSize: 88, lineHeight: 104 },
  heroCopy: { zIndex: 1, gap: Spacing.xxs },
  eyebrow: { letterSpacing: 1.1, fontWeight: '700' },
  summaryCard: { gap: Spacing.sm },
  detailCard: { gap: Spacing.sm },
  factCard: { gap: Spacing.sm },
  navigation: { flexDirection: 'row', gap: Spacing.sm, alignItems: 'stretch' },
  neighborCard: { flex: 1, minWidth: 0, minHeight: 92, borderWidth: 1, borderRadius: BorderRadius.md, padding: Spacing.sm, justifyContent: 'center', gap: Spacing.xxs },
  navPlaceholder: { flex: 1 },
});
