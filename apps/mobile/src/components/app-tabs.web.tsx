import { SymbolView } from 'expo-symbols';
import type { Href } from 'expo-router';
import {
  TabList,
  TabSlot,
  Tabs,
  TabTrigger,
  type TabListProps,
  type TabTriggerSlotProps,
} from 'expo-router/ui';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText, TransparentBrandLogo } from '@/components/common';
import { MaxContentWidth, Spacing } from '@/constants/theme';
import { useAppTheme } from '@/theme';

const routes = [
  { name: 'home', href: '/(tabs)/home', label: 'Home', icon: { ios: 'house.fill', android: 'home', web: 'home' } },
  { name: 'lessons', href: '/(tabs)/lessons', label: 'Lessons', icon: { ios: 'book.fill', android: 'school', web: 'school' } },
  { name: 'characters', href: '/(tabs)/characters', label: 'Characters', icon: { ios: 'character.book.closed', android: 'translate', web: 'translate' } },
  { name: 'practice', href: '/(tabs)/practice', label: 'Practice', icon: { ios: 'checkmark.circle.fill', android: 'task_alt', web: 'task_alt' } },
  { name: 'more', href: '/(tabs)/more', label: 'More', icon: { ios: 'ellipsis.circle.fill', android: 'more_horiz', web: 'more_horiz' } },
] as const;
type NavigationIcon = (typeof routes)[number]['icon'];

export default function AppTabs() {
  const theme = useAppTheme();
  const insets = useSafeAreaInsets();
  return (
    <Tabs>
      <View style={[styles.shell, { backgroundColor: theme.background }]}>
        <View style={[styles.topBar, { paddingTop: Math.max(insets.top, Spacing.xs) }]}>
          <View style={styles.topBarInner}><TransparentBrandLogo maxWidth={148} style={styles.brandLogo} /></View>
        </View>
        <TabSlot style={[styles.slot, { paddingBottom: 74 + insets.bottom }]} />
        <TabList asChild>
          <NavigationList bottomInset={insets.bottom}>
            {routes.map((route) => (
              <TabTrigger key={route.name} name={route.name} href={route.href as Href} asChild>
                <NavigationButton icon={route.icon}>{route.label}</NavigationButton>
              </TabTrigger>
            ))}
          </NavigationList>
        </TabList>
      </View>
    </Tabs>
  );
}

function NavigationButton({ children, isFocused, icon, ...props }: TabTriggerSlotProps & { icon: NavigationIcon }) {
  const theme = useAppTheme();
  const { ref: _ref, ...pressableProps } = props;
  return (
    <Pressable
      {...pressableProps}
      accessibilityRole="tab"
      accessibilityState={{ selected: isFocused }}
      style={({ pressed }) => [styles.navButton, pressed && styles.pressed]}>
      <View style={[styles.activePill, { backgroundColor: isFocused ? theme.primarySoft : 'transparent' }]}>
        <SymbolView name={icon} size={19} tintColor={isFocused ? theme.primaryDark : theme.secondaryText} />
        <AppText variant="caption" numberOfLines={1} tone={isFocused ? theme.primaryDark : theme.secondaryText} style={styles.navLabel}>{children}</AppText>
      </View>
    </Pressable>
  );
}

function NavigationList({ bottomInset, ...props }: TabListProps & { bottomInset: number }) {
  const theme = useAppTheme();
  return (
    <View
      {...props}
      accessibilityRole="tablist"
      style={[styles.navList, { backgroundColor: theme.surface, borderColor: theme.border, paddingBottom: Spacing.xs + bottomInset }, props.style]} />
  );
}

const styles = StyleSheet.create({
  shell: { flex: 1, minHeight: '100%' },
  topBar: { width: '100%', paddingHorizontal: Spacing.lg, paddingBottom: Spacing.xs },
  topBarInner: { width: '100%', maxWidth: MaxContentWidth, minHeight: 60, alignSelf: 'center', justifyContent: 'center' },
  brandLogo: { width: 142, height: 60, alignSelf: 'flex-start' },
  slot: { flex: 1 },
  navList: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    left: 0,
    minHeight: 72,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: Spacing.xs,
    paddingTop: Spacing.xs,
    borderTopWidth: StyleSheet.hairlineWidth,
    zIndex: 20,
  },
  navButton: { flex: 1, minWidth: 0, minHeight: 56, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 2 },
  activePill: { width: '100%', minHeight: 52, borderRadius: 999, alignItems: 'center', justifyContent: 'center', gap: 2, paddingHorizontal: 2 },
  navLabel: { fontWeight: '700', fontSize: 11, lineHeight: 14, textAlign: 'center' },
  pressed: { opacity: 0.72 },
});
