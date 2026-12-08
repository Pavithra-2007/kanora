import { BlurTargetView, BlurView } from 'expo-blur';
import { Image } from 'expo-image';
import { createContext, useContext, useEffect, useRef, useState, type ComponentRef, type PropsWithChildren, type RefObject } from 'react';
import { AccessibilityInfo, Animated, Easing, Platform, StyleSheet, View, useWindowDimensions, type StyleProp, type ViewStyle } from 'react-native';

export const AuthBackdropContext = createContext<RefObject<ComponentRef<typeof View> | null> | null>(null);

export function AuthAtmosphere({ variant = 'auth' }: { variant?: 'auth' | 'welcome' }) {
  const { width } = useWindowDimensions();
  const contentPosition = width < 700
    ? { left: '62%', top: 'center' }
    : width < 1000
      ? { left: '56%', top: 'center' }
      : 'center';

  return (
    <View pointerEvents="none" style={[StyleSheet.absoluteFill, styles.atmosphere]}>
      <Image
        source={require('../../../assets/branding/moonlit-sakura-temple-lake.webp')}
        contentFit="cover"
        contentPosition={contentPosition}
        cachePolicy="memory-disk"
        transition={0}
        accessibilityLabel="Moonlit Mount Fuji, a pagoda, sakura trees, traditional architecture, and a reflective lake"
        style={StyleSheet.absoluteFill}
      />
      <View style={[StyleSheet.absoluteFill, variant === 'auth' ? styles.authShade : styles.welcomeShade]} />
      <View style={styles.indigoAmbient} />
      <View style={styles.sakuraGlow} />
      <PetalDrift />
    </View>
  );
}

export function AuthGlassPanel({ children, style }: PropsWithChildren<{ style?: StyleProp<ViewStyle> }>) {
  const target = useContext(AuthBackdropContext);
  const flattened = StyleSheet.flatten(style) ?? {};
  const { padding = 20, gap = 16, alignItems = 'stretch', ...frameLayout } = flattened;

  return (
    <View style={[styles.panelFrame, frameLayout]}>
      <BlurView
        pointerEvents="none"
        blurTarget={target ?? undefined}
        intensity={14}
        tint="dark"
        {...Platform.select({ android: { blurMethod: 'dimezisBlurViewSdk31Plus' as const } })}
        style={StyleSheet.absoluteFill}
      />
      <View pointerEvents="none" style={styles.panelTint} />
      <View style={[styles.panelContent, { padding, gap, alignItems }]}>{children}</View>
    </View>
  );
}

export function AuthBackdrop({ children, variant = 'auth' }: PropsWithChildren<{ variant?: 'auth' | 'welcome' }>) {
  const target = useRef<ComponentRef<typeof View> | null>(null);
  return (
    <View style={styles.backdropRoot}>
      <BlurTargetView ref={target} collapsable={false} style={StyleSheet.absoluteFill}>
        <AuthAtmosphere variant={variant} />
      </BlurTargetView>
      <AuthBackdropContext.Provider value={target}>{children}</AuthBackdropContext.Provider>
    </View>
  );
}

const petalSpecs = [
  { left: 8, size: 12, duration: 7800, opacity: 0.3, drift: 22, rotation: '150deg' },
  { left: 27, size: 16, duration: 9200, opacity: 0.42, drift: -28, rotation: '-170deg' },
  { left: 48, size: 10, duration: 7100, opacity: 0.24, drift: 18, rotation: '125deg' },
  { left: 69, size: 17, duration: 10400, opacity: 0.36, drift: -24, rotation: '-145deg' },
  { left: 89, size: 13, duration: 8500, opacity: 0.28, drift: 30, rotation: '180deg' },
] as const;
const mobilePetalIndices = [0, 2, 4] as const;
const desktopPetalIndices = [0, 1, 2, 3, 4] as const;

function PetalDrift() {
  const { width, height } = useWindowDimensions();
  const activePetalIndices = width < 700 ? mobilePetalIndices : desktopPetalIndices;
  const [reduceMotion, setReduceMotion] = useState(true);
  const [petals] = useState(() => petalSpecs.map(() => new Animated.Value(0)));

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
      loops = activePetalIndices.map((specIndex, index) => {
        const petal = petals[specIndex];
        const spec = petalSpecs[specIndex];
        const loop = Animated.loop(Animated.sequence([
          Animated.timing(petal, { toValue: 1, duration: spec.duration, delay: index * 1050, easing: Easing.linear, useNativeDriver: true }),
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
  }, [petals, activePetalIndices]);

  if (reduceMotion) return null;
  const travel = height * 0.9;
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      {activePetalIndices.map((specIndex) => {
        const petal = petals[specIndex];
        const spec = petalSpecs[specIndex];
        return (
          <Animated.View
            key={specIndex}
            accessible={false}
            importantForAccessibility="no"
            style={[
              styles.petal,
              { left: `${spec.left}%`, width: spec.size * 0.68, height: spec.size },
              {
                opacity: petal.interpolate({ inputRange: [0, 0.12, 0.88, 1], outputRange: [0, spec.opacity, spec.opacity, 0] }),
                transform: [
                  { translateY: petal.interpolate({ inputRange: [0, 1], outputRange: [-24, travel] }) },
                  { translateX: petal.interpolate({ inputRange: [0, 0.5, 1], outputRange: [0, spec.drift, -spec.drift * 0.4] }) },
                  { rotate: petal.interpolate({ inputRange: [0, 1], outputRange: ['0deg', spec.rotation] }) },
                ],
              },
            ]}
          />
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  atmosphere: { overflow: 'hidden' },
  backdropRoot: { flex: 1, backgroundColor: '#101820' },
  welcomeShade: { backgroundColor: 'rgba(7, 10, 29, 0.16)' },
  authShade: { backgroundColor: 'rgba(7, 10, 29, 0.25)' },
  indigoAmbient: { position: 'absolute', top: '14%', left: '-34%', width: 440, height: 300, borderRadius: 220, backgroundColor: 'rgba(66, 64, 147, 0.11)', shadowColor: '#7563E8', shadowOpacity: 0.32, shadowRadius: 110, elevation: 0 },
  sakuraGlow: { position: 'absolute', top: '20%', right: '-25%', width: 340, height: 340, borderRadius: 170, backgroundColor: 'rgba(218, 74, 142, 0.08)', shadowColor: '#F263A8', shadowOpacity: 0.3, shadowRadius: 100, elevation: 0 },
  panelFrame: { width: '100%', overflow: 'hidden', borderRadius: 26, borderWidth: 1, borderColor: 'rgba(244, 171, 202, 0.46)', shadowColor: '#000000', shadowOffset: { width: 0, height: 12 }, shadowOpacity: 0.3, shadowRadius: 30, elevation: 9 },
  panelTint: { ...StyleSheet.absoluteFill, backgroundColor: 'rgba(10, 17, 35, 0.68)' },
  panelContent: {},
  petal: { position: 'absolute', top: 0, borderTopLeftRadius: 12, borderTopRightRadius: 4, borderBottomLeftRadius: 4, borderBottomRightRadius: 12, backgroundColor: 'rgba(255, 187, 210, 0.9)' },
});
