import {
  TabList,
  TabSlot,
  Tabs,
  TabTrigger,
  type TabListProps,
  type TabTriggerSlotProps,
} from 'expo-router/ui';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText, AuthBrandLogo } from '@/components/common';
import { MaxContentWidth, Spacing } from '@/constants/theme';
import { useAppTheme } from '@/theme';

const routes = [
  { name: 'home', href: '/(tabs)/home', label: 'Home' },
  { name: 'lessons', href: '/(tabs)/lessons', label: 'Lessons' },
  { name: 'characters', href: '/(tabs)/characters', label: 'Characters' },
  { name: 'practice', href: '/(tabs)/practice', label: 'Practice' },
  { name: 'sensei', href: '/(tabs)/sensei', label: 'Sakura Sensei' },
  { name: 'profile', href: '/(tabs)/profile', label: 'Profile' },
] as const;

export default function AppTabs() {
  const theme = useAppTheme();
  return (
    <Tabs>
      <View style={[styles.shell, { backgroundColor: theme.background }]}>
        <View style={styles.topBar}>
          <View style={styles.topBarInner}>
            <View style={styles.brand}><AuthBrandLogo maxWidth={144} /></View>
            <TabList asChild>
              <NavigationList>
                {routes.map((route) => (
                  <TabTrigger key={route.name} name={route.name} href={route.href} asChild>
                    <NavigationButton>{route.label}</NavigationButton>
                  </TabTrigger>
                ))}
              </NavigationList>
            </TabList>
          </View>
        </View>
        <TabSlot style={styles.slot} />
      </View>
    </Tabs>
  );
}

function NavigationButton({ children, isFocused, ...props }: TabTriggerSlotProps) {
  const theme = useAppTheme();
  const { ref: _ref, ...pressableProps } = props;
  return (
    <Pressable
      {...pressableProps}
      accessibilityRole="tab"
      accessibilityState={{ selected: isFocused }}
      style={({ pressed }) => [
        styles.navButton,
        { backgroundColor: isFocused ? theme.primarySoft : 'transparent' },
        pressed && styles.pressed,
      ]}>
      <AppText variant="bodySmall" tone={isFocused ? theme.primaryDark : theme.secondaryText}>
        {children}
      </AppText>
    </Pressable>
  );
}

function NavigationList(props: TabListProps) {
  const theme = useAppTheme();
  return (
    <View
      {...props}
      accessibilityRole="tablist"
      style={[styles.navList, { backgroundColor: theme.surface, borderColor: theme.border }, props.style]} />
  );
}

const styles = StyleSheet.create({
  shell: { flex: 1, minHeight: '100%' },
  topBar: { width: '100%', paddingHorizontal: Spacing.xl, paddingTop: Spacing.md },
  topBarInner: {
    width: '100%',
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
    minHeight: 64,
    flexWrap: 'wrap',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: Spacing.lg,
  },
  brand: { width: 144, height: 72, justifyContent: 'center' },
  navList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    maxWidth: '100%',
    alignItems: 'center',
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: 999,
    padding: Spacing.xxs,
    gap: Spacing.xxs,
  },
  navButton: { minHeight: 48, minWidth: 72, paddingHorizontal: Spacing.sm, borderRadius: 999, alignItems: 'center', justifyContent: 'center' },
  slot: { flex: 1 },
  pressed: { opacity: 0.72 },
});
