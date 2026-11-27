import { View, StyleSheet } from 'react-native';
import { Link } from 'expo-router';

import { AppButton, AppCard, AppText, BrandPlaceholder, ScreenContainer } from '@/components/common';
import { BorderRadius, Spacing } from '@/constants/theme';
import { useAppTheme } from '@/theme';

export default function WelcomeScreen() {
  const theme = useAppTheme();
  return (
    <ScreenContainer scrollable contentContainerStyle={styles.content}>
      <View style={styles.hero}>
        <AppText variant="caption" tone={theme.secondaryText} style={styles.eyebrow}>
          YOUR JAPANESE JOURNEY
        </AppText>
        <AppText variant="display" tone={theme.primaryDark} style={styles.japanese}>
          こんにちは
        </AppText>
        <BrandPlaceholder style={styles.brand} />
        <AppText tone={theme.secondaryText} style={styles.description}>
          Learn Japanese one small step at a time, from your first kana to JLPT N1.
        </AppText>
      </View>

      <AppCard style={styles.card}>
        <AppText variant="caption" tone={theme.primaryDark} style={styles.cardEyebrow}>
          A FRIENDLY PLACE TO BEGIN
        </AppText>
        <AppText variant="subheading">Make a little progress every day.</AppText>
        <AppText variant="bodySmall" tone={theme.secondaryText}>
          Start with the basics and grow your confidence at your own pace.
        </AppText>
        <Link href="/register" asChild>
          <AppButton label="Create an account" />
        </Link>
        <Link href="/login" asChild>
          <AppButton label="I already have an account" variant="outline" />
        </Link>
      </AppCard>

      <Link href="/home" asChild>
        <AppButton label="Explore KANORA" variant="ghost" />
      </Link>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: { justifyContent: 'center', paddingVertical: Spacing.xl },
  hero: { gap: Spacing.sm, paddingVertical: Spacing.md },
  eyebrow: { letterSpacing: 2, fontWeight: '700' },
  japanese: { marginTop: Spacing.sm },
  brand: { marginTop: Spacing.xs },
  description: { maxWidth: 420 },
  card: { gap: Spacing.md, borderRadius: BorderRadius.xl },
  cardEyebrow: { letterSpacing: 1.4, fontWeight: '700' },
});
