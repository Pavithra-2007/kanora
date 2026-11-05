import { Link } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { AppButton, AppCard, AppInput, AppText, ScreenContainer } from '@/components/common';
import { Spacing, colors } from '@/constants/theme';

export default function LoginScreen() {
  return (
    <ScreenContainer scrollable contentContainerStyle={styles.content}>
      <View style={styles.heading}>
        <AppText variant="caption" tone={colors.primary} style={styles.eyebrow}>WELCOME BACK</AppText>
        <AppText variant="heading">Log in to KANORA</AppText>
        <AppText variant="bodySmall" tone={colors.secondaryText}>
          Account access will be connected in a later phase.
        </AppText>
      </View>
      <AppCard style={styles.card}>
        <AppInput label="Email" placeholder="you@example.com" keyboardType="email-address" autoCapitalize="none" />
        <AppInput label="Password" placeholder="Enter your password" secureTextEntry />
        <AppButton label="Sign in" disabled />
        <AppText variant="caption" tone={colors.secondaryText}>
          Sign in is not active yet. Your details are not sent or stored.
        </AppText>
      </AppCard>
      <Link href="/register" asChild>
        <AppButton label="Create a new account" variant="ghost" />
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
