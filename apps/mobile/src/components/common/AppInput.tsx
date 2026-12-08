import { useState } from 'react';
import type { ReactNode } from 'react';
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
  rightAdornment?: ReactNode;
  containerStyle?: StyleProp<ViewStyle>;
  labelColor?: string;
};

export function AppInput({
  label,
  error,
  rightAdornment,
  containerStyle,
  labelColor,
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
      <AppText variant="bodySmall" style={[styles.label, { color: labelColor ?? theme.text }]}>{label}</AppText>
      <View style={styles.inputRow}>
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
            rightAdornment ? styles.inputWithAdornment : undefined,
            focused && { borderColor: theme.primary },
            error && { borderColor: theme.error },
            style,
          ]}
        />
        {rightAdornment ? <View style={styles.adornment}>{rightAdornment}</View> : null}
      </View>
      {error ? <AppText variant="caption" tone={theme.error} accessibilityLiveRegion="polite">{error}</AppText> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  inputRow: { position: 'relative', width: '100%' },
  container: { gap: Spacing.xs },
  label: { fontWeight: '600' },
  input: {
    minHeight: 56,
    borderWidth: 1,
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    fontSize: 16,
    lineHeight: 22,
    textAlignVertical: 'center',
    width: '100%',
  },
  inputWithAdornment: { paddingRight: 60 },
  adornment: { position: 'absolute', right: 6, top: 6, bottom: 6, justifyContent: 'center' },
});
