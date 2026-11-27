import { Link, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { AnswerFeedback, AppButton, AppCard, AppHeader, AppText, SakuraBloom, ScreenContainer } from '@/components/common';
import { AnimatedEntrance } from '@/components/common/AnimatedEntrance';
import { Spacing } from '@/constants/theme';
import { createKanaQuiz, isKanaScript, kanaCharts } from '@/features/kana/kana-data';
import { KANA_PASS_SCORE, useKanaProgressStore } from '@/store/kana-progress-store';
import { useAppTheme } from '@/theme';

export default function KanaQuizScreen() {
  const theme = useAppTheme();
  const { script: rawScript } = useLocalSearchParams<{ script: string }>();
  const script = isKanaScript(rawScript) ? rawScript : null;
  const hasLoaded = useKanaProgressStore((state) => state.hasLoaded);
  const load = useKanaProgressStore((state) => state.load);
  const progress = useKanaProgressStore((state) => state.progress);
  const recordQuiz = useKanaProgressStore((state) => state.recordQuiz);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [resultPercent, setResultPercent] = useState<number | null>(null);

  useEffect(() => {
    void load();
  }, [load]);

  const canTakeQuiz = script !== null
    && progress[script].chartCompleted
    && (script === 'hiragana' || progress.hiragana.quizPassed);

  if (!script) {
    return <ScreenContainer><AppHeader title="Quiz not found" subtitle="Choose a kana quiz from your learning map." /></ScreenContainer>;
  }
  const quizScript = script;
  if (!hasLoaded) {
    return <ScreenContainer><AppText tone={theme.secondaryText}>Restoring your learning path…</AppText></ScreenContainer>;
  }
  if (!canTakeQuiz) {
    return (
      <ScreenContainer scrollable contentContainerStyle={styles.content}>
        <AppHeader title="Quiz is locked" subtitle={script === 'katakana' && !progress.hiragana.quizPassed ? 'Complete the Hiragana learning path first.' : 'Review the chart first to unlock its quiz.'} />
        <Link href={{ pathname: '/kana/[script]', params: { script } }} asChild>
          <AppButton label={`Open ${kanaCharts[script].title} chart`} />
        </Link>
        <Link href="/(tabs)/lessons" asChild><AppButton label="Back to the kana map" variant="ghost" /></Link>
      </ScreenContainer>
    );
  }

  const scriptTitle = kanaCharts[script].title;
  const questions = createKanaQuiz(script, progress[script].attempts * 11);
  const currentQuestion = questions[questionIndex];

  function retry() {
    setQuestionIndex(0);
    setCorrectCount(0);
    setSelectedOption(null);
    setResultPercent(null);
  }

  function goNext() {
    if (!currentQuestion || selectedOption === null) return;
    const nextCorrectCount = correctCount + (selectedOption === currentQuestion.answerIndex ? 1 : 0);
    if (questionIndex === questions.length - 1) {
      const score = Math.round((nextCorrectCount / questions.length) * 100);
      recordQuiz(quizScript, score);
      setCorrectCount(nextCorrectCount);
      setResultPercent(score);
      return;
    }
    setCorrectCount(nextCorrectCount);
    setQuestionIndex((index) => index + 1);
    setSelectedOption(null);
  }

  if (resultPercent !== null) {
    const passed = resultPercent >= KANA_PASS_SCORE;
    return (
      <ScreenContainer scrollable contentContainerStyle={styles.content}>
        <AnimatedEntrance>
          <AppCard style={[styles.resultCard, { backgroundColor: passed ? theme.successSoft : theme.surface }]}>
            <AppText variant="display" tone={passed ? theme.success : theme.primaryDark}>{passed ? '🌸' : 'もう一度'}</AppText>
            {passed ? <View style={styles.celebration}><SakuraBloom style={styles.bloom} /><AppText variant="bodyMedium" tone={theme.success}>Your practice is taking root.</AppText></View> : null}
            <AppText variant="heading2" tone={passed ? theme.success : theme.text}>{passed ? 'Great work!' : 'Let’s try once more'}</AppText>
            <AppText variant="bodyMedium" tone={theme.secondaryText}>
              {correctCount} of {questions.length} correct · {resultPercent}%
            </AppText>
            <AppText variant="bodySmall" tone={theme.secondaryText}>
              {passed
                ? `You passed ${scriptTitle}. The next stop on your kana map is unlocked.`
                : `Score ${KANA_PASS_SCORE}% or higher to unlock the next stop. Review the chart and try again.`}
            </AppText>
            <AppButton label="Try another quiz" variant="outline" onPress={retry} />
            <Link href="/(tabs)/lessons" asChild><AppButton label="Return to the learning map" /></Link>
          </AppCard>
        </AnimatedEntrance>
      </ScreenContainer>
    );
  }

  if (!currentQuestion) {
    return <ScreenContainer><AppText tone={theme.secondaryText}>Preparing your quiz…</AppText></ScreenContainer>;
  }

  const selectedIsCorrect = selectedOption === currentQuestion.answerIndex;
  return (
    <ScreenContainer scrollable contentContainerStyle={styles.content}>
      <AnimatedEntrance>
        <Link href="/(tabs)/lessons" asChild><AppButton label="Kana learning map" variant="ghost" size="small" /></Link>
      </AnimatedEntrance>
      <AnimatedEntrance delay={45}>
        <AppHeader title={`${scriptTitle} quiz`} subtitle="Take your time. Choose the sound for each character." />
      </AnimatedEntrance>

      <View style={styles.progressArea}>
        <View style={[styles.progressTrack, { backgroundColor: theme.surfaceSecondary }]}>
          <View style={[styles.progressFill, { backgroundColor: theme.primary, width: `${((questionIndex + (selectedOption === null ? 0 : 1)) / questions.length) * 100}%` }]} />
        </View>
        <AppText variant="caption" tone={theme.secondaryText}>QUESTION {questionIndex + 1} OF {questions.length} · {correctCount} CORRECT SO FAR</AppText>
      </View>

      <AnimatedEntrance key={currentQuestion.id} delay={50}>
        <AppCard style={styles.questionCard}>
          <AppText variant="caption" tone={theme.primaryDark}>WHAT SOUND DOES THIS MAKE?</AppText>
          <AppText variant="display" style={styles.promptCharacter}>{currentQuestion.character}</AppText>
          <View style={styles.options}>
            {currentQuestion.options.map((option, index) => {
              const isAnswer = index === currentQuestion.answerIndex;
              const isSelected = index === selectedOption;
              return (
                <Pressable
                  key={`${currentQuestion.id}-${option}`}
                  accessibilityRole="button"
                  accessibilityState={{ selected: isSelected, disabled: selectedOption !== null }}
                  disabled={selectedOption !== null}
                  onPress={() => setSelectedOption(index)}
                  style={[
                    styles.option,
                    { borderColor: selectedOption !== null && isAnswer ? theme.success : isSelected ? theme.error : theme.border },
                    isSelected && { backgroundColor: selectedIsCorrect ? theme.successSoft : theme.primarySoft },
                  ]}>
                  <AppText variant="subheading">{option}</AppText>
                </Pressable>
              );
            })}
          </View>
          {selectedOption !== null ? <AnswerFeedback
            key={`${currentQuestion.id}-${selectedOption}`}
            correct={selectedIsCorrect}
            message={selectedIsCorrect ? 'That’s right. Nice reading.' : `Not quite. ${currentQuestion.character} is ${currentQuestion.options[currentQuestion.answerIndex]}.`}
          /> : null}
          {selectedOption !== null ? (
            <AppButton label={questionIndex === questions.length - 1 ? 'See my result' : 'Next question'} onPress={goNext} />
          ) : null}
        </AppCard>
      </AnimatedEntrance>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: { paddingVertical: Spacing.xl, gap: Spacing.lg, justifyContent: 'center' },
  progressArea: { gap: Spacing.xs },
  progressTrack: { height: 8, borderRadius: 4, overflow: 'hidden' },
  progressFill: { height: '100%', borderRadius: 4 },
  questionCard: { gap: Spacing.lg, alignItems: 'stretch' },
  promptCharacter: { fontSize: 76, lineHeight: 96, textAlign: 'center', color: '#49343D' },
  options: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm },
  option: { minWidth: '46%', minHeight: 56, flexGrow: 1, borderWidth: 1, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  resultCard: { gap: Spacing.md, alignItems: 'stretch', paddingVertical: Spacing.xl },
  celebration: { flexDirection: 'row', alignItems: 'center', gap: Spacing.xs, justifyContent: 'center' },
  bloom: { fontSize: 26, lineHeight: 30 },
});
