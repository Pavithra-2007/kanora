import { SymbolView, type SFSymbol } from 'expo-symbols';
import { Image } from 'expo-image';
import { Link } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { AccessibilityInfo, Animated, Easing, Platform, Pressable, StyleSheet, View, useWindowDimensions } from 'react-native';

import { AppButton, AppCard, AnimatedEntrance, AppText, AuthBrandLogo, ScreenContainer } from '@/components/common';
import { BorderRadius, Spacing } from '@/constants/theme';
import { hiraganaMicroLessons, katakanaMicroLessons } from '@/features/kana/micro-lessons';
import { useAuthStore } from '@/store/auth-store';
import { useKanaProgressStore } from '@/store/kana-progress-store';
import { useLearningPreferencesStore, type JlptLevel } from '@/store/learning-preferences-store';
import { useAppTheme } from '@/theme';

const jlptLevels: { level: JlptLevel; hint: string }[] = [
  { level: 'N5', hint: 'Beginner' },
  { level: 'N4', hint: 'Basic' },
  { level: 'N3', hint: 'Intermediate' },
  { level: 'N2', hint: 'Advanced' },
  { level: 'N1', hint: 'Proficient' },
];
const totalKanaUnits = hiraganaMicroLessons.length + katakanaMicroLessons.length;
const kanaTracks = [hiraganaMicroLessons, katakanaMicroLessons] as const;

function dayKey(date: Date) {
  return `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
}

export default function HomeScreen() {
  const theme = useAppTheme();
  const { width } = useWindowDimensions();
  const compactLayout = width < 600;
  const tabletLayout = width >= 760;
  const user = useAuthStore((state) => state.user);
  const progress = useKanaProgressStore((state) => state.progress);
  const loadProgress = useKanaProgressStore((state) => state.load);
  const jlptGoal = useLearningPreferencesStore((state) => state.jlptGoal);
  const dailyUnitGoal = useLearningPreferencesStore((state) => state.dailyUnitGoal);
  const weeklyUnitGoal = useLearningPreferencesStore((state) => state.weeklyUnitGoal);
  const setJlptGoal = useLearningPreferencesStore((state) => state.setJlptGoal);
  const loadPreferences = useLearningPreferencesStore((state) => state.load);
  const [characterRevealed, setCharacterRevealed] = useState(false);
  const [petalValues] = useState(() => [new Animated.Value(0), new Animated.Value(0), new Animated.Value(0)]);
  const [progressValue] = useState(() => new Animated.Value(0));

  useEffect(() => {
    void loadProgress();
    void loadPreferences();
  }, [loadPreferences, loadProgress]);

  useEffect(() => {
    let animation: Animated.CompositeAnimation | undefined;
    let mounted = true;
    const start = (reduced: boolean) => {
      animation?.stop();
      if (reduced || !mounted) return;
      animation = Animated.loop(Animated.stagger(950, petalValues.map((value, index) => Animated.sequence([
        Animated.timing(value, { toValue: 1, duration: 5200 + index * 700, easing: Easing.linear, useNativeDriver: true }),
        Animated.timing(value, { toValue: 0, duration: 0, useNativeDriver: true }),
      ]))));
      animation.start();
    };
    void AccessibilityInfo.isReduceMotionEnabled().then(start).catch(() => undefined);
    const subscription = AccessibilityInfo.addEventListener('reduceMotionChanged', start);
    return () => {
      mounted = false;
      subscription.remove();
      animation?.stop();
    };
  }, [petalValues]);

  const units = useMemo(() => [progress.hiragana, progress.katakana]
    .flatMap((track, scriptIndex) => kanaTracks[scriptIndex].map((lesson) => ({
      ...track.unitProgress[lesson.id],
      id: lesson.id,
    }))), [progress]);
  const completedUnits = units.filter((unit) => unit.completed).length;
  const percentComplete = totalKanaUnits ? Math.round((completedUnits / totalKanaUnits) * 100) : 0;

  useEffect(() => {
    let mounted = true;
    let animation: Animated.CompositeAnimation | undefined;
    void AccessibilityInfo.isReduceMotionEnabled().then((reduced) => {
      if (!mounted) return;
      animation?.stop();
      if (reduced) {
        progressValue.setValue(percentComplete);
        return;
      }
      animation = Animated.timing(progressValue, {
        toValue: percentComplete,
        duration: 720,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: false,
      });
      animation.start();
    }).catch(() => progressValue.setValue(percentComplete));
    const subscription = AccessibilityInfo.addEventListener('reduceMotionChanged', (reduced) => {
      animation?.stop();
      if (reduced) progressValue.setValue(percentComplete);
      else {
        animation = Animated.timing(progressValue, { toValue: percentComplete, duration: 720, easing: Easing.out(Easing.cubic), useNativeDriver: false });
        animation.start();
      }
    });
    return () => {
      mounted = false;
      subscription.remove();
      animation?.stop();
    };
  }, [percentComplete, progressValue]);

  const selectedLevel = jlptGoal ?? 'N5';
  const today = new Date();
  const todayKey = dayKey(today);
  const todayCount = units.filter((unit) => unit.completedAt && dayKey(new Date(unit.completedAt)) === todayKey).length;
  const progressDates = new Set(units.flatMap((unit) => unit.completedAt ? [dayKey(new Date(unit.completedAt))] : []));
  const weekDays = Array.from({ length: 7 }, (_, index) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - index));
    return { date, active: progressDates.has(dayKey(date)) };
  });
  const streak = (() => {
    let count = 0;
    const cursor = new Date();
    if (!progressDates.has(dayKey(cursor))) cursor.setDate(cursor.getDate() - 1);
    while (progressDates.has(dayKey(cursor)) && count < 365) {
      count += 1;
      cursor.setDate(cursor.getDate() - 1);
    }
    return count;
  })();
  const firstName = user?.name.trim().split(/\s+/)[0];
  const initials = user?.name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]?.toUpperCase()).join('') || 'K';
  return (
    <ScreenContainer scrollable contentContainerStyle={styles.content}>
      <AnimatedEntrance>
        <View style={styles.topBar}>
          {Platform.OS === 'web' ? <View /> : <View style={styles.brand}><AuthBrandLogo maxWidth={144} /></View>}
          <View style={styles.topBarRight}>
            <View style={[styles.statChip, { backgroundColor: theme.peachSoft }]}>
              <AppText variant="bodySmall" tone={theme.primaryDark}>🔥</AppText>
              <AppText variant="caption" style={styles.chipText}>{streak} day{streak === 1 ? '' : 's'}</AppText>
            </View>
            <View style={[styles.statChip, { backgroundColor: theme.surfaceSecondary }]}>
              <AppText variant="caption" tone="#98702E" style={styles.xpStar}>✦</AppText>
              <AppText variant="caption" style={styles.chipText}>XP —</AppText>
            </View>
            <Link href="/profile" asChild>
              <Pressable accessibilityRole="link" accessibilityLabel="Open profile" style={StyleSheet.flatten([styles.avatar, { backgroundColor: theme.primarySoft, borderColor: theme.border }])}>
                <AppText variant="bodySmall" tone={theme.primaryDark} style={styles.avatarText}>{initials}</AppText>
              </Pressable>
            </Link>
          </View>
        </View>
      </AnimatedEntrance>

      <AnimatedEntrance delay={50}>
        <View style={[styles.hero, tabletLayout && styles.heroWide, compactLayout && styles.heroCompact, { backgroundColor: theme.surfaceSecondary, borderColor: theme.border }]}>
          <View style={styles.heroCopy}>
            <AppText variant="caption" tone={theme.primaryDark} style={styles.eyebrow}>YOUR JAPANESE JOURNEY</AppText>
            <AppText variant="heading1" style={styles.greetingTitle}>{firstName ? `こんにちは, ${firstName}` : 'こんにちは'}</AppText>
            <AppText variant="bodyMedium" tone={theme.secondaryText}>Konnichiwa · Hello</AppText>
            <AppText variant="bodySmall" tone={theme.secondaryText}>A little Japanese, at your pace.</AppText>
            <Link href="/(tabs)/lessons" asChild>
              <AppButton label="Continue learning" style={StyleSheet.flatten([styles.continueButton, { backgroundColor: theme.primary }])} />
            </Link>
          </View>
          <View style={[styles.heroArt, compactLayout && styles.heroArtCompact]}>
            <Image
              source={require('../../../assets/branding/moonlit-sakura-temple-lake.webp')}
              contentFit="cover"
              accessibilityLabel="Illustration of Mount Fuji beneath sakura and a moonlit Japanese temple"
              style={styles.heroImage}
            />
            <View style={styles.petalLayer} pointerEvents="none">
              {petalValues.map((value, index) => (
                <Animated.Text
                  key={index}
                  accessible={false}
                  importantForAccessibility="no"
                  style={[
                    styles.petal,
                    { left: `${22 + index * 26}%`, color: index === 1 ? theme.accent : theme.primary },
                    {
                      opacity: value.interpolate({ inputRange: [0, 0.1, 0.86, 1], outputRange: [0, 0.65, 0.5, 0] }),
                      transform: [
                        { translateY: value.interpolate({ inputRange: [0, 1], outputRange: [-16, 170] }) },
                        { translateX: value.interpolate({ inputRange: [0, 0.5, 1], outputRange: [0, index % 2 ? -18 : 22, index % 2 ? 10 : -12] }) },
                        { rotate: value.interpolate({ inputRange: [0, 1], outputRange: ['0deg', index % 2 ? '190deg' : '-160deg'] }) },
                      ],
                    },
                  ]}>
                  ✿
                </Animated.Text>
              ))}
            </View>
          </View>
        </View>
      </AnimatedEntrance>

      <AnimatedEntrance delay={110}>
        <AppCard style={styles.journeyCard}>
          <View style={styles.sectionEyebrow}>
            <View style={[styles.sectionIcon, { backgroundColor: theme.primarySoft }]}>
              <SymbolView name={{ ios: 'sparkles', android: 'auto_awesome', web: 'auto_awesome' }} size={20} tintColor={theme.primaryDark} style={styles.symbol} />
            </View>
            <AppText variant="caption" tone={theme.primaryDark} style={styles.eyebrow}>YOUR LEARNING JOURNEY</AppText>
          </View>
          <AppText variant="heading2">A strong start, one step at a time</AppText>
          <AppText variant="bodySmall" tone={theme.secondaryText}>
            Build your kana foundation before moving on to words, kanji, and JLPT practice.
          </AppText>
          <View style={styles.progressStats}>
            <AppText variant="bodySmall" style={styles.progressCount}>{completedUnits} of {totalKanaUnits} kana lessons complete</AppText>
            <AppText variant="bodySmall" tone={theme.primaryDark} style={styles.progressPercent}>{percentComplete}%</AppText>
          </View>
          <View accessible accessibilityRole="progressbar" accessibilityLabel="Kana lesson progress" accessibilityValue={{ min: 0, max: 100, now: percentComplete }} style={[styles.progressTrack, { backgroundColor: theme.surfaceSecondary }]}>
            <Animated.View style={[styles.progressFill, { width: progressValue.interpolate({ inputRange: [0, 100], outputRange: ['0%', '100%'] }), backgroundColor: theme.primary }]} />
          </View>
          {completedUnits === 0 ? (
            <Link href="/(tabs)/lessons" asChild>
              <Pressable accessibilityRole="link" style={styles.nudge}>
                <SymbolView name={{ ios: 'arrow.right.circle.fill', android: 'arrow_circle_right', web: 'arrow_circle_right' }} size={19} tintColor={theme.primaryDark} style={styles.symbol} />
                <AppText variant="bodySmall" tone={theme.primaryDark} style={styles.nudgeText}>Start your first lesson</AppText>
              </Pressable>
            </Link>
          ) : null}
          <JlptSelector selected={selectedLevel} onSelect={setJlptGoal} />
        </AppCard>
      </AnimatedEntrance>

      <AnimatedEntrance delay={150}>
        <View style={styles.sectionHeading}>
          <AppText variant="heading3">A gentle place to begin</AppText>
          <AppText variant="bodySmall" tone={theme.secondaryText}>Start with the sounds and shapes of Japanese writing.</AppText>
        </View>
      </AnimatedEntrance>

      <View style={[styles.learningGrid, tabletLayout && styles.learningGridWide]}>
        <AnimatedEntrance delay={190} style={tabletLayout ? styles.milestoneColumn : undefined}>
          <MilestoneCard theme={theme} />
        </AnimatedEntrance>
        <View style={[styles.upcomingColumn, tabletLayout && styles.upcomingColumnWide]}>
          <LockedCard title="Basic words" subtitle="Everyday vocabulary" theme={theme} />
          <LockedCard title="First kanji" subtitle="Recognize your first characters" theme={theme} />
          <LockedCard title={`${selectedLevel} practice`} subtitle="Build confidence for your exam" theme={theme} />
        </View>
      </View>

      <View style={[styles.widgetGrid, tabletLayout && styles.widgetGridWide]}>
        <AnimatedEntrance delay={230} style={styles.widgetFlex}>
          <DailyGoalCard done={todayCount} goal={dailyUnitGoal} theme={theme} />
        </AnimatedEntrance>
        <AnimatedEntrance delay={270} style={styles.widgetFlex}>
          <CharacterOfTheDay revealed={characterRevealed} onToggle={() => setCharacterRevealed((shown) => !shown)} theme={theme} />
        </AnimatedEntrance>
        <AnimatedEntrance delay={310} style={styles.widgetFlex}>
          <WeeklyStreakCard days={weekDays} streak={streak} goal={weeklyUnitGoal} theme={theme} />
        </AnimatedEntrance>
      </View>

      <AnimatedEntrance delay={350}>
        <Link href="/(tabs)/sensei" asChild>
          <Pressable accessibilityRole="link" accessibilityLabel="Open Sakura Sensei Japanese tutor" style={styles.senseiLink}>
            <AppCard style={[styles.senseiCard, { backgroundColor: theme.peachSoft }]}>
              <View style={[styles.senseiIcon, { backgroundColor: theme.surface }]}>
                <SymbolView name={{ ios: 'bubble.left.and.bubble.right.fill', android: 'forum', web: 'forum' }} size={22} tintColor={theme.primaryDark} style={styles.symbol} />
              </View>
              <View style={styles.senseiCopy}>
                <AppText variant="caption" tone={theme.primaryDark} style={styles.eyebrow}>SAKURA SENSEI AI CHAT</AppText>
                <AppText variant="heading3">A kind tutor, whenever you need one</AppText>
                <AppText variant="bodySmall" tone={theme.secondaryText}>Ask a question or practise a little Japanese together.</AppText>
              </View>
              <SymbolView name={{ ios: 'arrow.up.right', android: 'arrow_outward', web: 'arrow_outward' }} size={18} tintColor={theme.primaryDark} style={styles.symbol} />
            </AppCard>
          </Pressable>
        </Link>
      </AnimatedEntrance>
    </ScreenContainer>
  );
}

function JlptSelector({ selected, onSelect }: { selected: JlptLevel; onSelect: (level: JlptLevel) => void }) {
  const theme = useAppTheme();
  return (
    <View style={[styles.levelSelector, { backgroundColor: theme.surfaceSecondary }]}>
      <AppText variant="bodySmall" style={styles.levelTitle}>Choose your JLPT goal. You can change this any time.</AppText>
      <View style={styles.levelRow} accessibilityLabel="Choose a JLPT goal from N5 to N1">
        {jlptLevels.map(({ level, hint }) => {
          const active = selected === level;
          return (
            <Pressable key={level} accessibilityRole="radio" accessibilityState={{ selected: active }} accessibilityLabel={`${level}, ${hint}`} onPress={() => onSelect(level)} style={({ pressed }) => [styles.levelChoice, pressed && styles.pressed]}>
              <View style={[styles.levelPill, { backgroundColor: active ? theme.primary : theme.surface, borderColor: active ? theme.primary : theme.border }]}>
                <AppText variant="caption" tone={active ? theme.onPrimary : theme.secondaryText} style={styles.levelLabel}>{level}</AppText>
              </View>
              <AppText variant="caption" tone={active ? theme.primaryDark : theme.secondaryText} style={styles.levelHint}>{level === 'N5' ? 'N5 = beginner' : hint}</AppText>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

function MilestoneCard({ theme }: { theme: ReturnType<typeof useAppTheme> }) {
  return (
    <AppCard variant="flat" style={styles.milestoneCard}>
      <View style={styles.milestoneTop}>
        <View style={[styles.kanaBadge, { backgroundColor: theme.primarySoft }]}><AppText variant="display" tone={theme.primaryDark} style={styles.kanaCharacter}>あ</AppText></View>
        <View style={[styles.milestoneBadge, { backgroundColor: theme.sageSoft }]}><AppText variant="caption" tone={theme.success} style={styles.milestoneBadgeText}>READY TO BEGIN</AppText></View>
      </View>
      <AppText variant="caption" tone={theme.primaryDark} style={styles.eyebrow}>FIRST MILESTONE</AppText>
      <AppText variant="heading3">Hiragana & Katakana</AppText>
      <AppText variant="bodySmall" tone={theme.secondaryText}>Get to know the sounds and shapes of Japanese kana.</AppText>
      <Link href="/(tabs)/lessons" asChild><AppButton label="View learning path" variant="outline" style={styles.milestoneButton} /></Link>
    </AppCard>
  );
}

function LockedCard({ title, subtitle, theme }: { title: string; subtitle: string; theme: ReturnType<typeof useAppTheme> }) {
  return (
    <View accessibilityLabel={`${title}, upcoming`} style={[styles.lockedCard, { backgroundColor: theme.surfaceSecondary, borderColor: theme.border }]}>
      <View style={[styles.lockIcon, { backgroundColor: theme.background }]}><SymbolView name={{ ios: 'lock.fill', android: 'lock', web: 'lock' }} size={16} tintColor={theme.muted} style={styles.symbol} /></View>
      <View style={styles.lockedCopy}>
        <AppText variant="bodySmall" style={styles.lockedTitle}>{title}</AppText>
        <AppText variant="caption" tone={theme.secondaryText}>{subtitle}</AppText>
      </View>
      <AppText variant="caption" tone={theme.muted} style={styles.comingSoon}>UP NEXT</AppText>
    </View>
  );
}

function DailyGoalCard({ done, goal, theme }: { done: number; goal: number; theme: ReturnType<typeof useAppTheme> }) {
  const ratio = Math.min(1, done / Math.max(goal, 1));
  return (
    <AppCard style={styles.widgetCard}>
      <WidgetHeading icon="target" title="Daily goal" theme={theme} />
      <AppText variant="heading2">{done} / {goal}</AppText>
      <AppText variant="caption" tone={theme.secondaryText}>kana lessons today</AppText>
      <View style={[styles.miniTrack, { backgroundColor: theme.surfaceSecondary }]}><View style={[styles.progressFill, { width: `${ratio * 100}%`, backgroundColor: theme.success }]} /></View>
      <AppText variant="caption" tone={theme.success} style={styles.widgetNote}>{ratio >= 1 ? 'Daily goal complete. よくできました！' : 'A small step is a lovely start.'}</AppText>
    </AppCard>
  );
}

function CharacterOfTheDay({ revealed, onToggle, theme }: { revealed: boolean; onToggle: () => void; theme: ReturnType<typeof useAppTheme> }) {
  return (
    <Pressable accessibilityRole="button" accessibilityState={{ expanded: revealed }} accessibilityLabel={revealed ? 'Hide character reading and stroke order' : 'Reveal character reading and stroke order'} onPress={onToggle} style={({ pressed }) => [styles.widgetFlex, pressed && styles.pressed]}>
      <AppCard style={styles.widgetCard}>
        <WidgetHeading icon="character.book.closed" title="Character of the day" theme={theme} />
        {revealed ? (
          <View style={styles.characterBack}>
            <AppText variant="heading2" tone={theme.primaryDark}>あ · a</AppText>
            <AppText variant="caption" tone={theme.secondaryText}>Hiragana · 3 strokes</AppText>
            <AppText variant="caption" tone={theme.secondaryText}>Short line, crossing curve, small finishing curve.</AppText>
          </View>
        ) : (
          <View style={styles.characterFront}>
            <AppText variant="display" tone={theme.primaryDark}>あ</AppText>
            <AppText variant="caption" tone={theme.secondaryText}>Tap to reveal its reading & stroke order</AppText>
          </View>
        )}
      </AppCard>
    </Pressable>
  );
}

function WeeklyStreakCard({ days, streak, goal, theme }: { days: { date: Date; active: boolean }[]; streak: number; goal: number; theme: ReturnType<typeof useAppTheme> }) {
  const completedThisWeek = days.filter((day) => day.active).length;
  return (
    <AppCard style={styles.widgetCard}>
      <WidgetHeading icon="flame.fill" title="Weekly rhythm" theme={theme} />
      <AppText variant="heading2">{streak} day{streak === 1 ? '' : 's'}</AppText>
      <AppText variant="caption" tone={theme.secondaryText}>{completedThisWeek} of {goal} weekly lesson goal</AppText>
      <View style={styles.weekRow}>
        {days.map(({ date, active }) => (
          <View key={date.toISOString()} style={styles.weekDay}>
            <View style={[styles.weekDot, { backgroundColor: active ? theme.success : theme.surfaceSecondary }]}>
              {active ? <SymbolView name={{ ios: 'checkmark', android: 'check', web: 'check' }} size={13} tintColor="#FFFFFF" style={styles.weekCheck} /> : null}
            </View>
            <AppText variant="caption" tone={theme.secondaryText} style={styles.weekLabel}>{date.toLocaleDateString(undefined, { weekday: 'narrow' })}</AppText>
          </View>
        ))}
      </View>
    </AppCard>
  );
}

function WidgetHeading({ icon, title, theme }: { icon: SFSymbol; title: string; theme: ReturnType<typeof useAppTheme> }) {
  return (
    <View style={styles.widgetHeading}>
      <SymbolView name={{ ios: icon, android: 'auto_awesome', web: 'auto_awesome' }} size={17} tintColor={theme.primaryDark} style={styles.smallSymbol} />
      <AppText variant="caption" style={styles.widgetTitle}>{title}</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  content: { paddingTop: Spacing.md, paddingBottom: Spacing.xxxl, gap: Spacing.xl },
  topBar: { minHeight: 56, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  brand: { width: 128, height: 64, justifyContent: 'center' },
  topBarRight: { flexDirection: 'row', alignItems: 'center', gap: Spacing.xs },
  statChip: { minHeight: 40, borderRadius: BorderRadius.pill, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: Spacing.xxs, paddingHorizontal: Spacing.sm },
  chipText: { fontWeight: '700' },
  xpStar: { fontSize: 17, lineHeight: 20, fontWeight: '700' },
  avatar: { width: 44, height: 44, borderRadius: 22, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  avatarText: { fontWeight: '800' },
  hero: { minHeight: 240, flexDirection: 'row', overflow: 'hidden', borderWidth: 1, borderRadius: BorderRadius.xl, padding: Spacing.xl, gap: Spacing.lg },
  heroWide: { minHeight: 280, padding: Spacing.xxl, gap: Spacing.xxl },
  heroCompact: { flexDirection: 'column' },
  heroCopy: { flex: 1, alignItems: 'flex-start', justifyContent: 'center', gap: Spacing.xs, zIndex: 2 },
  eyebrow: { letterSpacing: 1.3, fontWeight: '700' },
  greetingTitle: { marginTop: 2 },
  continueButton: { minHeight: 48, borderRadius: BorderRadius.pill, paddingHorizontal: Spacing.lg, marginTop: Spacing.sm },
  heroArt: { flex: 0.82, minWidth: 120, maxWidth: 340, minHeight: 190, alignSelf: 'stretch', position: 'relative', borderRadius: BorderRadius.lg, overflow: 'hidden' },
  heroArtCompact: { flex: 0, width: '100%', maxWidth: '100%', minHeight: 140, height: 150 },
  heroImage: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, width: '100%', height: '100%' },
  petalLayer: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, overflow: 'hidden' },
  petal: { position: 'absolute', top: 0, fontSize: 19 },
  journeyCard: { gap: Spacing.md, borderRadius: BorderRadius.xl, padding: Spacing.xl, backgroundColor: '#FFFEFD' },
  sectionEyebrow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  sectionIcon: { width: 38, height: 38, borderRadius: BorderRadius.md, justifyContent: 'center', alignItems: 'center' },
  symbol: { width: 22, height: 22 },
  smallSymbol: { width: 18, height: 18 },
  progressStats: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: Spacing.sm, marginTop: Spacing.xs },
  progressCount: { fontWeight: '600', flexShrink: 1 },
  progressPercent: { fontWeight: '700' },
  progressTrack: { height: 10, width: '100%', borderRadius: BorderRadius.pill, overflow: 'hidden' },
  progressFill: { height: '100%', borderRadius: BorderRadius.pill },
  nudge: { minHeight: 44, alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center', gap: Spacing.xs, paddingHorizontal: Spacing.xs },
  nudgeText: { fontWeight: '700' },
  levelSelector: { gap: Spacing.md, padding: Spacing.md, borderRadius: BorderRadius.lg, marginTop: Spacing.xs },
  levelTitle: { fontWeight: '700' },
  levelRow: { flexDirection: 'row', justifyContent: 'space-between', gap: Spacing.xxs },
  levelChoice: { flex: 1, minWidth: 0, alignItems: 'center', gap: Spacing.xs },
  levelPill: { width: '100%', minHeight: 42, borderRadius: BorderRadius.pill, borderWidth: 1, justifyContent: 'center', alignItems: 'center' },
  levelLabel: { fontWeight: '700' },
  levelHint: { textAlign: 'center', fontSize: 10, lineHeight: 14 },
  sectionHeading: { gap: Spacing.xs, paddingTop: Spacing.xs },
  learningGrid: { gap: Spacing.md },
  learningGridWide: { flexDirection: 'row', alignItems: 'stretch' },
  milestoneColumn: { flex: 1.05 },
  milestoneCard: { flex: 1, gap: Spacing.md, alignItems: 'flex-start', borderRadius: BorderRadius.xl, padding: Spacing.xl, backgroundColor: '#FFF7F8' },
  milestoneTop: { width: '100%', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: Spacing.sm },
  kanaBadge: { width: 70, height: 70, borderRadius: BorderRadius.lg, alignItems: 'center', justifyContent: 'center' },
  kanaCharacter: { fontSize: 48, lineHeight: 56 },
  milestoneBadge: { minHeight: 30, justifyContent: 'center', paddingHorizontal: Spacing.sm, borderRadius: BorderRadius.pill },
  milestoneBadgeText: { fontWeight: '800', fontSize: 10 },
  milestoneButton: { minHeight: 46, borderRadius: BorderRadius.pill, paddingHorizontal: Spacing.lg, marginTop: Spacing.xs },
  upcomingColumn: { gap: Spacing.sm },
  upcomingColumnWide: { flex: 0.95, justifyContent: 'space-between' },
  lockedCard: { minHeight: 74, flexDirection: 'row', alignItems: 'center', gap: Spacing.sm, borderRadius: BorderRadius.lg, borderWidth: 1, paddingHorizontal: Spacing.md, paddingVertical: Spacing.sm, opacity: 0.72 },
  lockIcon: { width: 34, height: 34, alignItems: 'center', justifyContent: 'center', borderRadius: 17 },
  lockedCopy: { flex: 1, gap: 2 },
  lockedTitle: { fontWeight: '700' },
  comingSoon: { fontSize: 9, letterSpacing: 0.5 },
  widgetGrid: { gap: Spacing.md },
  widgetGridWide: { flexDirection: 'row', alignItems: 'stretch' },
  widgetFlex: { flex: 1 },
  widgetCard: { minHeight: 190, height: '100%', gap: Spacing.sm, borderRadius: BorderRadius.lg, padding: Spacing.lg, backgroundColor: '#FFFEFD' },
  widgetHeading: { minHeight: 32, flexDirection: 'row', alignItems: 'center', gap: Spacing.xs },
  widgetTitle: { fontWeight: '700', flexShrink: 1 },
  miniTrack: { width: '100%', height: 8, borderRadius: BorderRadius.pill, overflow: 'hidden', marginTop: Spacing.xs },
  widgetNote: { fontWeight: '600', marginTop: 'auto' },
  characterFront: { flex: 1, minHeight: 90, alignItems: 'center', justifyContent: 'center', gap: Spacing.xs },
  characterBack: { flex: 1, minHeight: 90, justifyContent: 'center', gap: Spacing.xs },
  weekRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: Spacing.sm },
  weekDay: { alignItems: 'center', gap: Spacing.xxs },
  weekDot: { width: 25, height: 25, borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
  weekCheck: { width: 14, height: 14 },
  weekLabel: { fontSize: 10 },
  senseiCard: { minHeight: 112, flexDirection: 'row', alignItems: 'center', gap: Spacing.md, borderRadius: BorderRadius.xl, padding: Spacing.lg },
  senseiLink: { borderRadius: BorderRadius.xl },
  senseiIcon: { width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center' },
  senseiCopy: { flex: 1, gap: Spacing.xxs },
  pressed: { opacity: 0.78, transform: [{ scale: 0.99 }] },
});
