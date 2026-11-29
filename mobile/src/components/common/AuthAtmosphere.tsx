import { Image } from 'expo-image';
import { useEffect, useState } from 'react';
import { AccessibilityInfo, Animated, Dimensions, Easing, Platform, StyleSheet, View, type ViewStyle } from 'react-native';
import { GlassView, isGlassEffectAPIAvailable } from 'expo-glass-effect';
import type { PropsWithChildren } from 'react';

const canUseNativeGlass = Platform.OS === 'ios' && isGlassEffectAPIAvailable();

export function AuthAtmosphere() {
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <Image
        source={require('../../../assets/branding/welcome-boy-ninja-portrait.jpg')}
        contentFit="cover"
        transition={300}
        accessibilityLabel="A Japanese ninja in a moonlit landscape with cherry blossom petals"
        style={StyleSheet.absoluteFill}
      />
      <View style={[StyleSheet.absoluteFill, styles.imageShade]} />
      <View style={styles.topShade} />
      <View style={styles.bottomShade} />
      <View style={styles.sakuraGlow} />
      <PetalDrift />
    </View>
  );
}

export function AuthGlassPanel({ children, style }: PropsWithChildren<{ style?: ViewStyle }>) {
  const panelStyle = [styles.panel, style];
  if (canUseNativeGlass) {
    return <GlassView glassEffectStyle="regular" tintColor="rgba(17, 24, 31, 0.72)" style={panelStyle}>{children}</GlassView>;
  }
  return <View style={panelStyle}>{children}</View>;
}

function PetalDrift() {
  const [reduceMotion, setReduceMotion] = useState(true);
  const [petals] = useState(() => Array.from({ length: 4 }, () => new Animated.Value(0)));

  useEffect(() => {
    let loops: Animated.CompositeAnimation[] = [];
    let active = true;
    const updateMotion = (reduced: boolean) => {
      if (!active) return;
      setReduceMotion(reduced);
      loops.forEach((loop) => loop.stop());
      loops = [];
      petals.forEach((petal) => petal.setValue(0));
      if (reduced) return;
      loops = petals.map((petal, index) => {
        const loop = Animated.loop(Animated.sequence([
          Animated.timing(petal, { toValue: 1, duration: 6500 + index * 850, delay: index * 820, easing: Easing.linear, useNativeDriver: true }),
          Animated.timing(petal, { toValue: 0, duration: 0, useNativeDriver: true }),
        ]));
        loop.start();
        return loop;
      });
    };
    void AccessibilityInfo.isReduceMotionEnabled().then(updateMotion).catch(() => updateMotion(true));
    const subscription = AccessibilityInfo.addEventListener('reduceMotionChanged', updateMotion);
    return () => {
      active = false;
      subscription.remove();
      loops.forEach((loop) => loop.stop());
    };
  }, [petals]);

  if (reduceMotion) return null;
  const travel = Dimensions.get('window').height * 0.9;
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      {petals.map((petal, index) => <Animated.Text
        key={index}
        accessible={false}
        importantForAccessibility="no"
        style={[
          styles.petal,
          { left: `${13 + index * 23}%` },
          {
            opacity: petal.interpolate({ inputRange: [0, 0.12, 0.88, 1], outputRange: [0, 0.65, 0.65, 0] }),
            transform: [
              { translateY: petal.interpolate({ inputRange: [0, 1], outputRange: [-24, travel] }) },
              { translateX: petal.interpolate({ inputRange: [0, 0.5, 1], outputRange: [0, index % 2 ? -24 : 24, 0] }) },
              { rotate: petal.interpolate({ inputRange: [0, 1], outputRange: ['0deg', `${index % 2 ? -170 : 170}deg`] }) },
            ],
          },
        ]}>
        ❀
      </Animated.Text>)}
    </View>
  );
}

const styles = StyleSheet.create({
  imageShade: { backgroundColor: 'rgba(4, 11, 17, 0.38)' },
  topShade: { position: 'absolute', top: 0, left: 0, right: 0, height: '28%', backgroundColor: 'rgba(5, 12, 19, 0.24)' },
  bottomShade: { position: 'absolute', bottom: 0, left: 0, right: 0, height: '52%', backgroundColor: 'rgba(3, 9, 14, 0.43)' },
  sakuraGlow: { position: 'absolute', top: '22%', right: '-25%', width: 220, height: 220, borderRadius: 110, backgroundColor: 'rgba(238, 119, 151, 0.10)', shadowColor: '#FF96B1', shadowOpacity: 0.36, shadowRadius: 65, elevation: 0 },
  panel: { width: '100%', gap: 16, padding: 20, overflow: 'hidden', borderRadius: 26, borderWidth: 1, borderColor: 'rgba(255,255,255,0.24)', backgroundColor: 'rgba(13, 22, 29, 0.80)', shadowColor: '#000000', shadowOffset: { width: 0, height: 12 }, shadowOpacity: 0.24, shadowRadius: 28, elevation: 9 },
  petal: { position: 'absolute', top: 0, fontSize: 17, color: '#FFC1CC', textShadowColor: 'rgba(255, 177, 196, 0.68)', textShadowRadius: 10 },
});
