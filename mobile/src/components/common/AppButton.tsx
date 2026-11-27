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
import { BorderRadius, Spacing } from '@/constants/theme';
import { useAppTheme } from '@/theme';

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
  accessibilityLabel,
  ...props
}: AppButtonProps) {
  const theme = useAppTheme();
  const isDisabled = disabled || loading;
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
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      disabled={isDisabled}
      style={pressableStyle}
      {...props}>
      {loading ? (
        <ActivityIndicator color={variant === 'primary' ? theme.onPrimary : theme.primary} />
      ) : (
        <AppText variant="button" tone={buttonTextColor(theme)[variant]}>
          {label}
        </AppText>
      )}
    </Pressable>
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
  pressed: { opacity: 0.78, transform: [{ scale: 0.99 }] },
  disabled: { opacity: 0.5 },
});
