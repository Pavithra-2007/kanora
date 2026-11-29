import { router, type Href } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { Pressable, StyleSheet } from 'react-native';

import { useAppTheme } from '@/theme';

export type AppBackButtonProps = {
  fallbackHref: Href;
  accessibilityLabel?: string;
};

/** Returns to the actual previous route, falling back to the screen's parent when opened directly. */
export function AppBackButton({ fallbackHref, accessibilityLabel = 'Go back' }: AppBackButtonProps) {
  const theme = useAppTheme();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      hitSlop={4}
      onPress={() => {
        if (router.canGoBack()) router.back();
        else router.replace(fallbackHref);
      }}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: theme.surfaceSecondary, opacity: pressed ? 0.72 : 1 },
      ]}>
      <SymbolView
        name={{ ios: 'arrow.left', android: 'arrow_back', web: 'arrow_back' }}
        size={21}
        weight="semibold"
        tintColor={theme.cherry}
        style={styles.icon}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { width: 48, height: 48, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  icon: { width: 22, height: 22 },
});
