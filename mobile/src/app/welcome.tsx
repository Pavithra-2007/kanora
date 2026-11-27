import { Link } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import {
  AnimatedEntrance,
  AppButton,
  AppCard,
  AppText,
  SakuraBloom,
  ScreenContainer,
} from '@/components/common';
import { BorderRadius, Spacing } from '@/constants/theme';

const brand = {
  blossomPink: '#FFC1CC',
  peachCoral: '#FFB08A',
  sageGreen: '#A8C5A0',
  softCream: '#FFF6E9',
  forestGreen: '#334236',
  card: '#FFFCF7',
  border: '#E8DED1',
} as const;

export default function WelcomeScreen() {
  return (
    <ScreenContainer
      scrollable
      style={styles.screen}
      contentContainerStyle={styles.content}>
      <AnimatedEntrance>
        <View style={styles.brandRow}>
          <View style={styles.wordmarkGroup}>
            <AppText variant="heading3" tone={brand.forestGreen} style={styles.wordmark}>KANORA</AppText>
            <AppText variant="caption" tone={brand.forestGreen} style={styles.brandCaption}>
              JAPANESE, ONE PETAL AT A TIME
            </AppText>
          </View>
          <SakuraBloom style={styles.bloom} />
        </View>
      </AnimatedEntrance>

      <AnimatedEntrance delay={70}>
        <View style={styles.hero}>
          <AppText variant="caption" tone={brand.forestGreen} style={styles.eyebrow}>
            YOUR JOURNEY STARTS HERE
          </AppText>
          <AppText variant="heading1" tone={brand.forestGreen}>
            こんにちは
          </AppText>
          <AppText variant="bodyMedium" tone={brand.forestGreen} style={styles.tagline}>
            A little Japanese, a little every day.
          </AppText>
        </View>
      </AnimatedEntrance>

      <AnimatedEntrance delay={140}>
        <AppCard style={styles.welcomeCard}>
          <View style={styles.cardAccentRow}>
            <View style={styles.accentDot} />
            <AppText variant="caption" tone={brand.forestGreen} style={styles.cardEyebrow}>
              GROW AT YOUR OWN PACE
            </AppText>
          </View>
          <AppText variant="heading3" tone={brand.forestGreen} style={styles.cardTitle}>
            Your Japanese story begins with one small step.
          </AppText>
          <AppText variant="bodySmall" tone={brand.forestGreen} style={styles.cardDescription}>
            Explore kana, build confidence, and make a little progress every day with KANORA.
          </AppText>

          <View style={styles.actions}>
            <Link href="/register" asChild>
              <AppButton
                label="CREATE ACCOUNT"
                labelColor={brand.forestGreen}
                style={styles.createButton}
              />
            </Link>
            <Link href="/login" asChild>
              <AppButton
                label="I ALREADY HAVE AN ACCOUNT"
                variant="secondary"
                style={styles.loginButton}
              />
            </Link>
          </View>
        </AppCard>
      </AnimatedEntrance>

      <AnimatedEntrance delay={210}>
        <Link href="/home" asChild>
          <AppButton label="Explore KANORA" variant="ghost" style={styles.exploreButton} />
        </Link>
      </AnimatedEntrance>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  screen: { backgroundColor: brand.softCream },
  content: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.lg,
    gap: Spacing.md,
  },
  brandRow: {
    minHeight: 58,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  wordmarkGroup: { flex: 1, gap: 1 },
  wordmark: { letterSpacing: 2.2, lineHeight: 26 },
  brandCaption: { letterSpacing: 0.7, fontWeight: '700' },
  bloom: { fontSize: 30, lineHeight: 36, color: brand.blossomPink },
  hero: { gap: Spacing.xs, paddingTop: Spacing.xs, paddingBottom: Spacing.xs },
  eyebrow: { letterSpacing: 1.5, fontWeight: '700' },
  tagline: { fontWeight: '500' },
  welcomeCard: {
    gap: Spacing.sm,
    padding: Spacing.lg,
    borderRadius: BorderRadius.xl,
    backgroundColor: brand.card,
    borderColor: brand.border,
  },
  cardAccentRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.xs },
  accentDot: {
    width: 9,
    height: 9,
    borderRadius: BorderRadius.pill,
    backgroundColor: brand.peachCoral,
  },
  cardEyebrow: { letterSpacing: 1.1, fontWeight: '700' },
  cardTitle: { lineHeight: 27 },
  cardDescription: { lineHeight: 21 },
  actions: { gap: Spacing.sm, paddingTop: Spacing.xs },
  createButton: {
    minHeight: 54,
    backgroundColor: brand.blossomPink,
    borderWidth: 1,
    borderColor: brand.blossomPink,
    borderRadius: BorderRadius.md,
  },
  loginButton: {
    minHeight: 52,
    backgroundColor: brand.softCream,
    borderWidth: 1,
    borderColor: brand.sageGreen,
    borderRadius: BorderRadius.md,
  },
  exploreButton: { alignSelf: 'center' },
});
