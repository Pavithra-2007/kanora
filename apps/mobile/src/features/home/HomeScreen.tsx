import { SymbolView } from 'expo-symbols';
import { Link, type Href } from 'expo-router';
import type { ComponentProps } from 'react';
import { useEffect, useMemo, useState } from 'react';
import { Platform, Pressable, StyleSheet, View } from 'react-native';

import { AppButton, AppCard, AppText, LoadingIndicator, ScreenContainer, TransparentBrandLogo } from '@/components/common';
import { BorderRadius, Spacing } from '@/constants/theme';
import { hiraganaMicroLessons, katakanaMicroLessons, type MicroLessonUnit } from '@/features/kana/micro-lessons';
import { useAuthStore } from '@/store/auth-store';
import { useKanaProgressStore } from '@/store/kana-progress-store';
import { useLearningPreferencesStore } from '@/store/learning-preferences-store';
import { useAppTheme } from '@/theme';

const kanaTracks = [hiraganaMicroLessons, katakanaMicroLessons] as const;

function localDayKey(date: Date) {
  return `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
}

export default function HomeScreen() {
  const theme = useAppTheme();
  const user = useAuthStore((state) => state.user);
  const progress = useKanaProgressStore((state) => state.progress);
  const progressLoaded = useKanaProgressStore((state) => state.hasLoaded);
  const loadProgress = useKanaProgressStore((state) => state.load);
  const preferencesLoaded = useLearningPreferencesStore((state) => state.hasLoaded);
  const loadPreferences = useLearningPreferencesStore((state) => state.load);
  const dailyUnitGoal = useLearningPreferencesStore((state) => state.dailyUnitGoal);
  const [characterRevealed, setCharacterRevealed] = useState(false);

  useEffect(() => {
    void loadProgress();
    void loadPreferences();
  }, [loadPreferences, loadProgress]);

  const units = useMemo(() => [progress.hiragana, progress.katakana]
    .flatMap((track, scriptIndex) => kanaTracks[scriptIndex].map((lesson) => ({
      lesson,
      completed: track.unitProgress[lesson.id]?.completed ?? false,
      completedAt: track.unitProgress[lesson.id]?.completedAt,
    }))), [progress]);

  if (!progressLoaded || !preferencesLoaded) {
    return <ScreenContainer><LoadingIndicator label="Getting things ready…" /></ScreenContainer>;
  }

  const today = new Date();
  const todayKey = localDayKey(today);
  const completedToday = units.filter((unit) => unit.completedAt && localDayKey(new Date(unit.completedAt)) === todayKey).length;
  const completedDates = new Set(units.flatMap((unit) => unit.completedAt ? [localDayKey(new Date(unit.completedAt))] : []));
  const weekDays = Array.from({ length: 7 }, (_, index) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - index));
    return { date, active: completedDates.has(localDayKey(date)) };
  });
  const streak = getCurrentStreak(completedDates, today);
  const firstIncomplete = getFirstIncompleteUnit(progress);
  const completedCount = units.filter((unit) => unit.completed).length;
  const hasCompletedLesson = completedCount > 0;
  const fullName = user?.name.trim();

  return (
    <ScreenContainer scrollable contentContainerStyle={styles.content}>
      {Platform.OS !== 'web' ? <View style={styles.brandRow}><TransparentBrandLogo maxWidth={144} style={styles.brandLogo} /></View> : null}

      <View style={styles.greeting}>
        <AppText variant="heading1" style={styles.greetingTitle}>{fullName ? `おかえりなさい, ${fullName}` : 'おかえりなさい'}</AppText>
        <AppText variant="bodyMedium" tone={theme.secondaryText}>One small step today is enough.</AppText>
      </View>

      <AppCard variant="flat" style={[styles.lessonCard, { backgroundColor: theme.primarySoft }]}>
        <AppText variant="caption" tone={theme.primaryDark} style={styles.eyebrow}>YOUR LEARNING PATH</AppText>
        {firstIncomplete ? <>
          <AppText variant="heading2">{hasCompletedLesson ? 'Continue learning' : 'Start your first lesson'}</AppText>
          <View style={styles.lessonPreview}>
            <View style={[styles.kanaBadge, { backgroundColor: theme.surface }]}><AppText variant="display" tone={theme.primaryDark}>{firstIncomplete.characters[0]?.character ?? 'あ'}</AppText></View>
            <View style={styles.lessonCopy}>
              <AppText variant="bodyLarge" style={styles.lessonTitle}>{firstIncomplete.title}</AppText>
              <AppText variant="bodySmall" tone={theme.secondaryText}>{firstIncomplete.script === 'hiragana' ? 'Hiragana' : 'Katakana'} · Unit {firstIncomplete.order} of 10</AppText>
            </View>
          </View>
          <Link href={{ pathname: '/kana/[script]/lesson', params: { script: firstIncomplete.script, unitId: firstIncomplete.id } }} asChild>
            <AppButton label={hasCompletedLesson ? 'Continue' : 'Start'} style={styles.mainAction} />
          </Link>
        </> : <>
          <AppText variant="heading2">Kana foundations complete</AppText>
          <AppText variant="bodySmall" tone={theme.secondaryText}>Your Hiragana and Katakana units are complete. Continue with the N5 learning path.</AppText>
          <Link href="/(tabs)/lessons" asChild><AppButton label="Explore lessons" style={styles.mainAction} /></Link>
        </>}
      </AppCard>

      <AppCard style={styles.goalCard}>
        <View style={styles.sectionHeading}>
          <View style={[styles.iconBadge, { backgroundColor: theme.primarySoft }]}><SymbolView name={{ ios: 'target', android: 'track_changes', web: 'track_changes' }} size={19} tintColor={theme.primaryDark} /></View>
          <View style={styles.goalCopy}>
            <AppText variant="heading3">Today&apos;s goal</AppText>
            <AppText variant="bodySmall" tone={theme.secondaryText}>{completedToday} of {dailyUnitGoal} learning {dailyUnitGoal === 1 ? 'unit' : 'units'} complete</AppText>
          </View>
          <AppText variant="bodySmall" tone={theme.primaryDark} style={styles.goalCount}>{Math.min(completedToday, dailyUnitGoal)}/{dailyUnitGoal}</AppText>
        </View>
        <View accessible accessibilityRole="progressbar" accessibilityLabel="Today's learning goal" accessibilityValue={{ min: 0, max: dailyUnitGoal, now: Math.min(completedToday, dailyUnitGoal) }} style={[styles.progressTrack, { backgroundColor: theme.surfaceSecondary }]}>
          <View style={[styles.progressFill, { width: `${Math.min(1, completedToday / dailyUnitGoal) * 100}%`, backgroundColor: theme.primary }]} />
        </View>
        <View style={styles.weekRow} accessibilityLabel="Learning activity over the past seven days">
          {weekDays.map(({ date, active }) => <View key={date.toISOString()} style={styles.weekDay}>
            <View style={[styles.weekDot, { backgroundColor: active ? theme.success : theme.surfaceSecondary }]}>
              {active ? <SymbolView name={{ ios: 'checkmark', android: 'check', web: 'check' }} size={12} tintColor="#FFFFFF" /> : null}
            </View>
            <AppText variant="caption" tone={theme.secondaryText} style={styles.weekLabel}>{date.toLocaleDateString(undefined, { weekday: 'narrow' })}</AppText>
          </View>)}
          {streak > 0 ? <AppText variant="caption" tone={theme.success} style={styles.streakLabel}>{streak} day{streak === 1 ? '' : 's'} in a row</AppText> : null}
        </View>
      </AppCard>

      <View style={styles.shortcutsSection}>
        <AppText variant="heading3">Shortcuts</AppText>
        <View style={styles.shortcutRow}>
          <Shortcut href="/(tabs)/characters" label="Characters" icon={{ ios: 'character.book.closed', android: 'translate', web: 'translate' }} />
          <Shortcut href="/(tabs)/practice" label="Practice" icon={{ ios: 'checkmark.circle', android: 'task_alt', web: 'task_alt' }} />
          <Shortcut href="/(tabs)/sensei" label="Sensei" icon={{ ios: 'bubble.left.and.bubble.right', android: 'forum', web: 'forum' }} />
        </View>
      </View>

      <Pressable accessibilityRole="button" accessibilityState={{ expanded: characterRevealed }} accessibilityLabel={characterRevealed ? 'Hide the character reading and stroke guide' : 'Reveal the character reading and stroke guide'} onPress={() => setCharacterRevealed((shown) => !shown)} style={({ pressed }) => [pressed && styles.pressed]}>
        <AppCard variant="flat" style={styles.characterCard}>
          <View style={[styles.iconBadge, { backgroundColor: theme.primarySoft }]}><SymbolView name={{ ios: 'character.book.closed', android: 'translate', web: 'translate' }} size={19} tintColor={theme.primaryDark} /></View>
          <View style={styles.characterCopy}>
            <AppText variant="caption" tone={theme.primaryDark} style={styles.eyebrow}>A CHARACTER TO EXPLORE</AppText>
            {characterRevealed ? <><AppText variant="heading3">あ · a</AppText><AppText variant="caption" tone={theme.secondaryText}>Hiragana · 3 strokes. Short line, crossing curve, small finishing curve.</AppText></> : <><AppText variant="heading3">あ</AppText><AppText variant="caption" tone={theme.secondaryText}>Tap to see its reading and stroke guide.</AppText></>}
          </View>
          <AppText variant="bodySmall" tone={theme.primaryDark} style={styles.revealMark}>{characterRevealed ? '−' : '+'}</AppText>
        </AppCard>
      </Pressable>
    </ScreenContainer>
  );
}

function Shortcut({ href, label, icon }: { href: Href; label: string; icon: ComponentProps<typeof SymbolView>['name'] }) {
  const theme = useAppTheme();
  return <Link href={href} asChild><Pressable accessibilityRole="link" style={({ pressed }) => [styles.shortcut, { backgroundColor: theme.surface, borderColor: theme.border }, pressed && styles.pressed]}>
    <SymbolView name={icon} size={22} tintColor={theme.primaryDark} />
    <AppText variant="caption" style={styles.shortcutLabel}>{label}</AppText>
  </Pressable></Link>;
}

function getFirstIncompleteUnit(progress: ReturnType<typeof useKanaProgressStore.getState>['progress']): MicroLessonUnit | null {
  const nextHiragana = hiraganaMicroLessons.find((lesson) => !progress.hiragana.unitProgress[lesson.id]?.completed);
  if (nextHiragana) return nextHiragana;
  if (!progress.hiragana.quizPassed) return null;
  return katakanaMicroLessons.find((lesson) => !progress.katakana.unitProgress[lesson.id]?.completed) ?? null;
}

function getCurrentStreak(completedDates: Set<string>, today: Date) {
  const cursor = new Date(today);
  if (!completedDates.has(localDayKey(cursor))) cursor.setDate(cursor.getDate() - 1);
  let days = 0;
  while (completedDates.has(localDayKey(cursor)) && days < 365) {
    days += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return days;
}

const styles = StyleSheet.create({
  content: { width: '100%', maxWidth: 800, alignSelf: 'center', paddingTop: Spacing.sm, paddingBottom: Spacing.xxxl, gap: Spacing.lg },
  brandRow: { height: 54, alignItems: 'flex-start', justifyContent: 'center' },
  brandLogo: { width: 132, height: 54, alignSelf: 'flex-start' },
  greeting: { gap: Spacing.xxs, paddingVertical: Spacing.xs },
  greetingTitle: { fontSize: 29, lineHeight: 38 },
  lessonCard: { gap: Spacing.md, borderRadius: BorderRadius.lg, padding: Spacing.lg },
  eyebrow: { fontWeight: '700', letterSpacing: 0.8 },
  lessonPreview: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md, paddingVertical: Spacing.xs },
  kanaBadge: { width: 58, height: 58, borderRadius: BorderRadius.md, alignItems: 'center', justifyContent: 'center' },
  lessonCopy: { flex: 1, gap: Spacing.xxs },
  lessonTitle: { fontWeight: '700' },
  mainAction: { minHeight: 48, borderRadius: BorderRadius.pill, alignSelf: 'flex-start' },
  goalCard: { gap: Spacing.md, borderRadius: BorderRadius.lg, padding: Spacing.lg },
  sectionHeading: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  iconBadge: { width: 42, height: 42, borderRadius: BorderRadius.md, alignItems: 'center', justifyContent: 'center' },
  goalCopy: { flex: 1, gap: Spacing.xxs },
  goalCount: { fontWeight: '800' },
  progressTrack: { height: 9, width: '100%', borderRadius: BorderRadius.pill, overflow: 'hidden' },
  progressFill: { height: '100%', borderRadius: BorderRadius.pill },
  weekRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: Spacing.xxs, paddingTop: Spacing.xxs },
  weekDay: { alignItems: 'center', gap: Spacing.xxs },
  weekDot: { width: 22, height: 22, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
  weekLabel: { minWidth: 18, textAlign: 'center' },
  streakLabel: { marginLeft: 'auto', fontWeight: '700' },
  shortcutsSection: { gap: Spacing.sm },
  shortcutRow: { flexDirection: 'row', gap: Spacing.sm },
  shortcut: { flex: 1, minHeight: 76, borderWidth: 1, borderRadius: BorderRadius.md, alignItems: 'center', justifyContent: 'center', gap: Spacing.xs, padding: Spacing.xs },
  shortcutLabel: { fontWeight: '700', textAlign: 'center' },
  characterCard: { minHeight: 94, flexDirection: 'row', alignItems: 'center', gap: Spacing.md, padding: Spacing.md, borderRadius: BorderRadius.lg },
  characterCopy: { flex: 1, gap: Spacing.xxs },
  revealMark: { fontSize: 22, fontWeight: '700', paddingHorizontal: Spacing.xs },
  pressed: { opacity: 0.78, transform: [{ scale: 0.99 }] },
});
