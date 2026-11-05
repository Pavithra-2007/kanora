import { Link } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { AppButton, AppCard, AppInput, AppText, ScreenContainer } from '@/components/common';
import { Spacing, colors } from '@/constants/theme';

export default function RegisterScreen() {
  return (
    <ScreenContainer scrollable contentContainerStyle={styles.content}>
      <View style={styles.heading}>
        <AppText variant="caption" tone={colors.primary} style={styles.eyebrow}>START YOUR JOURNEY</AppText>
        <AppText variant="heading">Create your account</AppText>
        <AppText variant="bodySmall" tone={colors.secondaryText}>
          Registration will be connected in a later phase.
        </AppText>
      </View>
      <AppCard style={styles.card}>
        <AppInput label="Name" placeholder="Your name" autoCapitalize="words" />
        <AppInput label="Email" placeholder="you@example.com" keyboardType="email-address" autoCapitalize="none" />
        <AppInput label="Password" placeholder="Create a password" secureTextEntry />
        <AppButton label="Create account" disabled />
        <AppText variant="caption" tone={colors.secondaryText}>
          Registration is not active yet. Your details are not sent or stored.
        </AppText>
      </AppCard>
      <Link href="/login" asChild>
        <AppButton label="I already have an account" variant="ghost" />
      </Link>
      <Link href="/welcome" asChild>
        <AppButton label="Back to welcome" variant="ghost" size="small" />
      </Link>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: { justifyContent: 'center', paddingVertical: Spacing.xl },
  heading: { gap: Spacing.sm },
  eyebrow: { letterSpacing: 1.5, fontWeight: '700' },
  card: { gap: Spacing.md },
});
