import { useQuery } from '@tanstack/react-query';
import { Link } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { AppButton, AppCard, AppHeader, AppText, ScreenContainer } from '@/components/common';
import { Spacing } from '@/constants/theme';
import { fetchLessons } from '@/services/lesson-api';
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
      <AppHeader title="Your learning path" subtitle="A clear route from your first kana to JLPT N1." />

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

      <View style={styles.sectionTitle}>
        <AppText variant="heading3">N5 starter lessons</AppText>
        <AppText variant="bodySmall" tone={theme.secondaryText}>
          Original KANORA material for beginner foundations, with references shown inside each lesson.
        </AppText>
      </View>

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
        <AppCard key={lesson.slug} style={styles.lessonCard}>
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
      ))}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: { paddingVertical: Spacing.xl, gap: Spacing.lg },
  levelSection: { gap: Spacing.md, marginTop: Spacing.sm },
  levelList: { flexDirection: 'row', justifyContent: 'space-between', gap: Spacing.xs },
  levelItem: { flex: 1, alignItems: 'center', gap: Spacing.xs },
  levelMarker: { width: 48, height: 48, borderRadius: 24, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  levelLabel: { textAlign: 'center', fontSize: 10, lineHeight: 14 },
  sectionTitle: { gap: Spacing.xs, marginTop: Spacing.sm },
  lessonCard: { flexDirection: 'row', alignItems: 'flex-start', gap: Spacing.md },
  glyph: { width: 48, height: 48, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  lessonCopy: { flex: 1, gap: Spacing.sm },
  eyebrow: { fontWeight: '700', letterSpacing: 0.8 },
  stateCard: { gap: Spacing.sm },
});
