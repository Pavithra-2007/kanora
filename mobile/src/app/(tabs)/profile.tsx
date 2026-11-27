import { Link } from 'expo-router';
import { StyleSheet } from 'react-native';

import { AppButton, AppCard, AppHeader, AppText, ScreenContainer } from '@/components/common';
import { Spacing } from '@/constants/theme';
import { logoutAccount } from '@/services/auth-api';
import { useAppTheme } from '@/theme';
import { useAuthStore } from '@/store/auth-store';

export default function ProfileScreen() {
  const theme = useAppTheme();
  const user = useAuthStore((state) => state.user);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const logout = useAuthStore((state) => state.logout);

  return (
    <ScreenContainer scrollable contentContainerStyle={styles.content}>
      <AppHeader title="Your profile" subtitle="Account settings and learner details." />
      <AppCard style={styles.card}>
        {isAuthenticated && user ? (
          <>
            <AppText variant="subheading">{user.name}</AppText>
            <AppText variant="bodySmall" tone={theme.secondaryText}>{user.email}</AppText>
            <AppButton
              label="Log out"
              variant="outline"
              loading={false}
              onPress={async () => {
                try {
                  await logoutAccount();
                } finally {
                  logout();
                }
              }}
            />
          </>
        ) : (
          <>
            <AppText variant="subheading">Your learner profile</AppText>
            <AppText variant="bodySmall" tone={theme.secondaryText}>
              Sign in or create an account to keep your learning profile with you.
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
  card: { gap: Spacing.md },
});
