import { useEffect, useState } from 'react';
import { AccessibilityInfo, Animated, Easing, StyleSheet, type StyleProp, type TextStyle } from 'react-native';

import { useAppTheme } from '@/theme';

export function SakuraBloom({ style }: { style?: StyleProp<TextStyle> }) {
  const theme = useAppTheme();
  const [motion] = useState(() => new Animated.Value(0));

  useEffect(() => {
    let animation: Animated.CompositeAnimation | undefined;
    let mounted = true;
    void AccessibilityInfo.isReduceMotionEnabled().then((reduced) => {
      if (!mounted || reduced) return;
      animation = Animated.loop(Animated.sequence([
        Animated.timing(motion, { toValue: 1, duration: 2100, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
        Animated.timing(motion, { toValue: 0, duration: 2100, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
      ]));
      animation.start();
    }).catch(() => undefined);
    const subscription = AccessibilityInfo.addEventListener('reduceMotionChanged', (reduced) => {
      animation?.stop();
      if (reduced) motion.setValue(0);
      if (!reduced && mounted) {
        animation = Animated.loop(Animated.sequence([
          Animated.timing(motion, { toValue: 1, duration: 2100, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
          Animated.timing(motion, { toValue: 0, duration: 2100, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
        ]));
        animation.start();
      }
    });
    return () => {
      mounted = false;
      subscription.remove();
      animation?.stop();
    };
  }, [motion]);

  const animatedStyle = {
    opacity: motion.interpolate({ inputRange: [0, 1], outputRange: [0.55, 0.95] }),
    transform: [
      { translateY: motion.interpolate({ inputRange: [0, 1], outputRange: [2, -5] }) },
      { rotate: motion.interpolate({ inputRange: [0, 1], outputRange: ['-8deg', '10deg'] }) },
    ],
  };

  return (
    <Animated.Text
      accessible={false}
      importantForAccessibility="no"
      pointerEvents="none"
      style={[styles.bloom, { color: theme.primary }, animatedStyle, style]}>
      ✿
    </Animated.Text>
  );
}

const styles = StyleSheet.create({ bloom: { fontSize: 38, lineHeight: 44 } });
