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
import { PasswordVisibilityInput } from '@/components/common/PasswordVisibilityInput';
import { AuthBrand } from '@/constants/auth-brand';
import { BorderRadius, Spacing } from '@/constants/theme';
import { getAuthErrorMessage, loginAccount } from '@/services/auth-api';
import { useAuthStore } from '@/store/auth-store';

export default function LoginScreen() {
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

          <PasswordVisibilityInput
            label="Password"
            value={password}
            onChangeText={setPassword}
            placeholder="Enter your password"
            autoCapitalize="none"
            autoCorrect={false}
            autoComplete="current-password"
            textContentType="password"
            returnKeyType="done"
            onSubmitEditing={submit}
            error={passwordError}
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
    borderRadius: BorderRadius.lg,
    backgroundColor: AuthBrand.surface,
    borderColor: AuthBrand.border,
  },
  inputContainer: { width: '100%' },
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
