import { Link, type Href } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import type { ComponentProps } from 'react';
import { StyleSheet, Pressable, View } from 'react-native';

import { AppCard, AppHeader, AppText, ScreenContainer } from '@/components/common';
import { BorderRadius, Spacing } from '@/constants/theme';
import { useAuthStore } from '@/store/auth-store';
import { useLearningPreferencesStore } from '@/store/learning-preferences-store';
import { useAppTheme } from '@/theme';

const levelLabels = {
  N5: 'Beginner',
  N4: 'Elementary',
  N3: 'Intermediate',
  N2: 'Upper-intermediate',
  N1: 'Advanced',
} as const;

export default function MoreScreen() {
  const theme = useAppTheme();
  const user = useAuthStore((state) => state.user);
  const goal = useLearningPreferencesStore((state) => state.jlptGoal) ?? 'N5';
  const initials = user?.name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]?.toUpperCase()).join('') || '花';

  return <ScreenContainer scrollable contentContainerStyle={styles.content}>
    <AppHeader title="More" subtitle="Your account and study companion." />
    <AppCard style={styles.accountCard}>
      <View style={[styles.avatar, { backgroundColor: theme.primarySoft }]}><AppText variant="heading3" tone={theme.primaryDark}>{initials}</AppText></View>
      <View style={styles.accountCopy}>
        <AppText variant="heading3">{user?.name ?? 'Your learner profile'}</AppText>
        {user?.email ? <AppText variant="bodySmall" tone={theme.secondaryText}>{user.email}</AppText> : null}
        <AppText variant="caption" tone={theme.secondaryText}>JLPT learning goal · {goal} {levelLabels[goal]}</AppText>
      </View>
    </AppCard>
    <AppText variant="heading3" style={styles.sectionTitle}>More to explore</AppText>
    <MenuLink href="/(tabs)/sensei" title="Sakura Sensei" description="Ask a Japanese question or practise a conversation." icon={{ ios: 'bubble.left.and.bubble.right', android: 'forum', web: 'forum' }} />
    <MenuLink href="/(tabs)/profile" title="Profile and settings" description="View saved goals, learning progress and account settings." icon={{ ios: 'person.crop.circle', android: 'account_circle', web: 'account_circle' }} />
  </ScreenContainer>;
}

function MenuLink({ href, title, description, icon }: { href: Href; title: string; description: string; icon: ComponentProps<typeof SymbolView>['name'] }) {
  const theme = useAppTheme();
  return <Link href={href} asChild><Pressable accessibilityRole="link" style={({ pressed }) => [styles.menuLink, { backgroundColor: theme.surface, borderColor: theme.border }, pressed && styles.pressed]}>
    <View style={[styles.menuIcon, { backgroundColor: theme.primarySoft }]}><SymbolView name={icon} size={23} tintColor={theme.primaryDark} /></View>
    <View style={styles.menuCopy}><AppText variant="bodyLarge" style={styles.menuTitle}>{title}</AppText><AppText variant="bodySmall" tone={theme.secondaryText}>{description}</AppText></View>
    <SymbolView name={{ ios: 'chevron.right', android: 'chevron_right', web: 'chevron_right' }} size={17} tintColor={theme.secondaryText} />
  </Pressable></Link>;
}

const styles = StyleSheet.create({
  content: { paddingTop: Spacing.xl, paddingBottom: Spacing.xxxl, gap: Spacing.md },
  accountCard: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
  avatar: { width: 56, height: 56, borderRadius: BorderRadius.pill, alignItems: 'center', justifyContent: 'center' },
  accountCopy: { flex: 1, gap: Spacing.xxs },
  sectionTitle: { marginTop: Spacing.md },
  menuLink: { minHeight: 88, flexDirection: 'row', alignItems: 'center', gap: Spacing.md, padding: Spacing.md, borderWidth: 1, borderRadius: BorderRadius.lg },
  menuIcon: { width: 44, height: 44, borderRadius: BorderRadius.md, alignItems: 'center', justifyContent: 'center' },
  menuCopy: { flex: 1, gap: Spacing.xxs },
  menuTitle: { fontWeight: '700' },
  pressed: { opacity: 0.78, transform: [{ scale: 0.99 }] },
});
