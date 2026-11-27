import { useEffect, useRef, useState } from 'react';
import {
  AccessibilityInfo,
  Animated,
  Easing,
  type StyleProp,
  type ViewProps,
  type ViewStyle,
} from 'react-native';

export type AnimatedEntranceProps = ViewProps & {
  delay?: number;
  duration?: number;
  offsetY?: number;
  style?: StyleProp<ViewStyle>;
};

/** A small fade-and-rise entrance that respects the device's Reduce Motion setting. */
export function AnimatedEntrance({
  delay = 0,
  duration = 460,
  offsetY = 14,
  style,
  children,
  ...viewProps
}: AnimatedEntranceProps) {
  const [opacity] = useState(() => new Animated.Value(0));
  const [translateY] = useState(() => new Animated.Value(offsetY));
  const animation = useRef<Animated.CompositeAnimation | null>(null);

  useEffect(() => {
    let mounted = true;
    const run = (reduceMotion: boolean) => {
      if (!mounted) return;
      animation.current?.stop();
      if (reduceMotion) {
        opacity.setValue(1);
        translateY.setValue(0);
        return;
      }

      opacity.setValue(0);
      translateY.setValue(offsetY);
      animation.current = Animated.parallel([
        Animated.timing(opacity, {
          toValue: 1,
          duration,
          delay,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.timing(translateY, {
          toValue: 0,
          duration,
          delay,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
      ]);
      animation.current.start();
    };

    void AccessibilityInfo.isReduceMotionEnabled().then(run).catch(() => run(false));
    const subscription = AccessibilityInfo.addEventListener('reduceMotionChanged', run);
    return () => {
      mounted = false;
      subscription.remove();
      animation.current?.stop();
    };
  }, [delay, duration, offsetY, opacity, translateY]);

  return (
    <Animated.View
      {...viewProps}
      style={[{ opacity, transform: [{ translateY }] }, style]}>
      {children}
    </Animated.View>
  );
}
