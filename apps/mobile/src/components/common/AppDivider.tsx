import { StyleSheet, View, type ViewProps } from 'react-native';

import { useAppTheme } from '@/theme';

export function AppDivider(props: ViewProps) {
  const theme = useAppTheme();
  return <View accessibilityRole="none" {...props} style={[styles.divider, { backgroundColor: theme.border }, props.style]} />;
}

const styles = StyleSheet.create({ divider: { height: StyleSheet.hairlineWidth, width: '100%' } });
