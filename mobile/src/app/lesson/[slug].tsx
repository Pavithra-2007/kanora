import { useQuery } from '@tanstack/react-query';
import { Link, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Linking, Pressable, StyleSheet, View } from 'react-native';

import { AppButton, AppCard, AppHeader, AppText, ScreenContainer } from '@/components/common';
import { Spacing } from '@/constants/theme';
import { fetchLesson } from '@/services/lesson-api';
import { useAppTheme } from '@/theme';

export default function LessonScreen() {
  const theme = useAppTheme();
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const lesson = useQuery({ queryKey: ['lesson', slug], queryFn: () => fetchLesson(slug), enabled: Boolean(slug) });
  const [answers, setAnswers] = useState<Record<string, number>>({});

  if (lesson.isLoading) {
    return <ScreenContainer><AppText tone={theme.secondaryText}>Loading lesson…</AppText></ScreenContainer>;
  }
  if (lesson.isError || !lesson.data) {
    return (
      <ScreenContainer scrollable contentContainerStyle={styles.content}>
        <AppHeader title="Lesson unavailable" subtitle="We couldn’t load this lesson." />
        <AppButton label="Try again" variant="outline" onPress={() => void lesson.refetch()} />
        <Link href="/(tabs)/lessons" asChild><AppButton label="Back to lessons" variant="ghost" /></Link>
      </ScreenContainer>
    );
  }

  const item = lesson.data;
  return (
    <ScreenContainer scrollable contentContainerStyle={styles.content}>
      <Link href="/(tabs)/lessons" asChild><AppButton label="All lessons" variant="ghost" size="small" /></Link>
      <AppHeader title={item.title} subtitle={`${item.level} · ${item.estimatedMinutes} minutes`} />

      <AppCard style={styles.objectives}>
        <AppText variant="heading3">By the end, you can…</AppText>
        {item.learningObjectives.map((objective) => (
          <AppText key={objective} variant="bodySmall" tone={theme.secondaryText}>•  {objective}</AppText>
        ))}
      </AppCard>

      {item.content.map((entry) => (
        <AppCard key={entry.id} style={styles.contentCard}>
          <AppText variant="caption" tone={theme.primaryDark} style={styles.eyebrow}>{entry.contentType.toUpperCase()}</AppText>
          <AppText variant="heading2" style={styles.japanese}>{entry.japaneseText}</AppText>
          {entry.romaji ? <AppText variant="bodySmall" tone={theme.secondaryText}>{entry.romaji}</AppText> : null}
          <AppText variant="bodyMedium">{entry.englishMeaning}</AppText>
          {entry.exampleSentence ? (
            <View style={[styles.example, { backgroundColor: theme.surfaceSecondary }]}>
              <AppText variant="subheading">{entry.exampleSentence}</AppText>
              {entry.exampleReading && entry.exampleReading !== entry.exampleSentence ? (
                <AppText variant="caption" tone={theme.secondaryText}>{entry.exampleReading}</AppText>
              ) : null}
              <AppText variant="bodySmall" tone={theme.secondaryText}>{entry.exampleTranslation}</AppText>
            </View>
          ) : null}
          {entry.note ? <AppText variant="caption" tone={theme.secondaryText}>{entry.note}</AppText> : null}
        </AppCard>
      ))}

      {item.exercises.length ? (
        <View style={styles.exerciseSection}>
          <AppText variant="heading2">Quick check</AppText>
          {item.exercises.map((exercise, index) => {
            const selected = answers[exercise.id];
            return (
              <AppCard key={exercise.id} style={styles.exerciseCard}>
                <AppText variant="caption" tone={theme.primaryDark}>QUESTION {index + 1}</AppText>
                <AppText variant="subheading">{exercise.question}</AppText>
                {exercise.options.map((option, optionIndex) => {
                  const isCorrect = selected !== undefined && optionIndex === exercise.answerIndex;
                  const isWrongSelection = selected === optionIndex && optionIndex !== exercise.answerIndex;
                  return (
                    <Pressable
                      key={`${exercise.id}-${optionIndex}`}
                      accessibilityRole="button"
                      accessibilityState={{ selected: selected === optionIndex }}
                      onPress={() => setAnswers((current) => ({ ...current, [exercise.id]: optionIndex }))}
                      style={[
                        styles.option,
                        { borderColor: isCorrect ? theme.success : isWrongSelection ? theme.error : theme.border },
                        selected === optionIndex && { backgroundColor: theme.primarySoft },
                      ]}>
                      <AppText variant="bodySmall">{option}</AppText>
                    </Pressable>
                  );
                })}
                {selected !== undefined ? (
                  <AppText variant="bodySmall" tone={selected === exercise.answerIndex ? theme.success : theme.error} accessibilityRole="alert">
                    {selected === exercise.answerIndex ? 'That’s right. ' : 'Not quite. '}{exercise.explanation}
                  </AppText>
                ) : null}
              </AppCard>
            );
          })}
        </View>
      ) : null}

      <View style={styles.referenceSection}>
        <AppText variant="heading2">References</AppText>
        <AppText variant="bodySmall" tone={theme.secondaryText}>
          KANORA’s examples are original. These sources guide level scope and beginner teaching approach.
        </AppText>
        {item.references.map((reference) => (
          <Pressable key={reference.id} onPress={() => void Linking.openURL(reference.url)} accessibilityRole="link">
            <AppCard variant="outlined" style={styles.referenceCard}>
              <AppText variant="subheading" tone={theme.primaryDark}>{reference.title}</AppText>
              <AppText variant="caption" tone={theme.secondaryText}>{reference.publisher}</AppText>
              <AppText variant="bodySmall">{reference.usedFor}</AppText>
            </AppCard>
          </Pressable>
        ))}
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: { paddingVertical: Spacing.xl, gap: Spacing.md },
  objectives: { gap: Spacing.sm },
  contentCard: { gap: Spacing.sm },
  eyebrow: { fontWeight: '700', letterSpacing: 1 },
  japanese: { fontSize: 32, lineHeight: 42 },
  example: { gap: Spacing.xs, padding: Spacing.md, borderRadius: 14 },
  exerciseSection: { gap: Spacing.md, marginTop: Spacing.md },
  exerciseCard: { gap: Spacing.sm },
  option: { minHeight: 46, borderWidth: 1, borderRadius: 12, justifyContent: 'center', paddingHorizontal: Spacing.md },
  referenceSection: { gap: Spacing.sm, marginTop: Spacing.md },
  referenceCard: { gap: Spacing.xs },
});
