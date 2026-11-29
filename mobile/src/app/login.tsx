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
    <AuthScreenShell keyboardAware contentStyle={styles.content}>
      <StatusBar style="light" />
      <AnimatedEntrance style={styles.logoPlate}>
        <AuthBrandLogo maxWidth={250} />
      </AnimatedEntrance>

      <AnimatedEntrance delay={70}>
        <View style={styles.heading}>
          <AppText variant="heading1" tone="#FFF8F4" style={styles.title}>
            Welcome Back!
          </AppText>
          <AppText variant="bodyMedium" tone="#F5E8E8">
            Continue your Japanese learning journey.
          </AppText>
        </View>
      </AnimatedEntrance>

      <AnimatedEntrance delay={130}>
        <AuthGlassPanel style={styles.formCard}>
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

          <PasswordVisibilityInput
            label="Password"
            labelColor="#FFF8F4"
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
        </AuthGlassPanel>
      </AnimatedEntrance>

      <AnimatedEntrance delay={190}>
        <View style={styles.footer}>
          <AppText variant="bodySmall" tone="#FFF8F4" style={styles.accountPrompt}>
            Don’t have an account?
          </AppText>
          <Link href="/register" asChild>
            <Pressable accessibilityRole="link" style={styles.inlineLink}>
              <AppText variant="bodySmall" tone="#F5D4DE" style={styles.linkText}>
                SIGN UP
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
  logoPlate: { width: '66%', maxWidth: 250, alignSelf: 'center', borderRadius: 16, overflow: 'hidden', backgroundColor: 'rgba(255, 248, 241, 0.94)', paddingHorizontal: 8 },
  heading: { gap: Spacing.xs, alignItems: 'center' },
  title: { lineHeight: 38, textAlign: 'center' },
  formCard: {
    width: '100%',
    gap: Spacing.md,
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
    backgroundColor: 'rgba(13, 22, 29, 0.80)',
    borderColor: 'rgba(255,255,255,0.24)',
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
