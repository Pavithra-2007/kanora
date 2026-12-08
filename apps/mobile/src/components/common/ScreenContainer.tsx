import {
  ScrollView,
  StyleSheet,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import type { PropsWithChildren } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';

import { MaxContentWidth, Spacing } from '@/constants/theme';
import { useAppTheme } from '@/theme';

export type ScreenContainerProps = PropsWithChildren<{
  scrollable?: boolean;
  keyboardAware?: boolean;
  style?: StyleProp<ViewStyle>;
  contentContainerStyle?: StyleProp<ViewStyle>;
}>;

export function ScreenContainer({
  children,
  scrollable = false,
  keyboardAware = false,
  style,
  contentContainerStyle,
}: ScreenContainerProps) {
  const theme = useAppTheme();
  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: theme.background }, style]}>
      {scrollable ? (
        <ScrollView
          style={styles.width}
          contentContainerStyle={[styles.content, contentContainerStyle]}
          keyboardShouldPersistTaps="handled"
          automaticallyAdjustKeyboardInsets={keyboardAware}>
          {children}
        </ScrollView>
      ) : (
        <View style={[styles.content, styles.width, contentContainerStyle]}>{children}</View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, alignItems: 'center' },
  width: { width: '100%', maxWidth: MaxContentWidth },
  content: { flexGrow: 1, padding: Spacing.lg, gap: Spacing.md },
});
