import { useQuery } from '@tanstack/react-query';
import { Link, useLocalSearchParams } from 'expo-router';
import { Image } from 'expo-image';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { AnimatedEntrance, AnswerFeedback, AppButton, AppCard, AppHeader, AppText, ScreenContainer } from '@/components/common';
import { Spacing } from '@/constants/theme';
import { fetchLesson } from '@/services/lesson-api';
import { fallbackDestination, lessonDestinations } from '@/features/learning/japan-destinations';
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
  const destination = lessonDestinations[item.slug] ?? fallbackDestination;
  return (
    <ScreenContainer scrollable contentContainerStyle={styles.content}>
      <AnimatedEntrance>
        <Link href="/(tabs)/lessons" asChild><AppButton label="All lessons" variant="ghost" size="small" /></Link>
      </AnimatedEntrance>
      <AnimatedEntrance delay={50}>
        <AppHeader title={item.title} subtitle={`${item.level} · ${item.estimatedMinutes} minutes`} />
      </AnimatedEntrance>

      <AnimatedEntrance delay={80}>
        <AppCard style={styles.destinationCard} variant="outlined">
          {destination.image ? <Image source={destination.image} accessibilityLabel={`${destination.city} in spring`} contentFit="cover" style={styles.destinationHero} /> : (
            <View style={[styles.cityHero, { backgroundColor: theme.primarySoft }]}>
              <AppText variant="display" tone={theme.primaryDark}>{destination.symbol}</AppText>
              <AppText variant="caption" tone={theme.secondaryText}>{destination.region.toUpperCase()}</AppText>
            </View>
          )}
          <AppText variant="caption" tone={theme.primaryDark}>JAPAN · {destination.region.toUpperCase()}</AppText>
          <AppText variant="heading3">A stop in {destination.city}</AppText>
          <AppText variant="bodySmall" tone={theme.secondaryText}>{destination.fact}</AppText>
          <View style={[styles.destinationWord, { backgroundColor: theme.surfaceSecondary }]}>
            <AppText variant="subheading">{destination.vocabulary.japanese}</AppText>
            <AppText variant="caption" tone={theme.primaryDark}>{destination.vocabulary.reading} · {destination.vocabulary.meaning}</AppText>
          </View>
        </AppCard>
      </AnimatedEntrance>

      <AnimatedEntrance delay={100}>
      <AppCard style={styles.objectives}>
        <AppText variant="heading3">By the end, you can…</AppText>
        {item.learningObjectives.map((objective) => (
          <AppText key={objective} variant="bodySmall" tone={theme.secondaryText}>•  {objective}</AppText>
        ))}
      </AppCard>
      </AnimatedEntrance>

      {item.content.map((entry, index) => (
        <AnimatedEntrance key={entry.id} delay={140 + index * 45}>
        <AppCard style={styles.contentCard}>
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
        </AnimatedEntrance>
      ))}

      {item.exercises.length ? (
        <View style={styles.exerciseSection}>
          <AppText variant="heading2">Quick check</AppText>
          {item.exercises.map((exercise, index) => {
            const selected = answers[exercise.id];
            return (
              <AnimatedEntrance key={exercise.id} delay={80 + index * 70}>
              <AppCard style={styles.exerciseCard}>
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
                {selected !== undefined ? <AnswerFeedback
                  key={`${exercise.id}-${selected}`}
                  correct={selected === exercise.answerIndex}
                  message={`${selected === exercise.answerIndex ? 'That’s right. ' : 'Not quite. '}${exercise.explanation}`}
                /> : null}
              </AppCard>
              </AnimatedEntrance>
            );
          })}
        </View>
      ) : null}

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
  destinationCard: { gap: Spacing.sm, overflow: 'hidden' },
  destinationHero: { width: '100%', height: 164, borderRadius: 16 },
  cityHero: { minHeight: 110, borderRadius: 16, alignItems: 'center', justifyContent: 'center', gap: Spacing.xs },
  destinationWord: { padding: Spacing.sm, borderRadius: 12, gap: 2 },
});
