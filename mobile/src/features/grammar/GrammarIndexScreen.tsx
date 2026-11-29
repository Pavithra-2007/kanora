import { Link } from 'expo-router';
import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppButton, AppCard, AppHeader, AppText, ScreenContainer } from '@/components/common';
import { Spacing } from '@/constants/theme';
import { grammarGroups, grammarLessons } from '@/features/grammar/grammar-data';
import { usePracticeChapterStore } from '@/store/practice-chapter-store';
import { useAppTheme } from '@/theme';

export default function GrammarIndexScreen() {
  const theme = useAppTheme();
  const completed = usePracticeChapterStore((state) => state.completedGrammar);
  const attempts = usePracticeChapterStore((state) => state.grammarAttempts);
  const hasLoaded = usePracticeChapterStore((state) => state.hasLoaded);
  const load = usePracticeChapterStore((state) => state.load);
  const mixedScores = usePracticeChapterStore((state) => state.mixedReviewScores);
  useEffect(() => { void load(); }, [load]);

  return (
    <ScreenContainer scrollable contentContainerStyle={styles.content}>
      <AppHeader title="Japanese Grammar" subtitle="文法 · Small N5 lessons with examples, practice, and saved progress." backFallback="/(tabs)/practice" />
      <AppCard variant="flat" style={styles.overview}>
        <View style={styles.overviewCopy}>
          <AppText variant="caption" tone={theme.primaryDark}>JLPT N5 STARTER PATH</AppText>
          <AppText variant="heading3">{hasLoaded ? `${completed.length} of ${grammarLessons.length} lessons complete` : 'Restoring your progress…'}</AppText>
          <AppText variant="bodySmall" tone={theme.secondaryText}>Every lesson includes five examples, audio, common mistakes, and four ways to practise.</AppText>
        </View>
      </AppCard>
      {completed.length >= 3 ? <AppCard style={styles.reviewCard}>
        <AppText variant="heading3">Ready for a mixed review?</AppText>
        <AppText variant="bodySmall" tone={theme.secondaryText}>Bring several grammar points together and review your recent score.</AppText>
        <Link href="/practice/grammar/review" asChild><AppButton label={mixedScores.length ? `Start mixed review · last ${mixedScores[mixedScores.length - 1]}%` : 'Start mixed review'} variant="outline" /></Link>
      </AppCard> : null}
      {grammarGroups.map((group) => {
        const groupLessons = grammarLessons.filter((item) => item.group === group);
        return <View key={group} style={styles.group}>
          <View style={styles.groupTitle}><AppText variant="heading3">{group}</AppText><AppText variant="caption" tone={theme.secondaryText}>{groupLessons.length} lessons</AppText></View>
          {groupLessons.map((item) => {
            const record = attempts[item.id];
            const isComplete = completed.includes(item.id);
            return <AppCard key={item.id} variant="flat" style={styles.lessonCard}>
              <View style={styles.order}><AppText variant="button" tone={theme.primaryDark}>{String(item.order).padStart(2, '0')}</AppText></View>
              <View style={styles.lessonCopy}>
                <AppText variant="caption" tone={theme.primaryDark}>N5 · {item.point}{isComplete ? ' · COMPLETE' : ''}</AppText>
                <AppText variant="subheading">{item.title}</AppText>
                <AppText variant="bodySmall" tone={theme.secondaryText}>{item.purpose}</AppText>
                {record?.attempts ? <AppText variant="caption" tone={theme.secondaryText}>{record.attempts} attempt{record.attempts === 1 ? '' : 's'} · best {record.bestScore}%{record.mistakes.length ? ` · ${record.mistakes.length} saved review note${record.mistakes.length === 1 ? '' : 's'}` : ''}</AppText> : null}
              </View>
              <Link href={{ pathname: '/practice/grammar/[slug]', params: { slug: item.id } }} asChild>
                <AppButton label={isComplete ? 'Review' : 'Open'} size="small" variant="outline" />
              </Link>
            </AppCard>;
          })}
        </View>;
      })}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: { gap: Spacing.lg, paddingBottom: Spacing.xxxl },
  overview: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
  overviewCopy: { flex: 1, gap: Spacing.xs },
  reviewCard: { gap: Spacing.md },
  group: { gap: Spacing.sm },
  groupTitle: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  lessonCard: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
  order: { width: 42, height: 42, borderRadius: 15, backgroundColor: '#FCECF1', alignItems: 'center', justifyContent: 'center' },
  lessonCopy: { flex: 1, gap: Spacing.xs },
});
