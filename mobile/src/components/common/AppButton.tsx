import {
  AccessibilityInfo,
  ActivityIndicator,
  Animated,
  Pressable,
  StyleSheet,
  View,
  type PressableProps,
  type PressableStateCallbackType,
  type ColorValue,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { useEffect, useState } from 'react';

import { AppText } from './AppText';
import { BorderRadius, Spacing } from '@/constants/theme';
import { useAppTheme } from '@/theme';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';
type ButtonSize = 'regular' | 'small';

export type AppButtonProps = Omit<PressableProps, 'children' | 'style'> & {
  label: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  /** Optional visible loading copy for actions that need more context than a spinner. */
  loadingLabel?: string;
  /** Optional text and loading-indicator color override for accessible custom button palettes. */
  labelColor?: ColorValue;
  style?: StyleProp<ViewStyle>;
};

export function AppButton({
  label,
  variant = 'primary',
  size = 'regular',
  loading = false,
  loadingLabel,
  labelColor,
  disabled = false,
  style,
  accessibilityLabel,
  onPressIn,
  onPressOut,
  ...props
}: AppButtonProps) {
  const theme = useAppTheme();
  const isDisabled = disabled || loading;
  const [scale] = useState(() => new Animated.Value(1));
  const [reduceMotion, setReduceMotion] = useState(false);
  useEffect(() => {
    let mounted = true;
    void AccessibilityInfo.isReduceMotionEnabled().then((reduced) => { if (mounted) setReduceMotion(reduced); }).catch(() => undefined);
    const subscription = AccessibilityInfo.addEventListener('reduceMotionChanged', setReduceMotion);
    return () => { mounted = false; subscription.remove(); };
  }, []);
  const animateScale = (toValue: number) => {
    if (reduceMotion) {
      scale.setValue(1);
      return;
    }
    Animated.spring(scale, {
      toValue,
      speed: 30,
      bounciness: 4,
      useNativeDriver: true,
    }).start();
  };
  const pressableStyle = (state: PressableStateCallbackType) => [
    styles.button,
    {
      backgroundColor:
        variant === 'primary'
          ? theme.primary
          : variant === 'secondary'
            ? theme.secondary
            : variant === 'outline'
              ? theme.surface
              : 'transparent',
      borderWidth: variant === 'outline' ? 1 : 0,
      borderColor: variant === 'outline' ? theme.primary : 'transparent',
    },
    size === 'small' && styles.small,
    state.pressed && !isDisabled && styles.pressed,
    isDisabled && styles.disabled,
    style,
  ];

  return (
    <Animated.View style={{ transform: [{ scale }] }}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel ?? (loading && loadingLabel ? loadingLabel : label)}
        accessibilityState={{ disabled: isDisabled, busy: loading }}
        disabled={isDisabled}
        onPressIn={(event) => {
          animateScale(0.975);
          onPressIn?.(event);
        }}
        onPressOut={(event) => {
          animateScale(1);
          onPressOut?.(event);
        }}
        style={pressableStyle}
        {...props}>
        {loading ? (
          loadingLabel ? (
            <View style={styles.loadingContent}>
              <ActivityIndicator size="small" color={labelColor ?? (variant === 'primary' ? theme.onPrimary : theme.primary)} />
              <AppText variant="caption" tone={labelColor ?? buttonTextColor(theme)[variant]}>{loadingLabel}</AppText>
            </View>
          ) : <ActivityIndicator color={labelColor ?? (variant === 'primary' ? theme.onPrimary : theme.primary)} />
        ) : (
          <AppText variant="button" tone={labelColor ?? buttonTextColor(theme)[variant]}>
            {label}
          </AppText>
        )}
      </Pressable>
    </Animated.View>
  );
}

const buttonTextColor = (theme: ReturnType<typeof useAppTheme>): Record<ButtonVariant, string> => ({
  primary: theme.onPrimary,
  secondary: theme.text,
  outline: theme.primaryDark,
  ghost: theme.primaryDark,
});

const styles = StyleSheet.create({
  button: {
    minHeight: 48,
    paddingHorizontal: Spacing.lg,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  small: { minHeight: 48, paddingHorizontal: Spacing.md },
  pressed: { opacity: 0.88 },
  disabled: { opacity: 0.5 },
  loadingContent: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: Spacing.xs },
});
