import { Link, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppButton, AppCard, AppHeader, AppInput, AppText, ScreenContainer } from '@/components/common';
import { BorderRadius, Spacing } from '@/constants/theme';
import { getGrammarLesson, grammarLessons } from '@/features/grammar/grammar-data';
import { SpeakJapaneseButton } from '@/features/kana/components/SpeakJapaneseButton';
import { usePracticeChapterStore } from '@/store/practice-chapter-store';
import { useAppTheme } from '@/theme';

type ExerciseKey = 'quiz' | 'fill' | 'translation';
type Result = { score: number; correctCount: number; mistakes: string[] };

export default function GrammarLessonScreen() {
  const theme = useAppTheme();
  const { slug } = useLocalSearchParams<{ slug?: string }>();
  const id = Array.isArray(slug) ? slug[0] : slug;
  const item = getGrammarLesson(id);
  const hasLoaded = usePracticeChapterStore((state) => state.hasLoaded);
  const load = usePracticeChapterStore((state) => state.load);
  const completed = usePracticeChapterStore((state) => id ? state.completedGrammar.includes(id) : false);
  const recordAttempt = usePracticeChapterStore((state) => state.recordGrammarAttempt);
  const record = usePracticeChapterStore((state) => id ? state.grammarAttempts[id] : undefined);
  const [answers, setAnswers] = useState<Partial<Record<ExerciseKey, string>>>({});
  const [builtTokens, setBuiltTokens] = useState<number[]>([]);
  const [buildChecked, setBuildChecked] = useState(false);
  const [buildFeedback, setBuildFeedback] = useState<string | null>(null);
  const [result, setResult] = useState<Result | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  useEffect(() => { void load(); }, [load]);

  if (!item) return <ScreenContainer><AppHeader title="Grammar lesson not found" subtitle="Choose a topic from the Japanese Grammar chapter." backFallback="/practice/grammar/index" /></ScreenContainer>;
  const currentLesson = item as NonNullable<typeof item>;
  const lessonIndex = grammarLessons.findIndex((lesson) => lesson.id === currentLesson.id);
  const previous = grammarLessons[lessonIndex - 1];
  const next = grammarLessons[lessonIndex + 1];
  const buildAnswer = builtTokens.map((index) => currentLesson.build.tokens[index]);
  const allExercises = [currentLesson.quiz, currentLesson.fill, currentLesson.translation];

  function setExerciseAnswer(key: ExerciseKey, answer: string) {
    setAnswers((current) => ({ ...current, [key]: answer }));
    setResult(null);
    setMessage(null);
    setBuildChecked(false);
    setBuildFeedback(null);
  }

  function checkBuildAnswer() {
    setBuildChecked(true);
    setBuildFeedback(JSON.stringify(buildAnswer) === JSON.stringify(currentLesson.build.solution)
      ? 'よくできました! Correct'
      : `もう一度 Try again · ${currentLesson.build.solution.join(' ')}`);
  }

  function checkAnswers() {
    const unanswered = (['quiz', 'fill', 'translation'] as const).filter((key) => !answers[key]?.trim());
    if (unanswered.length || builtTokens.length !== currentLesson.build.solution.length) {
      setMessage('Choose an answer for each question and place every word in the sentence.');
      return;
    }
    const checks = {
      quiz: answers.quiz === currentLesson.quiz.answer,
      fill: answers.fill === currentLesson.fill.answer,
      translation: normalizeJapanese(answers.translation ?? '') === normalizeJapanese(currentLesson.translation.answer),
      build: JSON.stringify(buildAnswer) === JSON.stringify(currentLesson.build.solution),
    };
    const mistakes = Object.entries(checks).filter(([, correct]) => !correct).map(([key]) => key);
    const correctCount = Object.values(checks).filter(Boolean).length;
    const score = Math.round((correctCount / 4) * 100);
    setResult({ score, correctCount, mistakes });
    setMessage(correctCount === 4 ? 'Excellent work — all four activities are correct.' : `${correctCount} of 4 correct. Review the answers below and try again.`);
    recordAttempt(currentLesson.id, score, mistakes);
  }

  function resetPractice() {
    setAnswers({});
    setBuiltTokens([]);
    setBuildChecked(false);
    setBuildFeedback(null);
    setResult(null);
    setMessage(null);
  }

  return (
    <ScreenContainer scrollable keyboardAware contentContainerStyle={styles.content}>
      <AppHeader title={currentLesson.title} subtitle={`Lesson ${currentLesson.order} · JLPT N5 · ${currentLesson.group}`} backFallback="/practice/grammar/index" />
      <AppCard style={styles.introCard}>
        <AppText variant="caption" tone={theme.primaryDark}>GRAMMAR POINT</AppText>
        <AppText variant="display" tone={theme.primaryDark}>{currentLesson.point}</AppText>
        <AppText variant="heading3">{currentLesson.purpose}</AppText>
        <AppText variant="bodyMedium" tone={theme.secondaryText}>{currentLesson.explanation}</AppText>
        <View style={[styles.structure, { backgroundColor: theme.surfaceSecondary }]}>
          <AppText variant="caption" tone={theme.primaryDark}>SENTENCE STRUCTURE</AppText>
          <AppText variant="heading3">{currentLesson.structure}</AppText>
        </View>
        {completed ? <AppText variant="bodySmall" tone={theme.success}>Lesson complete · best score {record?.bestScore ?? 0}%</AppText> : null}
        {hasLoaded && record?.attempts ? <AppText variant="caption" tone={theme.secondaryText}>Your saved progress: {record.attempts} attempt{record.attempts === 1 ? '' : 's'} · latest {record.latestScore}% · {record.mistakes.length} review note{record.mistakes.length === 1 ? '' : 's'}</AppText> : null}
        {record?.mistakes.length ? <AppText variant="caption" tone={theme.warning}>Review these activities: {record.mistakes.map((mistake) => ({ quiz: 'multiple choice', fill: 'fill in the blank', translation: 'translation', build: 'sentence building' }[mistake] ?? mistake)).join(' · ')}</AppText> : null}
      </AppCard>

      <View style={styles.section}>
        <AppText variant="heading3">Learn from examples</AppText>
        <AppText variant="bodySmall" tone={theme.secondaryText}>Listen to each sentence, read its Romaji, and notice how the words fit together.</AppText>
        {currentLesson.examples.map((example, index) => <AppCard key={`${currentLesson.id}-example-${index}`} variant="flat" style={styles.exampleCard}>
          <View style={styles.exampleHeader}><AppText variant="caption" tone={theme.primaryDark}>EXAMPLE {index + 1}</AppText><SpeakJapaneseButton text={example.japanese} label={`example ${index + 1}`} /></View>
          <AppText variant="heading3">{example.japanese}</AppText>
          <AppText variant="bodySmall" tone={theme.primaryDark}>{example.romaji}</AppText>
          <AppText variant="bodySmall">{example.meaning}</AppText>
          <View style={[styles.breakdown, { borderTopColor: theme.border }]}>
            <AppText variant="caption" tone={theme.secondaryText}>WORD BY WORD</AppText>
            {example.breakdown.map((part, partIndex) => <AppText key={`${partIndex}-${part}`} variant="caption" tone={theme.secondaryText}>• {part}</AppText>)}
          </View>
        </AppCard>)}
      </View>

      <AppCard variant="flat" style={styles.mistakesCard}>
        <AppText variant="heading3">Common mistakes</AppText>
        {currentLesson.mistakes.map((mistake, index) => <View key={`${currentLesson.id}-mistake-${index}`} style={[styles.mistake, { borderColor: theme.border }]}>
          <AppText variant="caption" tone={theme.error}>WATCH FOR · {mistake.wrong}</AppText>
          <AppText variant="bodySmall" tone={theme.success}>BETTER · {mistake.correction}</AppText>
          <AppText variant="caption" tone={theme.secondaryText}>{mistake.note}</AppText>
        </View>)}
      </AppCard>

      <AppCard style={styles.exerciseCard}>
        <AppText variant="heading3">Build a sentence</AppText>
        <AppText variant="bodySmall" tone={theme.secondaryText}>Tap the pieces in the order you would say them. {currentLesson.build.meaning}</AppText>
        <View style={styles.answerTray}>
          {builtTokens.length ? buildAnswer.map((token, index) => <View key={`${index}-${token}`} style={[styles.selectedToken, { backgroundColor: theme.primarySoft }]}><AppText variant="button" tone={theme.primaryDark}>{token}</AppText></View>) : <AppText variant="caption" tone={theme.secondaryText}>Your sentence will appear here.</AppText>}
        </View>
        <View style={styles.tokenTray}>
          {currentLesson.build.tokens.map((token, index) => <Pressable key={`${token}-${index}`} disabled={builtTokens.includes(index)} accessibilityRole="button" accessibilityState={{ disabled: builtTokens.includes(index) }} onPress={() => { setBuiltTokens((current) => [...current, index]); setResult(null); setMessage(null); setBuildChecked(false); setBuildFeedback(null); }} style={[styles.token, { backgroundColor: theme.surface, borderColor: theme.border }, builtTokens.includes(index) && styles.tokenUsed]}>
            <AppText variant="button" tone={theme.text}>{token}</AppText>
          </Pressable>)}
        </View>
        <AppButton label="Undo last piece" variant="ghost" size="small" disabled={!builtTokens.length} onPress={() => { setBuiltTokens((current) => current.slice(0, -1)); setResult(null); setMessage(null); setBuildChecked(false); setBuildFeedback(null); }} />
        <AppButton label="Check answer" variant="outline" disabled={builtTokens.length !== currentLesson.build.solution.length} onPress={checkBuildAnswer} />
        {buildChecked && buildFeedback ? <AppText variant="bodySmall" tone={JSON.stringify(buildAnswer) === JSON.stringify(currentLesson.build.solution) ? theme.success : theme.error} accessibilityRole="status">{buildFeedback}</AppText> : null}
      </AppCard>

      <AppCard variant="flat" style={styles.quizCard}>
        <AppText variant="heading3">Quick practice</AppText>
        <ExerciseChoices exercise={currentLesson.quiz} selected={answers.quiz} onSelect={(answer) => setExerciseAnswer('quiz', answer)} checked={Boolean(result)} title="1 · Multiple choice" />
        <ExerciseChoices exercise={currentLesson.fill} selected={answers.fill} onSelect={(answer) => setExerciseAnswer('fill', answer)} checked={Boolean(result)} title="2 · Fill in the blank" />
        <View style={styles.exercise}>
          <AppText variant="bodySmall" style={styles.exerciseTitle}>3 · Translate into Japanese</AppText>
          <AppText variant="bodySmall" tone={theme.secondaryText}>{currentLesson.translation.question.replace(/^Choose /u, 'Translate into Japanese: ')}</AppText>
          <AppInput label="Your Japanese sentence" value={answers.translation ?? ''} onChangeText={(answer) => setExerciseAnswer('translation', answer)} placeholder="Type your answer in Japanese" autoCapitalize="none" autoCorrect={false} returnKeyType="done" />
          {result && result.mistakes.includes('translation') ? <AppText variant="caption" tone={theme.error}>Review the correct sentence shown below.</AppText> : null}
        </View>
        {message ? <AppText variant="bodySmall" tone={result ? (result.score >= 60 ? theme.success : theme.warning) : theme.primaryDark} accessibilityRole="status">{message}</AppText> : null}
        {result ? <AppText variant="caption" tone={theme.secondaryText}>Correct answers: {allExercises.map((exercise, index) => `${index + 1}. ${exercise.answer}`).join(' · ')} · Sentence: {currentLesson.build.solution.join(' ')}</AppText> : null}
        <View style={styles.actionRow}>
          <AppButton label={result ? 'Try again' : 'Check my answers'} onPress={result ? resetPractice : checkAnswers} />
        </View>
      </AppCard>

      <AppCard style={styles.speakingCard}>
        <AppText variant="heading3">Speaking practice with Sakura Sensei</AppText>
        <AppText variant="bodySmall" tone={theme.secondaryText}>Sakura’s live AI and microphone feedback are not connected yet. Use the device voice as a model, then say the prompt aloud yourself.</AppText>
        <View style={styles.speakingPrompt}>
          <View style={styles.exampleHeader}><AppText variant="caption" tone={theme.primaryDark}>SAY IT ALOUD</AppText><SpeakJapaneseButton text={currentLesson.examples[0].japanese} label="speaking practice example" /></View>
          <AppText variant="heading3">{currentLesson.examples[0].japanese}</AppText>
          <AppText variant="bodySmall" tone={theme.secondaryText}>{currentLesson.speakingPrompt}</AppText>
        </View>
      </AppCard>

      <View style={styles.navigation}>
        {previous ? <Link href={{ pathname: '/practice/grammar/[slug]', params: { slug: previous.id } }} asChild><AppButton label="Previous lesson" variant="outline" /></Link> : <View style={styles.navPlaceholder} />}
        {next ? <Link href={{ pathname: '/practice/grammar/[slug]', params: { slug: next.id } }} asChild><AppButton label="Next lesson" /></Link> : <Link href="/practice/grammar/index" asChild><AppButton label="Finish chapter" /></Link>}
      </View>
    </ScreenContainer>
  );
}

function ExerciseChoices({ exercise, selected, onSelect, checked, title }: { exercise: { question: string; choices: string[]; answer: string }; selected?: string; onSelect: (answer: string) => void; checked: boolean; title: string }) {
  const theme = useAppTheme();
  return <View style={styles.exercise}>
    <AppText variant="bodySmall" style={styles.exerciseTitle}>{title}</AppText>
    <AppText variant="bodySmall" tone={theme.secondaryText}>{exercise.question}</AppText>
    {exercise.choices.map((choice) => {
      const isSelected = selected === choice;
      const isAnswer = checked && choice === exercise.answer;
      const isWrongSelection = checked && isSelected && !isAnswer;
      return <Pressable key={choice} accessibilityRole="button" accessibilityState={{ selected: isSelected }} onPress={() => onSelect(choice)} style={[styles.choice, { borderColor: isAnswer ? theme.success : isWrongSelection ? theme.error : isSelected ? theme.primary : theme.border, backgroundColor: isAnswer ? theme.successSoft : isSelected ? theme.primarySoft : theme.surface }]}>
        <AppText variant="bodySmall" tone={isWrongSelection ? theme.error : theme.text}>{choice}</AppText>
      </Pressable>;
    })}
  </View>;
}

function normalizeJapanese(value: string) {
  return value.replace(/[\s\u3000。、！？!?.,]/gu, '').trim();
}

const styles = StyleSheet.create({
  content: { gap: Spacing.lg, paddingBottom: Spacing.xxxl },
  introCard: { gap: Spacing.md },
  structure: { gap: Spacing.xs, padding: Spacing.md, borderRadius: BorderRadius.md },
  section: { gap: Spacing.sm },
  exampleCard: { gap: Spacing.sm },
  exampleHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  breakdown: { borderTopWidth: StyleSheet.hairlineWidth, paddingTop: Spacing.sm, gap: Spacing.xs },
  mistakesCard: { gap: Spacing.md },
  mistake: { borderWidth: 1, borderRadius: BorderRadius.md, padding: Spacing.md, gap: Spacing.xs },
  exerciseCard: { gap: Spacing.md },
  answerTray: { minHeight: 56, flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: Spacing.xs, borderWidth: 1, borderColor: '#F0E5E9', borderRadius: BorderRadius.md, padding: Spacing.sm },
  selectedToken: { borderRadius: BorderRadius.sm, paddingHorizontal: Spacing.sm, paddingVertical: Spacing.xs },
  tokenTray: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.xs },
  token: { minHeight: 44, borderWidth: 1, borderRadius: BorderRadius.sm, paddingHorizontal: Spacing.md, justifyContent: 'center' },
  tokenUsed: { opacity: 0.4 },
  quizCard: { gap: Spacing.md },
  exercise: { gap: Spacing.sm, paddingBottom: Spacing.md, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: '#F0E5E9' },
  exerciseTitle: { fontWeight: '700' },
  choice: { minHeight: 46, borderWidth: 1, borderRadius: BorderRadius.sm, paddingHorizontal: Spacing.md, justifyContent: 'center' },
  actionRow: { flexDirection: 'row', gap: Spacing.sm },
  speakingCard: { gap: Spacing.md },
  speakingPrompt: { gap: Spacing.sm, padding: Spacing.md, borderRadius: BorderRadius.md, backgroundColor: '#FFFFFF' },
  navigation: { flexDirection: 'row', gap: Spacing.sm, justifyContent: 'space-between' },
  navPlaceholder: { flex: 1 },
});
