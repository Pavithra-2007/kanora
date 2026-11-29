import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import type { ReactNode } from 'react';

import { AppText } from './AppText';
import { Spacing } from '@/constants/theme';
import { useAppTheme } from '@/theme';
import { AppBackButton } from './AppBackButton';
import type { Href } from 'expo-router';

export type AppHeaderProps = {
  title: string;
  subtitle?: string;
  leading?: ReactNode;
  trailing?: ReactNode;
  backFallback?: Href;
  style?: StyleProp<ViewStyle>;
};

export function AppHeader({ title, subtitle, leading, trailing, backFallback, style }: AppHeaderProps) {
  const theme = useAppTheme();
  return (
    <View style={[styles.header, style]}>
      {backFallback ? <AppBackButton fallbackHref={backFallback} /> : leading}
      <View style={styles.copy}>
        <AppText variant="heading2" numberOfLines={2}>{title}</AppText>
        {subtitle ? <AppText variant="bodySmall" tone={theme.secondaryText}>{subtitle}</AppText> : null}
      </View>
      {trailing}
    </View>
  );
}

const styles = StyleSheet.create({
  header: { minHeight: 48, flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
  copy: { flex: 1, gap: Spacing.xxs },
});
