import { useState } from 'react';
import {
  StyleSheet,
  TextInput,
  View,
  type StyleProp,
  type TextInputProps,
  type ViewStyle,
} from 'react-native';

import { AppText } from './AppText';
import { BorderRadius, Spacing } from '@/constants/theme';
import { useAppTheme } from '@/theme';

export type AppInputProps = TextInputProps & {
  label: string;
  error?: string;
  containerStyle?: StyleProp<ViewStyle>;
};

export function AppInput({
  label,
  error,
  containerStyle,
  style,
  onFocus,
  onBlur,
  accessibilityLabel,
  accessibilityHint,
  ...props
}: AppInputProps) {
  const [focused, setFocused] = useState(false);
  const theme = useAppTheme();

  return (
    <View style={[styles.container, containerStyle]}>
      <AppText variant="bodySmall" style={[styles.label, { color: theme.text }]}>{label}</AppText>
      <TextInput
        {...props}
        accessibilityLabel={accessibilityLabel ?? label}
        accessibilityHint={error ? `Error: ${error}` : accessibilityHint}
        placeholderTextColor={theme.secondaryText}
        selectionColor={theme.primary}
        onFocus={(event) => {
          setFocused(true);
          onFocus?.(event);
        }}
        onBlur={(event) => {
          setFocused(false);
          onBlur?.(event);
        }}
        style={[
          styles.input,
          { backgroundColor: theme.surface, color: theme.text, borderColor: theme.border },
          focused && { borderColor: theme.primary },
          error && { borderColor: theme.error },
          style,
        ]}
      />
      {error ? <AppText variant="caption" tone={theme.error} accessibilityLiveRegion="polite">{error}</AppText> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: Spacing.xs },
  label: { fontWeight: '600' },
  input: {
    minHeight: 52,
    borderWidth: 1,
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.md,
    fontSize: 16,
  },
});
