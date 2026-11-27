import { useMutation } from '@tanstack/react-query';
import { Link, router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import {
  AnimatedEntrance,
  AppButton,
  AppCard,
  AppInput,
  AppText,
  ScreenContainer,
} from '@/components/common';
import { AuthBrandLogo } from '@/components/common/AuthBrandLogo';
import { AuthBrand } from '@/constants/auth-brand';
import { Spacing } from '@/constants/theme';
import { getAuthErrorMessage, registerAccount } from '@/services/auth-api';
import { useAuthStore } from '@/store/auth-store';

export default function RegisterScreen() {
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
    <ScreenContainer
      scrollable
      keyboardAware
      style={styles.screen}
      contentContainerStyle={styles.content}>
      <AnimatedEntrance>
        <AuthBrandLogo />
      </AnimatedEntrance>

      <AnimatedEntrance delay={70}>
        <View style={styles.heading}>
          <AppText variant="heading1" tone={AuthBrand.forestGreen} style={styles.title}>
            Create Your Account
          </AppText>
          <AppText variant="bodyMedium" tone={AuthBrand.muted}>
            Start your Japanese learning journey with KANORA.
          </AppText>
        </View>
      </AnimatedEntrance>

      <AnimatedEntrance delay={130}>
        <AppCard style={styles.formCard}>
          <AppInput
            label="Full name"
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
              containerStyle={styles.inputContainer}
            />
            <AppText variant="caption" tone={AuthBrand.muted} style={styles.helperText}>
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
            containerStyle={styles.inputContainer}
          />

          <Pressable
            onPress={() => setShowPassword((visible) => !visible)}
            accessibilityRole="button"
            accessibilityLabel={showPassword ? 'Hide passwords' : 'Show passwords'}
            style={styles.visibilityToggle}>
            <AppText variant="caption" tone={AuthBrand.forestGreen} style={styles.visibilityText}>
              {showPassword ? 'Hide passwords' : 'Show passwords'}
            </AppText>
          </Pressable>

          {mutation.isError ? (
            <View style={styles.errorBox}>
              <AppText variant="bodySmall" tone={AuthBrand.error} accessibilityRole="alert">
                {getAuthErrorMessage(mutation.error)}
              </AppText>
            </View>
          ) : null}

          <AppButton
            label="CREATE ACCOUNT"
            labelColor={AuthBrand.forestGreen}
            onPress={submit}
            loading={mutation.isPending}
            disabled={mutation.isPending}
            style={styles.primaryButton}
          />
        </AppCard>
      </AnimatedEntrance>

      <AnimatedEntrance delay={190}>
        <View style={styles.footer}>
          <View style={styles.footerLinkRow}>
            <AppText variant="bodySmall" tone={AuthBrand.forestGreen}>
              Already have an account?
            </AppText>
            <Link href="/login" asChild>
              <Pressable accessibilityRole="link" style={styles.inlineLink}>
                <AppText variant="bodySmall" tone={AuthBrand.forestGreen} style={styles.linkText}>
                  Login
                </AppText>
              </Pressable>
            </Link>
          </View>
          <Link href="/welcome" asChild>
            <AppButton label="Back to welcome" variant="ghost" size="small" style={styles.backButton} />
          </Link>
        </View>
      </AnimatedEntrance>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  screen: { backgroundColor: AuthBrand.softCream },
  content: {
    flexGrow: 1,
    justifyContent: 'flex-start',
    alignItems: 'stretch',
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.lg,
    gap: Spacing.md,
  },
  heading: { gap: Spacing.xs },
  title: { lineHeight: 38 },
  formCard: {
    width: '100%',
    gap: Spacing.md,
    padding: Spacing.lg,
    borderRadius: 24,
    backgroundColor: AuthBrand.surface,
    borderColor: AuthBrand.border,
  },
  inputContainer: { width: '100%' },
  passwordField: { gap: Spacing.xxs },
  helperText: { paddingHorizontal: Spacing.xxs },
  visibilityToggle: {
    minHeight: 44,
    alignSelf: 'flex-end',
    justifyContent: 'center',
    paddingHorizontal: Spacing.xs,
  },
  visibilityText: { fontWeight: '700' },
  errorBox: {
    borderLeftWidth: 3,
    borderLeftColor: AuthBrand.error,
    borderRadius: 12,
    backgroundColor: '#FFF0EE',
    padding: Spacing.md,
  },
  primaryButton: {
    minHeight: 54,
    backgroundColor: AuthBrand.blossomPink,
    borderWidth: 1,
    borderColor: AuthBrand.blossomPink,
    borderRadius: 16,
  },
  footer: { alignItems: 'center', gap: Spacing.xxs },
  footerLinkRow: {
    minHeight: 44,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    flexWrap: 'wrap',
    columnGap: Spacing.xs,
  },
  inlineLink: { minHeight: 44, justifyContent: 'center' },
  linkText: { fontWeight: '700', textDecorationLine: 'underline' },
  backButton: { minHeight: 40 },
});
