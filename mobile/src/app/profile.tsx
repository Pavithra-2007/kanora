import { Link } from 'expo-router';
import { StyleSheet } from 'react-native';

import { AppButton, AppCard, AppText, ScreenContainer } from '@/components/common';
import { Spacing, colors } from '@/constants/theme';
import { useAuthStore } from '@/store/auth-store';

export default function ProfileScreen() {
  const user = useAuthStore((state) => state.user);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const logout = useAuthStore((state) => state.logout);

  return (
    <ScreenContainer scrollable contentContainerStyle={styles.content}>
      <AppText variant="caption" tone={colors.primary} style={styles.eyebrow}>YOUR SPACE</AppText>
      <AppText variant="heading">Profile</AppText>
      <AppCard style={styles.card}>
        {isAuthenticated && user ? (
          <>
            <AppText variant="subheading">{user.name}</AppText>
            <AppText variant="bodySmall" tone={colors.secondaryText}>{user.email}</AppText>
            <AppButton label="Log out" variant="outline" onPress={logout} />
          </>
        ) : (
          <>
            <AppText variant="subheading">Your profile will live here</AppText>
            <AppText variant="bodySmall" tone={colors.secondaryText}>
              Sign in and account details are not connected yet.
            </AppText>
            <Link href="/login" asChild>
              <AppButton label="Go to login" />
            </Link>
          </>
        )}
      </AppCard>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: { paddingVertical: Spacing.xl },
  eyebrow: { letterSpacing: 1.5, fontWeight: '700' },
  card: { gap: Spacing.md },
});
