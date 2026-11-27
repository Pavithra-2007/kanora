import { Image } from 'expo-image';
import { Link } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { AnimatedEntrance, AppButton, AppCard, AppText, ScreenContainer } from '@/components/common';
import { AuthBrand } from '@/constants/auth-brand';
import { BorderRadius, Spacing } from '@/constants/theme';
import { jlptLevels } from '@/features/explore/explore-data';

const writingSystems = [
  { symbol: 'あ', name: 'Hiragana', description: 'Everyday Japanese sounds and grammar.' },
  { symbol: 'ア', name: 'Katakana', description: 'Many borrowed words and sound effects.' },
  { symbol: '漢', name: 'Kanji', description: 'Meaningful characters used in words.' },
] as const;

export default function ExploreScreen() {
  return (
    <ScreenContainer scrollable style={styles.screen} contentContainerStyle={styles.page}>
      <AnimatedEntrance>
        <View style={styles.topBar}>
          <AppText variant="caption" tone={AuthBrand.forestGreen} style={styles.brandLabel}>KANORA · DISCOVER</AppText>
          <AppText variant="caption" tone={AuthBrand.peachCoral}>にほんご</AppText>
        </View>
        <View style={styles.hero}>
          <Image source={require('../../assets/branding/welcome-girl-ninja.jpg')} contentFit="cover" accessibilityLabel="Cherry blossoms in a Japanese mountain landscape" style={styles.heroImage} />
          <View style={styles.heroScrim} />
          <View style={styles.heroCopy}>
            <AppText variant="caption" tone="#FFF6E9" style={styles.heroEyebrow}>A LITTLE GUIDE TO</AppText>
            <AppText variant="display" tone="#FFF6E9" style={styles.heroTitle}>NIHONGO</AppText>
            <AppText variant="bodySmall" tone="#FFF6E9">Japanese language & culture</AppText>
          </View>
        </View>
      </AnimatedEntrance>

      <AnimatedEntrance delay={45}>
        <SectionTitle number="01" title="Japanese language" />
        <AppCard style={styles.introCard}>
          <AppText variant="bodyMedium" tone={AuthBrand.forestGreen}>Japanese connects sounds, characters, and context.</AppText>
          <AppText variant="bodySmall" tone={AuthBrand.muted}>Learn useful phrases a little at a time, then build toward real reading and conversation.</AppText>
          <Link href="/(tabs)/lessons" asChild><AppButton label="Start learning" labelColor={AuthBrand.forestGreen} variant="outline" size="small" /></Link>
        </AppCard>
      </AnimatedEntrance>

      <AnimatedEntrance delay={80}>
        <SectionTitle number="02" title="Writing systems" subtitle="Three systems work together in written Japanese." />
        <View style={styles.systemList}>
          {writingSystems.map((system, index) => <AppCard key={system.name} variant="flat" style={[styles.systemCard, { backgroundColor: index === 1 ? '#FFF0E5' : index === 2 ? '#EFF4EC' : '#FBE8EC' }]}>
            <View style={styles.systemMark}><AppText variant="heading2" tone={AuthBrand.forestGreen}>{system.symbol}</AppText></View>
            <View style={styles.systemCopy}><AppText variant="subheading" tone={AuthBrand.forestGreen}>{system.name}</AppText><AppText variant="caption" tone={AuthBrand.muted}>{system.description}</AppText></View>
          </AppCard>)}
        </View>
        <Link href="/(tabs)/lessons" asChild><AppButton label="Open Hiragana & Katakana charts in Learning" labelColor={AuthBrand.forestGreen} variant="outline" /></Link>
      </AnimatedEntrance>

      <AnimatedEntrance delay={110}>
        <SectionTitle number="03" title="JLPT levels" subtitle="A compact path from first steps to advanced understanding." />
        <View style={styles.levelGrid}>
          {jlptLevels.map((item, index) => <AppCard key={item.level} variant="flat" style={[styles.levelCard, index % 2 === 1 && styles.levelAlt]}>
            <AppText variant="heading3" tone={AuthBrand.forestGreen}>{item.level}</AppText>
            <AppText variant="caption" tone={AuthBrand.muted}>{item.stage}</AppText>
          </AppCard>)}
        </View>
      </AnimatedEntrance>

      <AnimatedEntrance delay={140}>
        <SectionTitle number="04" title="Japanese culture" subtitle="Language lives in everyday moments, food, seasons, and traditions." />
        <AppCard style={styles.cultureCard}>
          <View style={styles.cultureRow}><AppText variant="display" accessibilityLabel="Cherry blossom">🌸</AppText><View style={styles.cultureCopy}><AppText variant="heading3" tone={AuthBrand.forestGreen}>Discover Japan</AppText><AppText variant="bodySmall" tone={AuthBrand.muted}>Explore familiar dishes, seasonal celebrations, and useful Japanese phrases.</AppText></View></View>
          <Link href="/culture" asChild><AppButton label="Explore culture & food" labelColor={AuthBrand.forestGreen} variant="primary" /></Link>
        </AppCard>
      </AnimatedEntrance>

      <View style={styles.footer}>
        <AppText variant="caption" tone={AuthBrand.muted}>Your next discovery can start with one word.</AppText>
        <Link href="/welcome" asChild><AppButton label="Back to KANORA" labelColor={AuthBrand.forestGreen} variant="ghost" /></Link>
      </View>
    </ScreenContainer>
  );
}

function SectionTitle({ number, title, subtitle }: { number: string; title: string; subtitle?: string }) {
  return <View style={styles.sectionTitle}><AppText variant="caption" tone={AuthBrand.peachCoral} style={styles.sectionNumber}>{number} · NIHONGO</AppText><AppText variant="heading2" tone={AuthBrand.forestGreen}>{title}</AppText>{subtitle ? <AppText variant="bodySmall" tone={AuthBrand.muted}>{subtitle}</AppText> : null}</View>;
}

const styles = StyleSheet.create({
  screen: { backgroundColor: AuthBrand.softCream },
  page: { flexGrow: 1, alignItems: 'stretch', paddingHorizontal: Spacing.lg, paddingTop: Spacing.sm, paddingBottom: Spacing.xl, gap: Spacing.xl },
  topBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: Spacing.md },
  brandLabel: { letterSpacing: 1.2, fontWeight: '700' },
  hero: { height: 190, borderRadius: BorderRadius.lg, overflow: 'hidden', justifyContent: 'flex-end', backgroundColor: AuthBrand.forestGreen },
  heroImage: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0 },
  heroScrim: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, backgroundColor: 'rgba(22,35,29,0.42)' },
  heroCopy: { padding: Spacing.lg, gap: Spacing.xxs },
  heroEyebrow: { letterSpacing: 1.4, fontWeight: '700' },
  heroTitle: { fontSize: 38, lineHeight: 44, letterSpacing: 3 },
  sectionTitle: { gap: Spacing.xs, marginBottom: Spacing.md },
  sectionNumber: { letterSpacing: 1.1, fontWeight: '700' },
  introCard: { gap: Spacing.sm, backgroundColor: '#FFFFFF', borderColor: AuthBrand.border },
  systemList: { gap: Spacing.sm, marginBottom: Spacing.md },
  systemCard: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md, borderColor: AuthBrand.border },
  systemMark: { width: 48, height: 48, borderRadius: BorderRadius.md, backgroundColor: '#FFFFFFB8', alignItems: 'center', justifyContent: 'center' },
  systemCopy: { flex: 1, gap: Spacing.xxs },
  levelGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm },
  levelCard: { flexBasis: '30%', flexGrow: 1, minHeight: 80, gap: Spacing.xs, backgroundColor: '#FBE8EC', borderColor: AuthBrand.border },
  levelAlt: { backgroundColor: '#EFF4EC' },
  cultureCard: { gap: Spacing.md, backgroundColor: '#FFF0E5', borderColor: AuthBrand.border },
  cultureRow: { flexDirection: 'row', gap: Spacing.md, alignItems: 'center' },
  cultureCopy: { flex: 1, gap: Spacing.xs },
  footer: { alignItems: 'center', gap: Spacing.sm, paddingTop: Spacing.sm },
});
