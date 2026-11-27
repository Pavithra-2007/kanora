import { useMutation } from '@tanstack/react-query';
import { Link, router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppButton, AppCard, AppInput, AppText, ScreenContainer } from '@/components/common';
import { Spacing } from '@/constants/theme';
import { registerAccount, getAuthErrorMessage } from '@/services/auth-api';
import { useAuthStore } from '@/store/auth-store';
import { useAppTheme } from '@/theme';

export default function RegisterScreen() {
  const theme = useAppTheme();
  const setAuthenticatedUser = useAuthStore((state) => state.setAuthenticatedUser);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const mutation = useMutation({
    mutationFn: registerAccount,
    onSuccess: (user) => {
      setAuthenticatedUser(user);
      router.replace('/home');
    },
  });

  const cleanName = name.trim();
  const cleanEmail = email.trim();
  const nameError = submitted && cleanName.length < 2 ? 'Enter your name (at least 2 characters).' : undefined;
  const emailError = submitted && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)
    ? 'Enter a valid email address.'
    : undefined;
  const passwordError = submitted && password.length < 8 ? 'Use at least 8 characters.' : undefined;
  const confirmError = submitted && password !== confirmPassword ? 'Passwords do not match.' : undefined;

  function submit() {
    setSubmitted(true);
    mutation.reset();
    if (cleanName.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail) || password.length < 8 || password !== confirmPassword) {
      return;
    }
    mutation.mutate({ name: cleanName, email: cleanEmail.toLowerCase(), password });
  }

  return (
    <ScreenContainer scrollable contentContainerStyle={styles.content}>
      <View style={styles.heading}>
        <AppText variant="caption" tone={theme.primaryDark} style={styles.eyebrow}>START YOUR JOURNEY</AppText>
        <AppText variant="heading">Create your account</AppText>
        <AppText variant="bodySmall" tone={theme.secondaryText}>
          Create a KANORA account to keep your learning journey with you.
        </AppText>
      </View>

      <AppCard style={styles.card}>
        <AppInput
          label="Name"
          value={name}
          onChangeText={setName}
          placeholder="Your name"
          autoCapitalize="words"
          autoComplete="name"
          textContentType="name"
          returnKeyType="next"
          error={nameError}
        />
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
        <View style={styles.passwordField}>
          <AppInput
            label="Password"
            value={password}
            onChangeText={setPassword}
            placeholder="Create a password"
            secureTextEntry={!showPassword}
            autoCapitalize="none"
            autoCorrect={false}
            autoComplete="new-password"
            textContentType="newPassword"
            returnKeyType="next"
            error={passwordError}
          />
          <Pressable
            onPress={() => setShowPassword((visible) => !visible)}
            accessibilityRole="button"
            accessibilityLabel={showPassword ? 'Hide password' : 'Show password'}
            style={styles.visibilityToggle}>
            <AppText variant="caption" tone={theme.primaryDark}>
              {showPassword ? 'Hide password' : 'Show password'}
            </AppText>
          </Pressable>
          <AppText variant="caption" tone={theme.secondaryText}>
            Use at least 8 characters.
          </AppText>
        </View>
        <AppInput
          label="Confirm password"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          placeholder="Enter your password again"
          secureTextEntry={!showPassword}
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="new-password"
          textContentType="newPassword"
          returnKeyType="done"
          onSubmitEditing={submit}
          error={confirmError}
        />

        {mutation.isError ? (
          <AppText variant="bodySmall" tone={theme.error} accessibilityRole="alert">
            {getAuthErrorMessage(mutation.error)}
          </AppText>
        ) : null}

        <AppButton
          label="Create account"
          onPress={submit}
          loading={mutation.isPending}
          disabled={mutation.isPending}
        />
        <AppText variant="caption" tone={theme.secondaryText}>
          Your password is protected with a one-way hash. KANORA never saves the original password.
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
  passwordField: { gap: Spacing.xs },
  visibilityToggle: { alignSelf: 'flex-end', minHeight: 40, justifyContent: 'center', paddingHorizontal: Spacing.xs },
});
