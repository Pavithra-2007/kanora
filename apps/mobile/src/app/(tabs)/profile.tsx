import { Link } from 'expo-router';
import * as Linking from 'expo-linking';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Pressable, Share, StyleSheet, View } from 'react-native';

import { AppButton, AppCard, AppHeader, AppText, ErrorState, LoadingIndicator, ScreenContainer } from '@/components/common';
import { BorderRadius, Spacing } from '@/constants/theme';
import { calculateLearningStats } from '@/features/profile/profile-stats';
import { logoutAccount } from '@/services/auth-api';
import { useAuthStore } from '@/store/auth-store';
import { hiraganaMicroLessons, katakanaMicroLessons } from '@/features/kana/micro-lessons';
import { useKanaProgressStore, type KanaUnitProgress } from '@/store/kana-progress-store';
import { useLearningPreferencesStore, type JlptLevel } from '@/store/learning-preferences-store';
import { useAppTheme } from '@/theme';

const jlptLevels: JlptLevel[] = ['N5', 'N4', 'N3', 'N2', 'N1'];
const jlptLabels: Record<JlptLevel, string> = {
  N5: 'Beginner',
  N4: 'Elementary',
  N3: 'Intermediate',
  N2: 'Upper-intermediate',
  N1: 'Advanced',
};

export default function ProfileScreen() {
  const theme = useAppTheme();
  const user = useAuthStore((state) => state.user);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const logout = useAuthStore((state) => state.logout);
  const progress = useKanaProgressStore((state) => state.progress);
  const progressLoaded = useKanaProgressStore((state) => state.hasLoaded);
  const loadProgress = useKanaProgressStore((state) => state.load);
  const preferencesLoaded = useLearningPreferencesStore((state) => state.hasLoaded);
  const loadPreferences = useLearningPreferencesStore((state) => state.load);
  const jlptGoal = useLearningPreferencesStore((state) => state.jlptGoal);
  const dailyUnitGoal = useLearningPreferencesStore((state) => state.dailyUnitGoal);
  const weeklyUnitGoal = useLearningPreferencesStore((state) => state.weeklyUnitGoal);
  const setJlptGoal = useLearningPreferencesStore((state) => state.setJlptGoal);
  const setDailyUnitGoal = useLearningPreferencesStore((state) => state.setDailyUnitGoal);
  const setWeeklyUnitGoal = useLearningPreferencesStore((state) => state.setWeeklyUnitGoal);
  const [sharing, setSharing] = useState(false);
  const [shareMessage, setShareMessage] = useState<string | null>(null);
  const [loggingOut, setLoggingOut] = useState(false);
  const [loadError, setLoadError] = useState(false);

  const retryProfileData = useCallback(() => {
    setLoadError(false);
    void Promise.all([loadProgress(), loadPreferences()]).catch(() => setLoadError(true));
  }, [loadPreferences, loadProgress]);
  useEffect(() => { void Promise.all([loadProgress(), loadPreferences()]).catch(() => setLoadError(true)); }, [loadPreferences, loadProgress]);

  const unitProgress: Record<string, KanaUnitProgress> = useMemo(() => Object.fromEntries([
    ...Object.entries(progress.hiragana.unitProgress).map(([id, value]) => [`hiragana:${id}`, value]),
    ...Object.entries(progress.katakana.unitProgress).map(([id, value]) => [`katakana:${id}`, value]),
  ]), [progress.hiragana.unitProgress, progress.katakana.unitProgress]);
  const stats = useMemo(() => calculateLearningStats(unitProgress), [unitProgress]);
  const initials = user?.name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]?.toUpperCase()).join('') || '🌸';
  const dataLoaded = progressLoaded && preferencesLoaded;
  const selectedGoal = jlptGoal ?? 'N5';
  const activityCalendar = useMemo(() => {
    const now = new Date();
    const firstDay = new Date(now.getFullYear(), now.getMonth(), 1);
    const daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
    const activeDays = new Set(Object.values(unitProgress).flatMap((unit) => {
      if (!unit.completedAt || !unit.completed) return [];
      const date = new Date(unit.completedAt);
      return Number.isNaN(date.getTime()) ? [] : [getLocalDayKey(date)];
    }));
    return {
      month: now.toLocaleDateString(undefined, { month: 'long', year: 'numeric' }),
      days: [
        ...Array.from({ length: firstDay.getDay() }, () => null),
        ...Array.from({ length: daysInMonth }, (_, index) => {
          const day = index + 1;
          const date = new Date(now.getFullYear(), now.getMonth(), day);
          return { day, active: activeDays.has(getLocalDayKey(date)), today: day === now.getDate() };
        }),
      ],
    };
  }, [unitProgress]);

  async function inviteFriend() {
    if (sharing) return;
    setSharing(true);
    setShareMessage(null);
    const inviteUrl = Linking.createURL('/welcome');
    try {
      await Share.share({
        message: `Join me on KANORA to learn Japanese together! ${inviteUrl}`,
        url: inviteUrl,
      });
    } catch {
      setShareMessage('Sharing is unavailable here. Try again on a device with a sharing app.');
    } finally {
      setSharing(false);
    }
  }

  async function signOut() {
    if (loggingOut) return;
    setLoggingOut(true);
    try {
      await logoutAccount();
    } finally {
      logout();
      setLoggingOut(false);
    }
  }

  const achievements = [
    { title: 'First blossom', description: 'Pass your first Hiragana unit.', current: Math.min(stats.completedUnits, 1), target: 1 },
    { title: 'Steady learner', description: 'Complete five kana units.', current: Math.min(stats.completedUnits, 5), target: 5 },
    { title: 'Hiragana foundation', description: 'Complete all ten Hiragana units.', current: Math.min(Object.values(progress.hiragana.unitProgress).filter((unit) => unit.completed).length, hiraganaMicroLessons.length), target: hiraganaMicroLessons.length },
    { title: 'Three-day rhythm', description: 'Keep a three-day learning streak.', current: Math.min(stats.streak, 3), target: 3 },
  ];

  if (loadError) return <ScreenContainer><ErrorState description="Your saved profile data could not be loaded." onRetry={retryProfileData} /></ScreenContainer>;

  return (
    <ScreenContainer scrollable contentContainerStyle={styles.content}>
      <AppHeader title="Your profile" subtitle="Your learning, goals, and account settings." />

      <AppCard style={styles.profileCard}>
        <View style={[styles.avatar, { backgroundColor: theme.primarySoft }]} accessibilityRole="image" accessibilityLabel={user ? `${user.name} profile initials` : 'KANORA flower profile icon'}>
          <AppText variant="heading2" tone={theme.primaryDark}>{initials}</AppText>
        </View>
        <View style={styles.profileIdentity}>
          <AppText variant="heading3">{user?.name ?? 'Your learner profile'}</AppText>
          {user ? <AppText variant="bodySmall" tone={theme.secondaryText}>{user.email}</AppText> : null}
          <AppText variant="caption" tone={theme.primaryDark}>JLPT learning goal · {selectedGoal} {jlptLabels[selectedGoal]}</AppText>
          <AppText variant="caption" tone={theme.secondaryText}>{isAuthenticated ? 'KANORA learner' : 'Learning on this device'}</AppText>
        </View>
        {!isAuthenticated ? (
          <Link href="/login" asChild><AppButton label="Sign in" size="small" /></Link>
        ) : null}
      </AppCard>

      {!dataLoaded ? (
        <LoadingIndicator label="Loading your learning data…" />
      ) : (
        <>
          <AppCard style={styles.statsCard}>
            <View style={styles.sectionHeading}>
              <AppText variant="heading3">Learning statistics</AppText>
              <AppText variant="caption" tone={theme.secondaryText}>From your saved kana practice</AppText>
            </View>
            <View style={styles.statsGrid}>
              <StatItem label="Units complete" value={`${stats.completedUnits}/${hiraganaMicroLessons.length + katakanaMicroLessons.length}`} />
              <StatItem label="Learning streak" value={`${stats.streak} ${stats.streak === 1 ? 'day' : 'days'}`} />
              <StatItem label="Today’s units" value={`${stats.todayProgress}`} />
              <StatItem label="Quiz accuracy" value={stats.accuracy === null ? 'Not enough data' : `${stats.accuracy}%`} />
            </View>
            <View style={[styles.progressTrack, { backgroundColor: theme.surfaceSecondary }]}>
              <View style={[styles.progressFill, { backgroundColor: theme.primary, width: `${stats.completedUnits / (hiraganaMicroLessons.length + katakanaMicroLessons.length) * 100}%` }]} />
            </View>
          </AppCard>

          <AppCard style={styles.calendarCard}>
            <View style={styles.sectionHeading}>
              <AppText variant="heading3">Study days</AppText>
              <AppText variant="caption" tone={theme.secondaryText}>{activityCalendar.month} · completed units</AppText>
            </View>
            <View style={styles.calendarWeekdays}>
              {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, index) => <AppText key={`${day}-${index}`} variant="caption" tone={theme.secondaryText} style={styles.calendarWeekday}>{day}</AppText>)}
            </View>
            <View style={styles.calendarGrid}>
              {activityCalendar.days.map((cell, index) => cell ? <View key={`day-${cell.day}`} accessibilityLabel={`${activityCalendar.month} ${cell.day}${cell.active ? ', studied' : ''}`} style={[styles.calendarDay, { backgroundColor: cell.active ? theme.primary : theme.surfaceSecondary, borderColor: cell.today ? theme.accent : 'transparent' }]}><AppText variant="caption" tone={cell.active ? theme.onPrimary : theme.secondaryText}>{cell.day}</AppText></View> : <View key={`empty-${index}`} style={styles.calendarDay} />)}
            </View>
          </AppCard>

          <AppCard style={styles.goalCard}>
            <View style={styles.sectionHeading}>
              <AppText variant="heading3">My goals</AppText>
              <AppText variant="caption" tone={theme.secondaryText}>Choose targets in completed learning units.</AppText>
            </View>
            <GoalControl label="Daily goal" value={dailyUnitGoal} progress={stats.todayProgress} unit="units" onChange={setDailyUnitGoal} minimum={1} maximum={10} />
            <GoalControl label="Weekly goal" value={weeklyUnitGoal} progress={stats.weeklyProgress} unit="units" onChange={setWeeklyUnitGoal} minimum={1} maximum={70} />
            <AppText variant="caption" tone={theme.secondaryText}>Goals are saved on this device. Progress counts passed units.</AppText>
          </AppCard>

          <AppCard style={styles.levelCard}>
            <View style={styles.sectionHeading}>
              <AppText variant="heading3">JLPT learning goal</AppText>
              <AppText variant="caption" tone={theme.secondaryText}>
                {`Your selected target: ${selectedGoal} · ${jlptLabels[selectedGoal]}`}
              </AppText>
            </View>
            <View style={styles.levelRow}>
              {jlptLevels.map((level) => {
                const selected = selectedGoal === level;
                return (
                  <Pressable
                    key={level}
                    accessibilityRole="button"
                    accessibilityState={{ selected }}
                    onPress={() => setJlptGoal(level)}
                    style={[styles.levelButton, { backgroundColor: selected ? theme.primarySoft : theme.surfaceSecondary, borderColor: selected ? theme.primary : theme.border }]}>
                    <AppText variant="caption" tone={selected ? theme.primaryDark : theme.secondaryText}>{level} · {jlptLabels[level]}</AppText>
                  </Pressable>
                );
              })}
            </View>
          </AppCard>

          <AppCard style={styles.achievementCard}>
            <View style={styles.sectionHeading}>
              <AppText variant="heading3">Achievements</AppText>
              <AppText variant="caption" tone={theme.secondaryText}>Milestones earned from your completed learning.</AppText>
            </View>
            {achievements.map((achievement) => {
              const earned = achievement.current >= achievement.target;
              return (
                <View key={achievement.title} style={[styles.achievementRow, { borderColor: earned ? theme.success : theme.border, backgroundColor: earned ? theme.successSoft : theme.surfaceSecondary }]}>
                  <AppText variant="heading3" tone={earned ? theme.success : theme.secondaryText}>{earned ? '✿' : '○'}</AppText>
                  <View style={styles.achievementCopy}>
                    <AppText variant="bodySmall" style={styles.achievementTitle}>{achievement.title}</AppText>
                    <AppText variant="caption" tone={theme.secondaryText}>{achievement.description}</AppText>
                    {!earned ? <AppText variant="caption" tone={theme.primaryDark}>{achievement.current} / {achievement.target}</AppText> : null}
                  </View>
                  {earned ? <AppText variant="caption" tone={theme.success}>EARNED</AppText> : null}
                </View>
              );
            })}
            <AppText variant="caption" tone={theme.secondaryText}>XP rewards are not enabled in the current mobile app.</AppText>
          </AppCard>
        </>
      )}

      <AppCard style={styles.inviteCard}>
        <AppText variant="heading3">Invite friends</AppText>
        <AppText variant="bodySmall" tone={theme.secondaryText}>Share the KANORA welcome link with someone who wants to learn Japanese.</AppText>
        <AppButton label="Share KANORA invite" variant="outline" loading={sharing} disabled={sharing} onPress={() => void inviteFriend()} />
        {shareMessage ? <AppText variant="caption" tone={theme.error} accessibilityRole="alert">{shareMessage}</AppText> : null}
      </AppCard>

      <AppCard style={styles.accountCard}>
        <AppText variant="heading3">Account settings</AppText>
        {isAuthenticated ? (
          <AppButton label="Log out" variant="outline" loading={loggingOut} disabled={loggingOut} onPress={() => void signOut()} />
        ) : (
          <View style={styles.authActions}>
            <Link href="/login" asChild><AppButton label="Log in" variant="outline" /></Link>
            <Link href="/register" asChild><AppButton label="Create account" /></Link>
          </View>
        )}
      </AppCard>
    </ScreenContainer>
  );
}

function StatItem({ label, value }: { label: string; value: string }) {
  const theme = useAppTheme();
  return (
    <View style={[styles.statItem, { backgroundColor: theme.surfaceSecondary }]}>
      <AppText variant="heading3" tone={theme.primaryDark}>{value}</AppText>
      <AppText variant="caption" tone={theme.secondaryText}>{label}</AppText>
    </View>
  );
}

function GoalControl({
  label,
  value,
  progress,
  unit,
  minimum,
  maximum,
  onChange,
}: {
  label: string;
  value: number;
  progress: number;
  unit: string;
  minimum: number;
  maximum: number;
  onChange: (next: number) => void;
}) {
  const theme = useAppTheme();
  const completion = Math.min(1, progress / value);
  return (
    <View style={styles.goalRow}>
      <View style={styles.goalCopy}>
        <AppText variant="bodySmall" style={styles.goalLabel}>{label}</AppText>
        <AppText variant="caption" tone={theme.secondaryText}>{progress} / {value} {unit} complete</AppText>
        <View style={[styles.progressTrack, { backgroundColor: theme.surfaceSecondary }]}>
          <View style={[styles.progressFill, { backgroundColor: theme.success, width: `${completion * 100}%` }]} />
        </View>
      </View>
      <View style={styles.stepper}>
        <Pressable accessibilityRole="button" accessibilityLabel={`Decrease ${label.toLowerCase()}`} disabled={value <= minimum} onPress={() => onChange(value - 1)} style={[styles.stepButton, { borderColor: theme.border, opacity: value <= minimum ? 0.45 : 1 }]}>
          <AppText variant="heading3" tone={theme.primaryDark}>−</AppText>
        </Pressable>
        <Pressable accessibilityRole="button" accessibilityLabel={`Increase ${label.toLowerCase()}`} disabled={value >= maximum} onPress={() => onChange(value + 1)} style={[styles.stepButton, { borderColor: theme.border, opacity: value >= maximum ? 0.45 : 1 }]}>
          <AppText variant="heading3" tone={theme.primaryDark}>+</AppText>
        </Pressable>
      </View>
    </View>
  );
}

function getLocalDayKey(date: Date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

const styles = StyleSheet.create({
  content: { paddingVertical: Spacing.lg, gap: Spacing.md },
  profileCard: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
  avatar: { width: 64, height: 64, borderRadius: BorderRadius.pill, alignItems: 'center', justifyContent: 'center' },
  profileIdentity: { flex: 1, gap: Spacing.xxs },
  statsCard: { gap: Spacing.md },
  sectionHeading: { gap: Spacing.xxs },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm },
  statItem: { flexBasis: '47%', flexGrow: 1, minHeight: 82, borderRadius: BorderRadius.md, padding: Spacing.sm, justifyContent: 'center', gap: Spacing.xxs },
  calendarCard: { gap: Spacing.md },
  calendarWeekdays: { flexDirection: 'row', justifyContent: 'space-around' },
  calendarWeekday: { width: '13%', textAlign: 'center', fontWeight: '700' },
  calendarGrid: { flexDirection: 'row', flexWrap: 'wrap', rowGap: Spacing.xs },
  calendarDay: { width: '14.285%', minHeight: 36, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderRadius: BorderRadius.sm },
  progressTrack: { height: 8, borderRadius: BorderRadius.pill, overflow: 'hidden' },
  progressFill: { height: '100%', borderRadius: BorderRadius.pill },
  goalCard: { gap: Spacing.md },
  goalRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  goalCopy: { flex: 1, gap: Spacing.xxs },
  goalLabel: { fontWeight: '700' },
  stepper: { flexDirection: 'row', gap: Spacing.xs },
  stepButton: { width: 44, height: 44, borderRadius: BorderRadius.pill, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  levelCard: { gap: Spacing.md },
  levelRow: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.xs },
  levelButton: { minHeight: 44, borderRadius: BorderRadius.pill, borderWidth: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: Spacing.md },
  achievementCard: { gap: Spacing.sm },
  achievementRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm, padding: Spacing.sm, borderRadius: BorderRadius.md, borderWidth: 1 },
  achievementCopy: { flex: 1, gap: 2 },
  achievementTitle: { fontWeight: '700' },
  inviteCard: { gap: Spacing.sm },
  accountCard: { gap: Spacing.sm },
  authActions: { gap: Spacing.sm },
});
