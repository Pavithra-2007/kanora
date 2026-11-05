import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  type PressableProps,
  type PressableStateCallbackType,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { AppText } from './AppText';
import { BorderRadius, Spacing, colors } from '@/constants/theme';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';
type ButtonSize = 'regular' | 'small';

export type AppButtonProps = Omit<PressableProps, 'children' | 'style'> & {
  label: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  style?: StyleProp<ViewStyle>;
};

export function AppButton({
  label,
  variant = 'primary',
  size = 'regular',
  loading = false,
  disabled = false,
  style,
  ...props
}: AppButtonProps) {
  const isDisabled = disabled || loading;
  const pressableStyle = (state: PressableStateCallbackType) => [
    styles.button,
    styles[variant],
    size === 'small' && styles.small,
    state.pressed && !isDisabled && styles.pressed,
    isDisabled && styles.disabled,
    style,
  ];

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      disabled={isDisabled}
      style={pressableStyle}
      {...props}>
      {loading ? (
        <ActivityIndicator color={variant === 'primary' ? colors.surface : colors.primary} />
      ) : (
        <AppText variant="button" tone={buttonTextColor[variant]}>
          {label}
        </AppText>
      )}
    </Pressable>
  );
}

const buttonTextColor: Record<ButtonVariant, string> = {
  primary: colors.surface,
  secondary: colors.text,
  outline: colors.primary,
  ghost: colors.primary,
};

const styles = StyleSheet.create({
  button: {
    minHeight: 52,
    paddingHorizontal: Spacing.lg,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primary: { backgroundColor: colors.primary },
  secondary: { backgroundColor: colors.secondary },
  outline: { backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.primary },
  ghost: { backgroundColor: 'transparent' },
  small: { minHeight: 40, paddingHorizontal: Spacing.md },
  pressed: { opacity: 0.78, transform: [{ scale: 0.99 }] },
  disabled: { opacity: 0.5 },
});
