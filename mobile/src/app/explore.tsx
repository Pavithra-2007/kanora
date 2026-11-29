import { Link } from 'expo-router';
import { Pressable, StyleSheet, View, useWindowDimensions } from 'react-native';

import { AnimatedEntrance, AppButton, AppCard, AppText, ScreenContainer, SakuraBloom } from '@/components/common';
import { AuthBrand } from '@/constants/auth-brand';
import { BorderRadius, Spacing } from '@/constants/theme';
import { cultureDiscoveries, foodHighlights, historicalFigures, historyPeriods, historyRoles } from '@/features/history/history-data';
import { useAppTheme } from '@/theme';

const artTints = ['#FBE8EC', '#FFF0E5', '#EFF4EC', '#F4EFFA'] as const;

export default function ExploreScreen() {
  const theme = useAppTheme();
  const { width: windowWidth, fontScale } = useWindowDimensions();
  const pageContentWidth = Math.min(windowWidth - Spacing.lg * 2, 760);
  const foodGridWidth = Math.max(0, pageContentWidth - Spacing.md * 2 - 2);
  const foodColumns = foodGridWidth >= 316 && fontScale < 1.2 ? 4 : 3;
  const foodCellWidth = Math.max(0, (foodGridWidth - Spacing.xs * (foodColumns - 1)) / foodColumns);
  return (
    <ScreenContainer scrollable style={styles.screen} contentContainerStyle={styles.page}>
      <AnimatedEntrance>
        <View style={styles.topBar}>
          <AppText variant="caption" tone={AuthBrand.forestGreen} style={styles.brandLabel}>NIHONGO · にほんご</AppText>
          <AppText variant="caption" tone={AuthBrand.muted}>JAPAN, THROUGH TIME</AppText>
        </View>
        <View style={styles.hero}>
          <View pointerEvents="none" style={styles.moon} />
          <SakuraBloom style={styles.bloomOne} />
          <SakuraBloom style={styles.bloomTwo} />
          <View pointerEvents="none" style={styles.mountainBack} />
          <View pointerEvents="none" style={styles.mountainFront} />
          <View style={styles.heroCopy}>
            <AppText variant="caption" tone="#FFE2E4" style={styles.heroEyebrow}>A SMALL JOURNEY THROUGH</AppText>
            <AppText variant="display" tone={AuthBrand.softCream} style={styles.heroTitle}>Japan’s story</AppText>
            <AppText variant="bodySmall" tone={AuthBrand.softCream} style={styles.heroSubtitle}>History, people, traditions, and everyday culture.</AppText>
          </View>
          <AppText variant="heading2" tone="#FFE0E4" style={styles.heroSeal}>日本</AppText>
        </View>
      </AnimatedEntrance>

      <AnimatedEntrance delay={45}>
        <SectionHeading eyebrow="01 · FOLLOW THE ERAS" title="A living timeline" subtitle="Tap any chapter to step into its world. Dates are approximate where historians use different boundaries." />
        <View style={styles.timeline}>
          {historyPeriods.map((period, index) => (
            <View key={period.slug} style={styles.timelineItem}>
              <View style={styles.timelineRail}>
                <View style={[styles.timelineDot, { backgroundColor: index === 0 ? theme.primary : theme.sage }]} />
                {index < historyPeriods.length - 1 ? <View style={[styles.timelineLine, { backgroundColor: theme.border }]} /> : null}
              </View>
              <Link href={{ pathname: '/history/[slug]', params: { slug: period.slug } }} asChild>
                <Pressable accessibilityRole="button" accessibilityLabel={`Learn about the ${period.name} period, ${period.dates}`} style={({ pressed }) => [styles.periodCard, { backgroundColor: theme.surface, borderColor: theme.border, opacity: pressed ? 0.82 : 1 }]}>
                  <View style={[styles.periodArt, { backgroundColor: artTints[index % artTints.length] }]}>
                    <AppText variant="heading2" accessibilityLabel={`${period.name} illustration`}>{period.art}</AppText>
                    <AppText variant="caption" tone={theme.secondaryText} style={styles.artLabel}>CHAPTER {String(index + 1).padStart(2, '0')}</AppText>
                  </View>
                  <View style={styles.periodCopy}>
                    <AppText variant="caption" tone={AuthBrand.peachCoral} style={styles.periodDate}>{period.dates}</AppText>
                    <AppText variant="heading3" tone={AuthBrand.forestGreen}>{period.name}</AppText>
                    <AppText variant="bodySmall" tone={theme.secondaryText}>{period.summary}</AppText>
                    <AppText variant="caption" tone={AuthBrand.forestGreen} style={styles.learnMore}>Explore this chapter  ›</AppText>
                  </View>
                </Pressable>
              </Link>
            </View>
          ))}
        </View>
      </AnimatedEntrance>

      <AnimatedEntrance delay={80}>
        <SectionHeading eyebrow="02 · PEOPLE WHO SHAPED THE STORY" title="Meet a few key figures" subtitle="Their lives touched different eras—and their legacies are still discussed today." />
        <View style={styles.figureGrid}>
          {historicalFigures.map((person, index) => <AppCard key={person.name} variant="flat" style={[styles.figureCard, { backgroundColor: artTints[index % artTints.length], borderColor: theme.border }]}>
            <View style={styles.figurePortrait}><AppText variant="heading2" accessibilityLabel={`${person.name} illustration`}>{person.art}</AppText></View>
            <AppText variant="caption" tone={theme.secondaryText}>{person.dates}</AppText>
            <AppText variant="subheading" tone={AuthBrand.forestGreen}>{person.name}</AppText>
            <AppText variant="caption" tone={AuthBrand.peachCoral}>{person.role}</AppText>
            <AppText variant="bodySmall" tone={theme.secondaryText}>{person.fact}</AppText>
          </AppCard>)}
        </View>
      </AnimatedEntrance>

      <AnimatedEntrance delay={110}>
        <SectionHeading eyebrow="A QUICK HISTORY GUIDE" title="Emperor, shōgun, samurai" subtitle="Three roles that often appear in Japanese history—but they are not the same." />
        <View style={styles.roleList}>
          {historyRoles.map((item, index) => <AppCard key={item.title} variant="flat" style={[styles.roleCard, { borderLeftColor: [theme.primary, theme.secondary, theme.sage][index] }]}>
            <View style={styles.roleHeading}><AppText variant="subheading" tone={AuthBrand.forestGreen}>{item.title}</AppText><AppText variant="caption" tone={theme.secondaryText}>{item.japanese}</AppText></View>
            <AppText variant="bodySmall" tone={theme.secondaryText}>{item.description}</AppText>
          </AppCard>)}
        </View>
      </AnimatedEntrance>

      <AnimatedEntrance delay={145}>
        <View style={styles.sectionHeadRow}>
          <SectionHeading eyebrow="03 · EVERYDAY CULTURE" title="Small windows into Japan" subtitle="Each tile opens the culture guide for more context and examples." />
        </View>
        <View style={styles.discoveryGrid}>
          {cultureDiscoveries.map((item, index) => <Link key={item.title} href="/culture" asChild>
            <Pressable accessibilityRole="link" style={({ pressed }) => [styles.discoveryCard, { backgroundColor: artTints[index % artTints.length], borderColor: theme.border, opacity: pressed ? 0.82 : 1 }]}>
              <AppText variant="heading2" accessibilityLabel={`${item.title} illustration`}>{item.icon}</AppText>
              <AppText variant="subheading" tone={AuthBrand.forestGreen}>{item.title}</AppText>
              <AppText variant="caption" tone={theme.secondaryText}>{item.text}</AppText>
            </Pressable>
          </Link>)}
        </View>
      </AnimatedEntrance>

      <AnimatedEntrance delay={190}>
        <AppCard style={[styles.foodCard, { backgroundColor: theme.surface, borderColor: theme.border }]}>
          <View style={styles.foodHeadingCopy}>
            <AppText variant="caption" tone={theme.accent} style={styles.brandLabel}>04 · A TASTE OF JAPAN</AppText>
            <AppText variant="heading2" tone={AuthBrand.forestGreen}>Familiar Favourites</AppText>
            <AppText variant="bodySmall" tone={theme.secondaryText}>Explore Japan&apos;s favourite dishes.</AppText>
          </View>
          <View style={styles.foodGrid}>
            {foodHighlights.map((food, index) => <Link key={food.title} href="/culture" asChild>
              <Pressable accessibilityRole="link" accessibilityLabel={`${food.title}, ${food.japanese}`} style={({ pressed }) => [styles.foodTile, { width: foodCellWidth, backgroundColor: theme.surfaceSecondary, borderColor: theme.border, opacity: pressed ? 0.82 : 1 }]}>
                <View style={[styles.foodIcon, { backgroundColor: theme.primarySoft }]}>
                  <AppText variant="bodyLarge" accessibilityLabel={`${food.title} illustration`}>{food.icon}</AppText>
                </View>
                <AppText variant="bodySmall" tone={AuthBrand.forestGreen} style={styles.foodJapanese}>{food.japanese}</AppText>
                <AppText variant="caption" tone={theme.secondaryText} style={styles.foodName}>{food.title}</AppText>
              </Pressable>
            </Link>)}
          </View>
          <Link href="/culture" asChild><AppButton label="EXPLORE FOOD" variant="primary" labelColor={AuthBrand.forestGreen} style={styles.foodButton} /></Link>
        </AppCard>
      </AnimatedEntrance>

      <View style={styles.footer}>
        <SakuraBloom style={styles.footerBloom} />
        <AppText variant="bodySmall" tone={theme.secondaryText} style={styles.footerText}>Keep exploring Japan with curiosity.</AppText>
        <Link href="/(tabs)/home" asChild><AppButton label="BACK TO KANORA" variant="outline" labelColor={AuthBrand.forestGreen} style={styles.backButton} /></Link>
      </View>
    </ScreenContainer>
  );
}

function SectionHeading({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string }) {
  const theme = useAppTheme();
  return <View style={styles.sectionHeading}>
    <AppText variant="caption" tone={AuthBrand.peachCoral} style={styles.sectionEyebrow}>{eyebrow}</AppText>
    <AppText variant="heading2" tone={AuthBrand.forestGreen}>{title}</AppText>
    {subtitle ? <AppText variant="bodySmall" tone={theme.secondaryText}>{subtitle}</AppText> : null}
  </View>;
}

const styles = StyleSheet.create({
  screen: { backgroundColor: AuthBrand.softCream },
  page: { flexGrow: 1, alignItems: 'stretch', paddingHorizontal: Spacing.lg, paddingTop: 0, paddingBottom: Spacing.xl, gap: Spacing.lg },
  topBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: Spacing.xs, marginBottom: Spacing.md },
  brandLabel: { letterSpacing: 1.1, fontWeight: '700' },
  hero: { height: 246, padding: Spacing.lg, borderRadius: BorderRadius.lg, overflow: 'hidden', justifyContent: 'flex-end', backgroundColor: AuthBrand.forestGreen },
  moon: { position: 'absolute', width: 160, height: 160, borderRadius: BorderRadius.pill, right: -16, top: 8, backgroundColor: '#E7DCC9' },
  mountainBack: { position: 'absolute', width: 260, height: 100, right: -32, bottom: 0, borderTopLeftRadius: 180, borderTopRightRadius: 90, backgroundColor: '#647663', transform: [{ rotate: '-12deg' }] },
  mountainFront: { position: 'absolute', width: 330, height: 82, right: -58, bottom: -32, borderTopLeftRadius: 200, borderTopRightRadius: 120, backgroundColor: '#435845', transform: [{ rotate: '7deg' }] },
  bloomOne: { position: 'absolute', right: 80, top: 34, fontSize: 30 },
  bloomTwo: { position: 'absolute', right: 33, top: 97, fontSize: 22 },
  heroCopy: { zIndex: 2, gap: Spacing.xxs, maxWidth: '82%' },
  heroEyebrow: { letterSpacing: 1.6, fontWeight: '700' },
  heroTitle: { fontSize: 36, lineHeight: 44 },
  heroSubtitle: { maxWidth: 280 },
  heroSeal: { position: 'absolute', right: Spacing.lg, bottom: Spacing.lg, zIndex: 2 },
  sectionHeading: { gap: Spacing.xs, marginBottom: Spacing.xs },
  sectionEyebrow: { letterSpacing: 1.2, fontWeight: '700' },
  timeline: { gap: Spacing.sm },
  timelineItem: { flexDirection: 'row', gap: Spacing.sm },
  timelineRail: { width: 18, alignItems: 'center' },
  timelineDot: { width: 11, height: 11, borderRadius: BorderRadius.pill, marginTop: Spacing.lg },
  timelineLine: { width: 2, flex: 1, minHeight: 16 },
  periodCard: { flex: 1, flexDirection: 'row', alignItems: 'stretch', overflow: 'hidden', borderWidth: 1, borderRadius: BorderRadius.lg },
  periodArt: { width: 86, alignItems: 'center', justifyContent: 'center', gap: Spacing.xs, paddingVertical: Spacing.sm },
  artLabel: { fontSize: 9, letterSpacing: 0.7 },
  periodCopy: { flex: 1, padding: Spacing.md, gap: Spacing.xxs },
  periodDate: { fontWeight: '700' },
  learnMore: { marginTop: Spacing.xs, fontWeight: '700' },
  figureGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm },
  figureCard: { flexBasis: '47%', flexGrow: 1, minWidth: 142, gap: Spacing.xs },
  figurePortrait: { width: 54, height: 54, borderRadius: BorderRadius.pill, backgroundColor: '#FFFFFFB8', alignItems: 'center', justifyContent: 'center', marginBottom: Spacing.xxs },
  roleList: { gap: Spacing.sm },
  roleCard: { gap: Spacing.xs, borderLeftWidth: 4 },
  roleHeading: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: Spacing.xs },
  sectionHeadRow: { width: '100%' },
  discoveryGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm },
  discoveryCard: { flexBasis: '47%', flexGrow: 1, minWidth: 140, minHeight: 142, borderWidth: 1, borderRadius: BorderRadius.lg, padding: Spacing.md, gap: Spacing.xs },
  foodCard: { gap: Spacing.sm, padding: Spacing.md, borderRadius: BorderRadius.lg },
  foodHeadingCopy: { gap: Spacing.xxs },
  foodGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'flex-start', gap: Spacing.xs },
  foodTile: { minHeight: 94, borderWidth: 1, borderRadius: BorderRadius.md, alignItems: 'center', justifyContent: 'center', gap: 2, paddingHorizontal: Spacing.xxs, paddingVertical: Spacing.xs },
  foodIcon: { width: 34, height: 34, borderRadius: BorderRadius.pill, alignItems: 'center', justifyContent: 'center', marginBottom: 2 },
  foodJapanese: { textAlign: 'center', lineHeight: 20, fontWeight: '600' },
  foodName: { textAlign: 'center', lineHeight: 16 },
  foodButton: { width: '100%', alignSelf: 'stretch', minHeight: 50 },
  footer: { alignItems: 'center', gap: Spacing.xs, paddingTop: Spacing.xs },
  footerBloom: { fontSize: 24 },
  footerText: { textAlign: 'center', maxWidth: 440 },
  backButton: { width: '100%', maxWidth: 320, alignSelf: 'center', minHeight: 48, paddingHorizontal: Spacing.xl },
});
