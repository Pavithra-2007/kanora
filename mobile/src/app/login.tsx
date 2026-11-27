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
import { getAuthErrorMessage, loginAccount } from '@/services/auth-api';
import { useAuthStore } from '@/store/auth-store';

export default function LoginScreen() {
  const setAuthenticatedUser = useAuthStore((state) => state.setAuthenticatedUser);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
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
    if (mutation.isPending) return;
    setSubmitted(true);
    mutation.reset();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail) || password.length === 0) return;
    mutation.mutate({ email: cleanEmail.toLowerCase(), password });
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
            Welcome Back!
          </AppText>
          <AppText variant="bodyMedium" tone={AuthBrand.muted}>
            Continue your Japanese learning journey.
          </AppText>
        </View>
      </AnimatedEntrance>

      <AnimatedEntrance delay={130}>
        <AppCard style={styles.formCard}>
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
              placeholder="Enter your password"
              secureTextEntry={!showPassword}
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="current-password"
              textContentType="password"
              returnKeyType="done"
              onSubmitEditing={submit}
              error={passwordError}
              containerStyle={styles.inputContainer}
            />
            <Pressable
              onPress={() => setShowPassword((visible) => !visible)}
              accessibilityRole="button"
              accessibilityLabel={showPassword ? 'Hide password' : 'Show password'}
              style={styles.visibilityToggle}>
              <AppText variant="caption" tone={AuthBrand.forestGreen} style={styles.visibilityText}>
                {showPassword ? 'Hide password' : 'Show password'}
              </AppText>
            </Pressable>
          </View>

          {mutation.isError ? (
            <View style={styles.errorBox}>
              <AppText variant="bodySmall" tone={AuthBrand.error} accessibilityRole="alert">
                {getAuthErrorMessage(mutation.error)}
              </AppText>
            </View>
          ) : null}

          <AppButton
            label="LOGIN"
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
              Don’t have an account?
            </AppText>
            <Link href="/register" asChild>
              <Pressable accessibilityRole="link" style={styles.inlineLink}>
                <AppText variant="bodySmall" tone={AuthBrand.forestGreen} style={styles.linkText}>
                  Create Account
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
  visibilityToggle: {
    minHeight: 40,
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
