import { Image } from 'expo-image';
import { Link } from 'expo-router';
import { useEffect, useState } from 'react';
import { AccessibilityInfo, Animated, Easing, StyleSheet, View } from 'react-native';

import { AnimatedEntrance, AppButton, AppCard, AppText, ScreenContainer } from '@/components/common';
import { AuthBrandLogo } from '@/components/common/AuthBrandLogo';
import { AuthBrand } from '@/constants/auth-brand';
import { BorderRadius, Spacing } from '@/constants/theme';

export default function WelcomeScreen() {
  return (
    <ScreenContainer
      scrollable
      style={styles.screen}
      contentContainerStyle={styles.content}>
      <AnimatedEntrance>
        <AuthBrandLogo maxWidth={300} />
      </AnimatedEntrance>

      <AnimatedEntrance delay={70}>
        <View style={styles.greeting}>
          <AppText variant="heading2" tone={AuthBrand.forestGreen} style={styles.japanese}>
            こんにちは
          </AppText>
          <AppText variant="bodyMedium" tone={AuthBrand.forestGreen} style={styles.tagline}>
            Learn Japanese. Live the Language.
          </AppText>
        </View>
      </AnimatedEntrance>

      <AnimatedEntrance delay={130}>
        <NinjaLandscape />
      </AnimatedEntrance>

      <AnimatedEntrance delay={190}>
        <AppCard style={styles.welcomeCard}>
          <AppText variant="heading3" tone={AuthBrand.forestGreen}>
            Begin your Japanese adventure
          </AppText>
          <AppText variant="bodySmall" tone={AuthBrand.muted}>
            Meet the language, discover Japan, and learn at your own pace with KANORA.
          </AppText>
          <View style={styles.actions}>
            <Link href="/register" asChild>
              <AppButton
                label="CREATE ACCOUNT"
                labelColor={AuthBrand.forestGreen}
                style={styles.createButton}
              />
            </Link>
            <Link href="/login" asChild>
              <AppButton
                label="I ALREADY HAVE AN ACCOUNT"
                labelColor={AuthBrand.forestGreen}
                variant="secondary"
                style={styles.loginButton}
              />
            </Link>
          </View>
        </AppCard>
      </AnimatedEntrance>

      <AnimatedEntrance delay={240}>
        <AppCard variant="flat" style={styles.exploreCard}>
          <AppText variant="heading3" tone={AuthBrand.forestGreen}>Explore NIHONGO · にほんご</AppText>
          <AppText variant="bodySmall" tone={AuthBrand.muted}>
            Discover Japanese culture, writing systems, and the learning path before you begin.
          </AppText>
          <Link href="/explore" asChild>
            <AppButton label="EXPLORE JAPAN & JAPANESE" labelColor={AuthBrand.forestGreen} variant="outline" size="small" />
          </Link>
        </AppCard>
      </AnimatedEntrance>
    </ScreenContainer>
  );
}

function NinjaLandscape() {
  return (
    <View
      accessible
      accessibilityRole="image"
      accessibilityLabel="A lone ninja beneath cherry blossoms in a Japanese mountain landscape"
      style={styles.scene}>
      <Image
        source={require('../../assets/branding/welcome-boy-ninja.jpg')}
        contentFit="cover"
        transition={260}
        accessibilityLabel="Japanese mountain landscape and cherry blossom tree"
        style={styles.sceneImage}
      />
      <View pointerEvents="none" style={styles.sceneShade} />
      <View pointerEvents="none" style={styles.sceneCaption}>
        <AppText variant="caption" tone="#FFFFFF" style={styles.sceneCaptionText}>
          A QUIET PATH INTO JAPANESE
        </AppText>
      </View>
      <FallingSakura />
    </View>
  );
}

function FallingSakura() {
  const [reducedMotion, setReducedMotion] = useState(true);
  const [petals] = useState(() => Array.from({ length: 3 }, () => new Animated.Value(0)));

  useEffect(() => {
    let loops: Animated.CompositeAnimation[] = [];
    let mounted = true;
    const setMotion = (reduce: boolean) => {
      if (!mounted) return;
      setReducedMotion(reduce);
      loops.forEach((loop) => loop.stop());
      loops = [];
      if (reduce) {
        petals.forEach((petal) => petal.setValue(0));
        return;
      }
      loops = petals.map((petal, index) => {
        const animation = Animated.loop(Animated.sequence([
          Animated.timing(petal, {
            toValue: 1,
            duration: 3300 + index * 700,
            delay: index * 650,
            easing: Easing.linear,
            useNativeDriver: true,
          }),
          Animated.timing(petal, { toValue: 0, duration: 0, useNativeDriver: true }),
        ]));
        animation.start();
        return animation;
      });
    };
    void AccessibilityInfo.isReduceMotionEnabled().then(setMotion).catch(() => setMotion(true));
    const subscription = AccessibilityInfo.addEventListener('reduceMotionChanged', setMotion);
    return () => {
      mounted = false;
      subscription.remove();
      loops.forEach((loop) => loop.stop());
    };
  }, [petals]);

  if (reducedMotion) return null;
  return (
    <View pointerEvents="none" style={styles.petalsLayer}>
      {petals.map((petal, index) => (
        <Animated.Text
          key={index}
          accessible={false}
          importantForAccessibility="no"
          style={[
            styles.petal,
            { left: `${18 + index * 31}%` },
            {
              opacity: petal.interpolate({ inputRange: [0, 0.15, 0.85, 1], outputRange: [0, 0.9, 0.9, 0] }),
              transform: [
                { translateY: petal.interpolate({ inputRange: [0, 1], outputRange: [-8, 115] }) },
                { translateX: petal.interpolate({ inputRange: [0, 0.5, 1], outputRange: [0, index % 2 ? -9 : 9, 0] }) },
                { rotate: petal.interpolate({ inputRange: [0, 1], outputRange: ['0deg', `${index % 2 ? -150 : 150}deg`] }) },
              ],
            },
          ]}>
          ❀
        </Animated.Text>
      ))}
    </View>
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
    paddingBottom: Spacing.md,
    gap: Spacing.sm,
  },
  greeting: { alignItems: 'center', gap: Spacing.xxs },
  japanese: { letterSpacing: 1.1 },
  tagline: { textAlign: 'center', fontWeight: '500' },
  scene: {
    width: '100%',
    height: 178,
    overflow: 'hidden',
    borderRadius: BorderRadius.lg,
    backgroundColor: AuthBrand.forestGreen,
    borderWidth: 1,
    borderColor: AuthBrand.sageGreen,
  },
  sceneImage: { width: '100%', height: '100%' },
  sceneShade: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 52,
    backgroundColor: 'rgba(20, 29, 25, 0.48)',
  },
  sceneCaption: { position: 'absolute', left: Spacing.md, right: Spacing.md, bottom: Spacing.sm, alignItems: 'center' },
  sceneCaptionText: { letterSpacing: 1, fontWeight: '700' },
  petalsLayer: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, overflow: 'hidden' },
  petal: { position: 'absolute', top: 0, fontSize: 15, color: AuthBrand.blossomPink },
  welcomeCard: {
    gap: Spacing.sm,
    padding: Spacing.lg,
    borderRadius: BorderRadius.xl,
    backgroundColor: AuthBrand.surface,
    borderColor: AuthBrand.border,
  },
  actions: { gap: Spacing.sm, paddingTop: Spacing.xxs },
  exploreCard: { gap: Spacing.xs, padding: Spacing.md, borderRadius: BorderRadius.lg, backgroundColor: '#FFF0E5', borderColor: AuthBrand.peachCoral },
  createButton: {
    minHeight: 52,
    backgroundColor: AuthBrand.blossomPink,
    borderWidth: 1,
    borderColor: AuthBrand.blossomPink,
    borderRadius: BorderRadius.md,
  },
  loginButton: {
    minHeight: 50,
    backgroundColor: AuthBrand.softCream,
    borderWidth: 1,
    borderColor: AuthBrand.sageGreen,
    borderRadius: BorderRadius.md,
  },
});
