import { useQuery } from '@tanstack/react-query';
import { Link } from 'expo-router';
import { useEffect } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppButton, AppCard, AppHeader, AppText, ScreenContainer } from '@/components/common';
import { AnimatedEntrance } from '@/components/common/AnimatedEntrance';
import { Spacing } from '@/constants/theme';
import { hiraganaMicroLessons, katakanaMicroLessons, type MicroLessonUnit } from '@/features/kana/micro-lessons';
import type { KanaScript } from '@/features/kana/kana-data';
import { fetchLessons } from '@/services/lesson-api';
import { useKanaProgressStore } from '@/store/kana-progress-store';
import { useAppTheme } from '@/theme';

const jlptLevels = [
  { level: 'N5', description: 'Beginner foundations' },
  { level: 'N4', description: 'Elementary Japanese' },
  { level: 'N3', description: 'Everyday understanding' },
  { level: 'N2', description: 'Broader fluency' },
  { level: 'N1', description: 'Advanced comprehension' },
];

const categoryGlyph: Record<string, string> = {
  hiragana: 'あ',
  conversation: '話',
  grammar: '文',
  numbers: '数',
};

export default function LearningPathScreen() {
  const theme = useAppTheme();
  const lessons = useQuery({ queryKey: ['lessons', 'N5'], queryFn: () => fetchLessons('N5') });

  return (
    <ScreenContainer scrollable contentContainerStyle={styles.content}>
      <AnimatedEntrance>
        <AppHeader title="Your learning path" subtitle="A clear route from your first kana to JLPT N1." />
      </AnimatedEntrance>

      <AnimatedEntrance delay={35}>
        <View style={styles.kanaCharts}>
          <AppText variant="heading3">Writing systems</AppText>
          <AppText variant="bodySmall" tone={theme.secondaryText}>Open either complete kana chart, listen to each sound, and practise the characters.</AppText>
          <View style={styles.kanaChartLinks}>
            <Link href={{ pathname: '/kana/[script]', params: { script: 'hiragana' } }} asChild>
              <AppButton label="あ  Hiragana chart" variant="outline" style={styles.kanaChartButton} />
            </Link>
            <Link href={{ pathname: '/kana/[script]', params: { script: 'katakana' } }} asChild>
              <AppButton label="ア  Katakana chart" variant="outline" style={styles.kanaChartButton} />
            </Link>
          </View>
        </View>
      </AnimatedEntrance>

      <KanaLearningMap script="hiragana" />
      <KanaLearningMap script="katakana" />

      <AnimatedEntrance delay={70}>
      <View style={styles.levelSection}>
        <AppText variant="heading3">Five levels, one steady journey</AppText>
        <View style={styles.levelList}>
          {jlptLevels.map((item, index) => (
            <View key={item.level} style={styles.levelItem}>
              <View style={[
                styles.levelMarker,
                { backgroundColor: index === 0 ? theme.primarySoft : theme.surface, borderColor: index === 0 ? theme.primary : theme.border },
              ]}>
                <AppText variant="caption" tone={index === 0 ? theme.primaryDark : theme.secondaryText}>{item.level}</AppText>
              </View>
              <AppText variant="caption" tone={theme.secondaryText} style={styles.levelLabel}>{item.description}</AppText>
            </View>
          ))}
        </View>
      </View>
      </AnimatedEntrance>

      <AnimatedEntrance delay={130}>
      <View style={styles.sectionTitle}>
        <AppText variant="heading3">N5 starter lessons</AppText>
        <AppText variant="bodySmall" tone={theme.secondaryText}>
          Original KANORA material for beginner foundations, with references shown inside each lesson.
        </AppText>
      </View>
      </AnimatedEntrance>

      {lessons.isLoading ? (
        <AppCard variant="flat"><AppText tone={theme.secondaryText}>Loading lessons…</AppText></AppCard>
      ) : null}
      {lessons.isError ? (
        <AppCard style={styles.stateCard}>
          <AppText variant="subheading">We couldn’t load lessons</AppText>
          <AppText variant="bodySmall" tone={theme.secondaryText}>Check that the KANORA API is running, then try again.</AppText>
          <AppButton label="Try again" variant="outline" onPress={() => void lessons.refetch()} />
        </AppCard>
      ) : null}
      {lessons.data?.length === 0 ? (
        <AppCard style={styles.stateCard}>
          <AppText variant="subheading">Lessons are being prepared</AppText>
          <AppText variant="bodySmall" tone={theme.secondaryText}>The first N5 lessons will appear here when content is published.</AppText>
        </AppCard>
      ) : null}
      {lessons.data?.map((lesson, index) => (
        <AnimatedEntrance key={lesson.slug} delay={170 + index * 70}>
        <AppCard style={styles.lessonCard}>
          <View style={[styles.glyph, { backgroundColor: index === 0 ? theme.primarySoft : theme.surfaceSecondary }]}>
            <AppText variant="heading3" tone={theme.primaryDark}>{categoryGlyph[lesson.category] ?? '語'}</AppText>
          </View>
          <View style={styles.lessonCopy}>
            <AppText variant="caption" tone={theme.primaryDark} style={styles.eyebrow}>
              N5 · {lesson.estimatedMinutes} MIN
            </AppText>
            <AppText variant="heading3">{lesson.title}</AppText>
            <AppText variant="bodySmall" tone={theme.secondaryText}>{lesson.description}</AppText>
            <Link href={{ pathname: '/lesson/[slug]', params: { slug: lesson.slug } }} asChild>
              <AppButton label="Open lesson" variant="outline" />
            </Link>
          </View>
        </AppCard>
        </AnimatedEntrance>
      ))}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: { paddingVertical: Spacing.xl, gap: Spacing.lg },
  kanaCharts: { gap: Spacing.sm, marginTop: Spacing.sm },
  kanaChartLinks: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm },
  kanaChartButton: { flexGrow: 1, minWidth: 150 },
  levelSection: { gap: Spacing.md, marginTop: Spacing.sm },
  levelList: { flexDirection: 'row', justifyContent: 'space-between', gap: Spacing.xs },
  levelItem: { flex: 1, alignItems: 'center', gap: Spacing.xs },
  levelMarker: { width: 48, height: 48, borderRadius: 24, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  levelLabel: { textAlign: 'center', fontSize: 10, lineHeight: 14 },
  sectionTitle: { gap: Spacing.xs, marginTop: Spacing.sm },
  mapSection: { gap: Spacing.md, marginTop: Spacing.sm },
  mapNode: { minHeight: 90, borderWidth: 1, borderRadius: 20, padding: Spacing.md, flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
  mapNodePressed: { opacity: 0.82, transform: [{ scale: 0.99 }] },
  mapNodeLocked: { opacity: 0.76 },
  mapProgressArea: { gap: Spacing.xs, marginBottom: Spacing.sm },
  mapProgressTrack: { height: 8, borderRadius: 4, overflow: 'hidden' },
  mapProgressFill: { height: '100%', borderRadius: 4 },
  mapNodeIcon: { width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center' },
  mapNodeCopy: { flex: 1, gap: Spacing.xxs },
  connectorWrap: { height: 24, paddingLeft: 23 },
  connector: { width: 2, height: '100%' },
  mapComplete: { gap: Spacing.xs, borderColor: 'transparent' },
  lessonCard: { flexDirection: 'row', alignItems: 'flex-start', gap: Spacing.md },
  glyph: { width: 48, height: 48, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  lessonCopy: { flex: 1, gap: Spacing.sm },
  eyebrow: { fontWeight: '700', letterSpacing: 0.8 },
  stateCard: { gap: Spacing.sm },
});

type KanaMapNode = {
  unit: MicroLessonUnit;
  description: string;
  unlocked: boolean;
  complete: boolean;
  lockedMessage: string;
};

function KanaLearningMap({ script }: { script: KanaScript }) {
  const theme = useAppTheme();
  const progress = useKanaProgressStore((state) => state.progress);
  const hasLoaded = useKanaProgressStore((state) => state.hasLoaded);
  const load = useKanaProgressStore((state) => state.load);

  useEffect(() => {
    void load();
  }, [load]);

  const lessons = script === 'hiragana' ? hiraganaMicroLessons : katakanaMicroLessons;
  const track = progress[script];
  const trackUnlocked = script === 'hiragana' || progress.hiragana.quizPassed;
  const completedCount = lessons.filter((unit) => track.unitProgress[unit.id]?.completed).length;
  const nodes: KanaMapNode[] = lessons.map((unit, index) => {
    const complete = track.unitProgress[unit.id]?.completed ?? false;
    const priorComplete = index === 0 || track.unitProgress[lessons[index - 1].id]?.completed === true;
    const unlocked = trackUnlocked && (complete || priorComplete);
    return {
      unit,
      description: `${unit.characters.length} characters · Unit ${unit.order} of ${lessons.length}`,
      unlocked,
      complete,
      lockedMessage: script === 'katakana' && !trackUnlocked && index === 0 ? 'LOCKED · COMPLETE HIRAGANA FIRST' : 'LOCKED · PASS THE UNIT ABOVE',
    };
  });

  return (
    <View style={styles.mapSection}>
      <View style={styles.sectionTitle}>
          <AppText variant="heading3">{script === 'hiragana' ? 'Hiragana learning trail' : 'Katakana learning trail'}</AppText>
        <AppText variant="bodySmall" tone={theme.secondaryText}>
          {script === 'hiragana' ? 'Learn a few characters at a time. Pass each short quiz to open the next step.' : 'Build on Hiragana with Katakana sounds. Pass each short quiz to open the next step.'}
        </AppText>
      </View>
      {!hasLoaded ? (
        <AppCard variant="flat"><AppText tone={theme.secondaryText}>Restoring your learning path…</AppText></AppCard>
      ) : (
        <View>
          <View style={styles.mapProgressArea}>
            <View style={[styles.mapProgressTrack, { backgroundColor: theme.surfaceSecondary }]}>
              <View style={[styles.mapProgressFill, { backgroundColor: theme.primary, width: `${completedCount / lessons.length * 100}%` }]} />
            </View>
            <AppText variant="caption" tone={theme.secondaryText}>
              {completedCount} OF {lessons.length} UNITS COMPLETE
            </AppText>
          </View>
          {nodes.map((node, index) => (
            <AnimatedEntrance key={node.unit.id} delay={index * 35}>
              <View>
                <KanaMapNodeCard node={node} />
                {index < nodes.length - 1 ? (
                  <View style={styles.connectorWrap}>
                    <View style={[styles.connector, { backgroundColor: nodes[index + 1].unlocked ? theme.primary : theme.border }]} />
                  </View>
                ) : null}
              </View>
            </AnimatedEntrance>
          ))}
        </View>
      )}
      {hasLoaded && completedCount === lessons.length ? (
        <AppCard style={[styles.mapComplete, { backgroundColor: theme.successSoft }]}>
          <AppText variant="heading3" tone={theme.success}>🌸 {script === 'hiragana' ? 'Hiragana' : 'Katakana'} basics complete</AppText>
          <AppText variant="bodySmall" tone={theme.secondaryText}>You can revisit every unit any time. Your full chart is ready to review, too.</AppText>
          <Link href={{ pathname: '/kana/[script]', params: { script } }} asChild>
            <AppButton label={`Review the full ${script === 'hiragana' ? 'Hiragana' : 'Katakana'} chart`} variant="outline" />
          </Link>
        </AppCard>
      ) : null}
    </View>
  );
}

function KanaMapNodeCard({ node }: { node: KanaMapNode }) {
  const theme = useAppTheme();
  const card = (
    <Pressable
      disabled={!node.unlocked}
      accessibilityRole="button"
      accessibilityState={{ disabled: !node.unlocked, selected: node.complete }}
      style={({ pressed }) => [styles.mapNode, { borderColor: node.complete ? theme.success : theme.border, backgroundColor: node.unlocked ? theme.surface : theme.surfaceSecondary }, pressed && styles.mapNodePressed, !node.unlocked && styles.mapNodeLocked]}>
      <View style={[styles.mapNodeIcon, { backgroundColor: node.complete ? theme.successSoft : theme.primarySoft }]}>
        <AppText variant="subheading" tone={node.complete ? theme.success : theme.primaryDark}>
          {node.complete ? '✓' : node.unit.characters[0]?.character ?? 'あ'}
        </AppText>
      </View>
      <View style={styles.mapNodeCopy}>
        <AppText variant="subheading">Unit {node.unit.order} · {node.unit.title}</AppText>
        <AppText variant="caption" tone={theme.secondaryText}>{node.description}</AppText>
        <AppText variant="caption" tone={node.complete ? theme.success : node.unlocked ? theme.primaryDark : theme.secondaryText}>
          {node.complete ? 'COMPLETED · REVIEW ANYTIME' : node.unlocked ? 'READY TO LEARN' : node.lockedMessage}
        </AppText>
      </View>
      <AppText variant="heading3" tone={node.unlocked ? theme.primaryDark : theme.secondaryText}>
        {node.unlocked ? '›' : '· · ·'}
      </AppText>
    </Pressable>
  );

  if (!node.unlocked) return card;
  return <Link href={{ pathname: '/kana/[script]/lesson', params: { script: node.unit.script, unitId: node.unit.id } }} asChild>{card}</Link>;
}
