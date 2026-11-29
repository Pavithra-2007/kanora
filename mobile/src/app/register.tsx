import { useMutation } from '@tanstack/react-query';
import { Link, router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import {
  AnimatedEntrance,
  AppButton,
  AppInput,
  AppText,
  AuthGlassPanel,
  AuthScreenShell,
} from '@/components/common';
import { AuthBrandLogo } from '@/components/common/AuthBrandLogo';
import { PasswordVisibilityInput } from '@/components/common/PasswordVisibilityInput';
import { AuthBrand } from '@/constants/auth-brand';
import { BorderRadius, Spacing } from '@/constants/theme';
import { getAuthErrorMessage, registerAccount } from '@/services/auth-api';
import { useAuthStore } from '@/store/auth-store';

export default function RegisterScreen() {
  const setAuthenticatedUser = useAuthStore((state) => state.setAuthenticatedUser);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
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
    if (mutation.isPending) return;
    setSubmitted(true);
    mutation.reset();
    if (
      cleanName.length < 2
      || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)
      || password.length < 8
      || password !== confirmPassword
    ) {
      return;
    }
    mutation.mutate({ name: cleanName, email: cleanEmail.toLowerCase(), password });
  }

  return (
    <AuthScreenShell keyboardAware contentStyle={styles.content}>
      <StatusBar style="light" />
      <AnimatedEntrance style={styles.logoPlate}>
        <AuthBrandLogo maxWidth={230} />
      </AnimatedEntrance>

      <AnimatedEntrance delay={70}>
        <View style={styles.heading}>
          <AppText variant="heading1" tone="#FFF8F4" style={styles.title}>
            Sign up
          </AppText>
          <AppText variant="bodyMedium" tone="#F5E8E8" style={styles.subtitle}>
            Start your Japanese learning journey.
          </AppText>
        </View>
      </AnimatedEntrance>

      <AnimatedEntrance delay={130}>
        <AuthGlassPanel style={styles.formCard}>
          <AppInput
            label="Full name"
            labelColor="#FFF8F4"
            value={name}
            onChangeText={setName}
            placeholder="Your full name"
            autoCapitalize="words"
            autoComplete="name"
            textContentType="name"
            returnKeyType="next"
            error={nameError}
            containerStyle={styles.inputContainer}
          />

          <AppInput
            label="Email address"
            labelColor="#FFF8F4"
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
            containerStyle={styles.inputContainer}
          />

          <View style={styles.passwordField}>
            <PasswordVisibilityInput
              label="Password"
              labelColor="#FFF8F4"
              value={password}
              onChangeText={setPassword}
              placeholder="Create a password"
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="new-password"
              textContentType="newPassword"
              returnKeyType="next"
              error={passwordError}
              containerStyle={styles.inputContainer}
            />
            <AppText variant="caption" tone="#F5E8E8" style={styles.helperText}>
              Use at least 8 characters.
            </AppText>
          </View>

          <PasswordVisibilityInput
            label="Confirm password"
            labelColor="#FFF8F4"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            placeholder="Enter your password again"
            autoCapitalize="none"
            autoCorrect={false}
            autoComplete="new-password"
            textContentType="newPassword"
            returnKeyType="done"
            onSubmitEditing={submit}
            error={confirmError}
            containerStyle={styles.inputContainer}
          />

          {mutation.isError ? (
            <View style={styles.errorBox}>
              <AppText variant="bodySmall" tone={AuthBrand.error} accessibilityRole="alert">
                {getAuthErrorMessage(mutation.error)}
              </AppText>
            </View>
          ) : null}

          <AppButton
            label="SIGN UP"
            labelColor={AuthBrand.forestGreen}
            onPress={submit}
            loading={mutation.isPending}
            disabled={mutation.isPending}
            style={styles.primaryButton}
          />
        </AuthGlassPanel>
      </AnimatedEntrance>

      <AnimatedEntrance delay={190}>
        <View style={styles.footer}>
          <AppText variant="bodySmall" tone="#FFF8F4" style={styles.accountPrompt}>
            Have an account?
          </AppText>
          <Link href="/login" asChild>
            <Pressable accessibilityRole="link" style={styles.inlineLink}>
              <AppText variant="bodySmall" tone="#F5D4DE" style={styles.linkText}>
                LOGIN
              </AppText>
            </Pressable>
          </Link>
          <Link href="/welcome" asChild>
            <AppButton label="Back to welcome" variant="ghost" size="small" style={styles.backButton} />
          </Link>
        </View>
      </AnimatedEntrance>
    </AuthScreenShell>
  );
}

const styles = StyleSheet.create({
  content: {
    flexGrow: 1,
    justifyContent: 'flex-start',
    alignItems: 'stretch',
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.lg,
    gap: Spacing.md,
  },
  logoPlate: { width: '60%', maxWidth: 230, alignSelf: 'center', borderRadius: 16, overflow: 'hidden', backgroundColor: 'rgba(255, 248, 241, 0.94)', paddingHorizontal: 8 },
  heading: { gap: Spacing.xs, alignItems: 'center' },
  title: { lineHeight: 38, textAlign: 'center' },
  subtitle: { textAlign: 'center' },
  formCard: {
    width: '100%',
    gap: Spacing.md,
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
    backgroundColor: 'rgba(13, 22, 29, 0.80)',
    borderColor: 'rgba(255,255,255,0.24)',
  },
  inputContainer: { width: '100%' },
  passwordField: { gap: Spacing.xxs },
  helperText: { paddingHorizontal: Spacing.xxs },
  errorBox: {
    borderLeftWidth: 3,
    borderLeftColor: AuthBrand.error,
    borderRadius: BorderRadius.sm,
    backgroundColor: AuthBrand.errorSoft,
    padding: Spacing.md,
  },
  primaryButton: {
    minHeight: 54,
    backgroundColor: AuthBrand.blossomPink,
    borderWidth: 1,
    borderColor: AuthBrand.blossomPink,
    borderRadius: BorderRadius.md,
  },
  footer: { width: '100%', alignItems: 'center', gap: Spacing.xxs },
  accountPrompt: {
    width: '100%',
    flexShrink: 1,
    textAlign: 'center',
    minHeight: 44,
    textAlignVertical: 'center',
  },
  inlineLink: { minHeight: 44, minWidth: 64, paddingHorizontal: Spacing.sm, justifyContent: 'center', alignItems: 'center' },
  linkText: { fontWeight: '700', textDecorationLine: 'underline', letterSpacing: 1 },
  backButton: { minHeight: 40 },
});
