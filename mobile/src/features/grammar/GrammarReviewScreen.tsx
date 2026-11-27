import { Link } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppButton, AppCard, AppHeader, AppText, ScreenContainer } from '@/components/common';
import { BorderRadius, Spacing } from '@/constants/theme';
import { grammarLessons } from '@/features/grammar/grammar-data';
import { usePracticeChapterStore } from '@/store/practice-chapter-store';
import { useAppTheme } from '@/theme';

export default function GrammarReviewScreen() {
  const theme = useAppTheme();
  const completed = usePracticeChapterStore((state) => state.completedGrammar);
  const recordScore = usePracticeChapterStore((state) => state.recordMixedReview);
  const lessons = useMemo(() => grammarLessons.filter((lesson) => completed.includes(lesson.id)).slice(0, 5), [completed]);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [score, setScore] = useState<number | null>(null);

  if (lessons.length < 3) return <ScreenContainer scrollable contentContainerStyle={styles.content}>
    <AppHeader title="Mixed grammar review" subtitle="Complete at least three grammar lessons to unlock review." />
    <Link href="/practice/grammar/index" asChild><AppButton label="Back to grammar lessons" variant="outline" /></Link>
  </ScreenContainer>;

  function submit() {
    if (lessons.some((item) => !answers[item.id])) return;
    const correct = lessons.filter((item) => answers[item.id] === item.quiz.answer).length;
    const finalScore = Math.round((correct / lessons.length) * 100);
    setScore(finalScore);
    recordScore(finalScore);
  }

  function reset() { setScore(null); setAnswers({}); }

  return <ScreenContainer scrollable contentContainerStyle={styles.content}>
    <AppHeader title="Mixed grammar review" subtitle={`${lessons.length} questions from topics you’ve completed. Take your time.`} />
    <AppCard variant="flat" style={styles.info}><AppText variant="bodySmall" tone={theme.secondaryText}>Your score is saved on this device. Revisit any missed point from the lesson list.</AppText></AppCard>
    {lessons.map((item, index) => <AppCard key={item.id} style={styles.questionCard}>
      <AppText variant="caption" tone={theme.primaryDark}>QUESTION {index + 1} · {item.point}</AppText>
      <AppText variant="heading3">{item.quiz.question}</AppText>
      {item.quiz.choices.map((choice) => {
        const selected = answers[item.id] === choice;
        const correct = score !== null && choice === item.quiz.answer;
        const incorrect = score !== null && selected && !correct;
        return <Pressable key={choice} accessibilityRole="button" accessibilityState={{ selected }} disabled={score !== null} onPress={() => setAnswers((current) => ({ ...current, [item.id]: choice }))} style={[styles.choice, { borderColor: correct ? theme.success : incorrect ? theme.error : selected ? theme.primary : theme.border, backgroundColor: correct ? theme.successSoft : selected ? theme.primarySoft : theme.surface }]}>
          <AppText variant="bodySmall" tone={incorrect ? theme.error : theme.text}>{choice}</AppText>
        </Pressable>;
      })}
    </AppCard>)}
    {score !== null ? <AppCard variant="flat" style={styles.info}>
      <AppText variant="heading3" tone={score >= 60 ? theme.success : theme.warning}>Review score: {score}%</AppText>
      <AppText variant="bodySmall" tone={theme.secondaryText}>{score >= 60 ? 'Nice work. Keep the patterns fresh with another review later.' : 'A few more lesson reviews will help these patterns stick.'}</AppText>
    </AppCard> : null}
    <View style={styles.actions}>
      {score === null ? <AppButton label="Check mixed review" disabled={lessons.some((item) => !answers[item.id])} onPress={submit} /> : <AppButton label="Try again" variant="outline" onPress={reset} />}
      <Link href="/practice/grammar/index" asChild><AppButton label="Grammar lessons" variant="ghost" /></Link>
    </View>
  </ScreenContainer>;
}

const styles = StyleSheet.create({
  content: { gap: Spacing.md, paddingBottom: Spacing.xxxl },
  info: { gap: Spacing.sm },
  questionCard: { gap: Spacing.md },
  choice: { minHeight: 48, borderWidth: 1, borderRadius: BorderRadius.sm, paddingHorizontal: Spacing.md, justifyContent: 'center' },
  actions: { gap: Spacing.sm },
});
