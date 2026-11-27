import { useMutation } from '@tanstack/react-query';
import { Link, router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppButton, AppCard, AppInput, AppText, ScreenContainer } from '@/components/common';
import { Spacing } from '@/constants/theme';
import { getAuthErrorMessage, loginAccount } from '@/services/auth-api';
import { useAuthStore } from '@/store/auth-store';
import { useAppTheme } from '@/theme';

export default function LoginScreen() {
  const theme = useAppTheme();
  const setAuthenticatedUser = useAuthStore((state) => state.setAuthenticatedUser);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const mutation = useMutation({
    mutationFn: loginAccount,
    onSuccess: (user) => {
      setAuthenticatedUser(user);
      router.replace('/home');
    },
  });

  const cleanEmail = email.trim();
  const emailError = submitted && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)
    ? 'Enter a valid email address.'
    : undefined;
  const passwordError = submitted && password.length === 0 ? 'Enter your password.' : undefined;

  function submit() {
    setSubmitted(true);
    mutation.reset();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail) || password.length === 0) return;
    mutation.mutate({ email: cleanEmail.toLowerCase(), password });
  }

  return (
    <ScreenContainer scrollable contentContainerStyle={styles.content}>
      <View style={styles.heading}>
        <AppText variant="caption" tone={theme.primaryDark} style={styles.eyebrow}>WELCOME BACK</AppText>
        <AppText variant="heading">Log in to KANORA</AppText>
        <AppText variant="bodySmall" tone={theme.secondaryText}>
          Pick up your Japanese learning journey where you left off.
        </AppText>
      </View>

      <AppCard style={styles.card}>
        <AppInput
          label="Email"
          value={email}
          onChangeText={setEmail}
          placeholder="you@example.com"
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="email"
          textContentType="emailAddress"
          returnKeyType="next"
          error={emailError}
        />
        <AppInput
          label="Password"
          value={password}
          onChangeText={setPassword}
          placeholder="Enter your password"
          secureTextEntry
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="current-password"
          textContentType="password"
          returnKeyType="done"
          onSubmitEditing={submit}
          error={passwordError}
        />

        {mutation.isError ? (
          <AppText variant="bodySmall" tone={theme.error} accessibilityRole="alert">
            {getAuthErrorMessage(mutation.error)}
          </AppText>
        ) : null}

        <AppButton
          label="Sign in"
          onPress={submit}
          loading={mutation.isPending}
          disabled={mutation.isPending}
        />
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
