import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { AnimatedEntrance } from '@/components/common/AnimatedEntrance';
import { AppButton, AppCard, AppHeader, AppText, ScreenContainer } from '@/components/common';
import { BorderRadius, Spacing } from '@/constants/theme';
import {
  createMicroLessonQuiz,
  getMicroLesson,
  hiraganaMicroLessons,
  katakanaMicroLessons,
  type MicroQuizQuestion,
} from '@/features/kana/micro-lessons';
import { isKanaScript } from '@/features/kana/kana-data';
import { SpeakJapaneseButton } from '@/features/kana/components/SpeakJapaneseButton';
import { KanaExerciseFrame } from '@/features/kana/components/KanaExerciseFrame';
import { useKanaProgressStore } from '@/store/kana-progress-store';
import { useAppTheme } from '@/theme';

type AnswerReview = { question: MicroQuizQuestion; selected: string; correct: boolean };
type QuizResult = { score: number; correct: number; answers: AnswerReview[] };

export default function KanaMicroLessonScreen() {
  const theme = useAppTheme();
  const { script: rawScript, unitId: rawUnitId } = useLocalSearchParams<{ script: string; unitId: string }>();
  const script = Array.isArray(rawScript) ? rawScript[0] : rawScript;
  const unitId = Array.isArray(rawUnitId) ? rawUnitId[0] : rawUnitId;
  const unit = script && unitId && isKanaScript(script) ? getMicroLesson(script, unitId) : undefined;
  const hasLoaded = useKanaProgressStore((state) => state.hasLoaded);
  const load = useKanaProgressStore((state) => state.load);
  const progress = useKanaProgressStore((state) => state.progress);
  const recordUnitQuiz = useKanaProgressStore((state) => state.recordUnitQuiz);
  const attempts = useKanaProgressStore((state) => unit
    ? state.progress[unit.script].unitProgress[unit.id]?.attempts ?? 0
    : 0);
  const questions = useMemo(() => unit ? createMicroLessonQuiz(unit, attempts) : [], [attempts, unit]);
  const [phase, setPhase] = useState<'learn' | 'quiz' | 'result'>('learn');
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [answerReviews, setAnswerReviews] = useState<AnswerReview[]>([]);
  const [result, setResult] = useState<QuizResult | null>(null);
  const [matchedPairs, setMatchedPairs] = useState<number[]>([]);
  const [selectedKanaPair, setSelectedKanaPair] = useState<number | null>(null);
  const [selectedMeaningPair, setSelectedMeaningPair] = useState<number | null>(null);
  const [pairMessage, setPairMessage] = useState<string | null>(null);

  useEffect(() => { void load(); }, [load]);

  if (!unit) {
    return (
      <ScreenContainer>
        <AppHeader title="Lesson not found" subtitle="Choose a Hiragana unit from your learning path." backFallback="/(tabs)/lessons" />
      </ScreenContainer>
    );
  }
  const activeUnit = unit;
  const scriptLessons = activeUnit.script === 'hiragana' ? hiraganaMicroLessons : katakanaMicroLessons;

  if (!hasLoaded) {
    return <ScreenContainer><AppText tone={theme.secondaryText}>Restoring your learning progress…</AppText></ScreenContainer>;
  }

  const unitProgress = progress[unit.script].unitProgress[unit.id];
  const priorUnit = unit.order > 1 ? scriptLessons[unit.order - 2] : undefined;
  const trackUnlocked = activeUnit.script === 'hiragana' || progress.hiragana.quizPassed;
  const unlocked = trackUnlocked && (!priorUnit || unitProgress?.completed === true || progress[activeUnit.script].unitProgress[priorUnit.id]?.completed === true);
  if (!unlocked) {
    return (
      <ScreenContainer scrollable contentContainerStyle={styles.content}>
        <AppHeader title="This unit is locked" subtitle={activeUnit.script === 'katakana' && !progress.hiragana.quizPassed ? 'Complete the Hiragana path to open Katakana units.' : `Pass the previous ${activeUnit.script === 'hiragana' ? 'Hiragana' : 'Katakana'} quiz to continue.`} backFallback="/(tabs)/lessons" />
      </ScreenContainer>
    );
  }

  const currentQuestion = questions[questionIndex];
  const totalUnits = scriptLessons.length;

  function beginQuiz() {
    setQuestionIndex(0);
    setSelected(null);
    setCorrectCount(0);
    setAnswerReviews([]);
    setResult(null);
    setMatchedPairs([]);
    setSelectedKanaPair(null);
    setSelectedMeaningPair(null);
    setPairMessage(null);
    setPhase('quiz');
  }

  function chooseAnswer(option: string) {
    if (selected === null) setSelected(option);
  }

  function matchPair(kanaIndex: number, meaningIndex: number) {
    if (kanaIndex === meaningIndex) {
      const next = [...matchedPairs, kanaIndex];
      setMatchedPairs(next);
      setPairMessage(null);
      if (next.length === activeUnit.characters.length) setSelected(currentQuestion?.answer ?? null);
    } else {
      setPairMessage('Those tiles do not match yet. Try another pair.');
    }
    setSelectedKanaPair(null);
    setSelectedMeaningPair(null);
  }

  function selectKanaPair(index: number) {
    if (matchedPairs.includes(index)) return;
    if (selectedMeaningPair !== null) matchPair(index, selectedMeaningPair);
    else setSelectedKanaPair(index);
  }

  function selectMeaningPair(index: number) {
    if (matchedPairs.includes(index)) return;
    if (selectedKanaPair !== null) matchPair(selectedKanaPair, index);
    else setSelectedMeaningPair(index);
  }

  function continueQuiz() {
    if (!currentQuestion || selected === null) return;
    const correct = selected === currentQuestion.answer;
    const review = { question: currentQuestion, selected, correct };
    const nextCorrect = correctCount + (correct ? 1 : 0);
    const nextReviews = [...answerReviews, review];
    if (questionIndex === questions.length - 1) {
      const score = Math.round((nextCorrect / questions.length) * 100);
      recordUnitQuiz(activeUnit.script, activeUnit.id, nextCorrect, questions.length);
      setCorrectCount(nextCorrect);
      setAnswerReviews(nextReviews);
      setResult({ score, correct: nextCorrect, answers: nextReviews });
      setPhase('result');
      return;
    }
    setCorrectCount(nextCorrect);
    setAnswerReviews(nextReviews);
    setQuestionIndex((index) => index + 1);
    setSelected(null);
  }

  function continueToNextUnit() {
    const nextUnit = scriptLessons[activeUnit.order];
    if (!result || result.score < 80) return;
    if (!nextUnit) {
      router.replace('/(tabs)/lessons');
      return;
    }
    router.replace({ pathname: '/kana/[script]/lesson', params: { script: activeUnit.script, unitId: nextUnit.id } });
  }

  if (phase === 'result' && result) {
    const passed = result.score >= 80;
    return (
      <ScreenContainer scrollable contentContainerStyle={styles.content}>
        <View style={[styles.resultMark, { backgroundColor: passed ? theme.successSoft : theme.primarySoft }]}><AppText variant="display" tone={passed ? theme.success : theme.primaryDark} accessibilityLabel={passed ? 'Lesson complete' : 'Review needed'}>{passed ? '✓' : '↻'}</AppText></View>
        <AnimatedEntrance>
          <AppCard style={styles.resultCard}>
            <AppText variant="heading2" tone={passed ? theme.success : theme.primaryDark}>{passed ? 'Lesson complete' : 'もう一度 · Try again'}</AppText>
            <AppText variant="bodyLarge">{unit.title}</AppText>
            <AppText variant="bodyMedium" tone={theme.secondaryText}>{result.correct} of {questions.length} correct · {result.score}%</AppText>
            <AppText variant="bodySmall" tone={theme.secondaryText}>
              {passed ? 'Great work. You can review this unit whenever you like.' : 'Score 80% or higher to complete this unit and unlock the next one.'}
            </AppText>
          </AppCard>
        </AnimatedEntrance>
        <AppText variant="heading3">Answer review</AppText>
        {result.answers.map((answer, index) => (
          <AppCard key={answer.question.id} variant="flat" style={styles.reviewCard}>
            <View style={styles.reviewTitle}>
              <AppText variant="caption" tone={answer.correct ? theme.success : theme.error}>QUESTION {index + 1} · {answer.correct ? 'CORRECT' : 'REVIEW'}</AppText>
              {answer.question.type === 'listening' ? <SpeakJapaneseButton text={answer.question.promptText} label={answer.question.promptText} /> : null}
            </View>
            <AppText variant="subheading">{answer.question.promptText}</AppText>
            <AppText variant="bodySmall" tone={answer.correct ? theme.success : theme.error}>
              Your answer: {answer.selected} · Correct answer: {answer.question.answer}
            </AppText>
            <AppText variant="caption" tone={theme.secondaryText}>{answer.question.explanation}</AppText>
          </AppCard>
        ))}
        <View style={styles.actionGroup}>
          {passed ? (
            <AppButton label={unit.order < totalUnits ? 'Continue to next unit' : `Finish ${unit.script === 'hiragana' ? 'Hiragana' : 'Katakana'} path`} onPress={continueToNextUnit} />
          ) : (
            <AppButton label="Retry this quiz" onPress={beginQuiz} />
          )}
        </View>
      </ScreenContainer>
    );
  }

  if (phase === 'quiz' && currentQuestion) {
    const selectedIsCorrect = selected === currentQuestion.answer;
    const matchItems = activeUnit.characters;
    const romanization = matchItems.find((character) => character.example.text === currentQuestion.promptText)?.example.romaji;
    return (
      <KanaExerciseFrame title={`${unit.title} · ${unit.script}`} question={questionIndex + 1} total={questions.length} actionLabel={questionIndex === questions.length - 1 ? 'See lesson summary' : 'Continue'} actionDisabled={selected === null} onAction={continueQuiz}>
        <AnimatedEntrance key={currentQuestion.id}>
          <AppCard style={styles.questionCard}>
            <AppText variant="caption" tone={theme.primaryDark}>{currentQuestion.type === 'word-meaning' ? 'MATCH THE PAIRS' : questionLabel(currentQuestion.type)}</AppText>
            <AppText variant="bodyMedium">{currentQuestion.type === 'word-meaning' ? 'Match each Japanese word with its English meaning.' : currentQuestion.prompt}</AppText>
            <View style={styles.questionPrompt}>
              {currentQuestion.type !== 'word-meaning' ? <View style={styles.wordPrompt}>
                <AppText variant={currentQuestion.type === 'word-reading' ? 'heading2' : 'display'} tone={theme.text} style={styles.promptText}>{currentQuestion.type === 'listening' ? '…' : currentQuestion.promptText}</AppText>
                {romanization ? <AppText variant="bodySmall" tone={theme.secondaryText}>{romanization}</AppText> : null}
              </View> : null}
              {currentQuestion.type === 'listening' ? (
                <SpeakJapaneseButton text={currentQuestion.promptText} label="quiz sound" />
              ) : null}
            </View>
            {currentQuestion.type === 'word-meaning' ? <View style={styles.matchBoard}>
              <View style={styles.matchColumn}>
                <AppText variant="caption" tone={theme.secondaryText} style={styles.matchLabel}>JAPANESE</AppText>
                {matchItems.map((item, index) => <Pressable key={`j-${item.example.text}`} accessibilityRole="button" accessibilityState={{ selected: selectedKanaPair === index, disabled: matchedPairs.includes(index) }} disabled={matchedPairs.includes(index)} onPress={() => selectKanaPair(index)} style={[styles.matchTile, { backgroundColor: selectedKanaPair === index ? theme.primarySoft : theme.surfaceSecondary, borderColor: selectedKanaPair === index ? theme.primary : theme.border, opacity: matchedPairs.includes(index) ? 0.3 : 1 }]}>
                  <AppText variant="heading3" tone={theme.primaryDark}>{item.example.text}</AppText>
                  <AppText variant="caption" tone={theme.secondaryText}>{item.example.romaji}</AppText>
                </Pressable>)}
              </View>
              <View style={styles.matchColumn}>
                <AppText variant="caption" tone={theme.secondaryText} style={styles.matchLabel}>ENGLISH</AppText>
                {matchItems.map((item, index) => <Pressable key={`e-${item.example.meaning}`} accessibilityRole="button" accessibilityState={{ selected: selectedMeaningPair === index, disabled: matchedPairs.includes(index) }} disabled={matchedPairs.includes(index)} onPress={() => selectMeaningPair(index)} style={[styles.matchTile, { backgroundColor: selectedMeaningPair === index ? theme.primarySoft : theme.surfaceSecondary, borderColor: selectedMeaningPair === index ? theme.primary : theme.border, opacity: matchedPairs.includes(index) ? 0.3 : 1 }]}>
                  <AppText variant="bodySmall" tone={theme.text}>{item.example.meaning}</AppText>
                </Pressable>)}
              </View>
              {pairMessage ? <AppText variant="caption" tone={theme.error} accessibilityRole="status">{pairMessage}</AppText> : null}
            </View> : <View style={styles.options}>
              {currentQuestion.choices.map((choice) => {
                const isAnswer = choice === currentQuestion.answer;
                const isSelected = choice === selected;
                return (
                  <Pressable
                    key={`${currentQuestion.id}-${choice}`}
                    accessibilityRole="button"
                    accessibilityState={{ selected: isSelected, disabled: selected !== null }}
                    disabled={selected !== null}
                    onPress={() => chooseAnswer(choice)}
                    style={({ pressed }) => [
                      styles.option,
                      { borderColor: selected !== null && isAnswer ? theme.success : isSelected ? theme.primary : theme.border },
                      isSelected && { backgroundColor: selectedIsCorrect ? theme.successSoft : theme.primarySoft },
                      pressed && styles.pressed,
                    ]}>
                    <AppText variant="subheading" style={styles.optionText}>{choice}</AppText>
                  </Pressable>
                );
              })}
            </View>}
            {selected !== null ? (
              <View style={[styles.feedback, { backgroundColor: selectedIsCorrect ? theme.successSoft : theme.surfaceSecondary }]}>
                <AppText variant="bodySmall" tone={selectedIsCorrect ? theme.success : theme.error} accessibilityRole="alert">
                  {selectedIsCorrect ? 'よくできました! Correct' : `もう一度 Try again · The answer is ${currentQuestion.answer}.`}
                </AppText>
                <AppText variant="caption" tone={theme.secondaryText}>{currentQuestion.explanation}</AppText>
              </View>
            ) : null}
          </AppCard>
        </AnimatedEntrance>
      </KanaExerciseFrame>
    );
  }

  const passedCount = scriptLessons.filter((lesson) => progress[activeUnit.script].unitProgress[lesson.id]?.completed).length;
  return (
    <ScreenContainer scrollable contentContainerStyle={styles.content}>
      <AnimatedEntrance>
        <AppHeader title={`Unit ${unit.order} of ${totalUnits}`} subtitle={`${unit.title} · ${unit.characters.length} ${unit.characters.length === 1 ? 'character' : 'characters'}`} backFallback={{ pathname: '/kana/[script]', params: { script: unit.script } }} />
      </AnimatedEntrance>
      <View style={styles.progressArea}>
        <View style={[styles.progressTrack, { backgroundColor: theme.surfaceSecondary }]}>
          <View style={[styles.progressFill, { backgroundColor: theme.primary, width: `${passedCount / totalUnits * 100}%` }]} />
        </View>
        <AppText variant="caption" tone={theme.secondaryText}>{passedCount} OF {totalUnits} UNITS COMPLETE</AppText>
      </View>
      <AppCard variant="flat" style={styles.tipCard}>
        <AppText variant="bodySmall" tone={theme.secondaryText}>Look at each character, say its sound, then listen to the Japanese pronunciation. The example word helps the sound stick.</AppText>
      </AppCard>
      {unit.characters.map((item, index) => (
        <AnimatedEntrance key={item.character} delay={index * 50}>
          <AppCard style={styles.characterCard}>
            <View style={styles.characterHeading}>
              <View style={[styles.glyphBox, { backgroundColor: theme.primarySoft }]}>
                <AppText variant="display" tone={theme.primaryDark} style={styles.characterGlyph}>{item.character}</AppText>
              </View>
              <View style={styles.characterCopy}>
                <AppText variant="heading2">{item.romaji}</AppText>
                <AppText variant="caption" tone={theme.secondaryText}>{item.pronunciationHint}</AppText>
              </View>
              <SpeakJapaneseButton text={item.character} label={item.character} />
            </View>
            <View style={[styles.exampleBox, { backgroundColor: theme.surfaceSecondary }]}>
              <View style={styles.exampleCopy}>
                <AppText variant="caption" tone={theme.primaryDark}>EXAMPLE WORD</AppText>
                <AppText variant="heading3">{item.example.text}</AppText>
                <AppText variant="caption" tone={theme.secondaryText}>{item.example.romaji} · {item.example.meaning}</AppText>
              </View>
              <SpeakJapaneseButton text={item.example.text} label={item.example.text} />
            </View>
          </AppCard>
        </AnimatedEntrance>
      ))}
      <AppCard style={styles.quizStartCard}>
        <AppText variant="heading3">Ready for a quick check?</AppText>
        <AppText variant="bodySmall" tone={theme.secondaryText}>Five questions: identify a character, listen, match romaji, and review a word.</AppText>
        <AppButton label={unitProgress?.completed ? 'Review unit quiz' : 'Start unit quiz'} onPress={beginQuiz} />
        {unitProgress && unitProgress.attempts > 0 ? (
          <AppText variant="caption" tone={theme.secondaryText}>
            Best score {unitProgress.bestScore}% · {unitProgress.attempts} {unitProgress.attempts === 1 ? 'attempt' : 'attempts'}
          </AppText>
        ) : null}
      </AppCard>
    </ScreenContainer>
  );
}

function questionLabel(type: MicroQuizQuestion['type']) {
  switch (type) {
    case 'character': return 'CHARACTER IDENTIFICATION';
    case 'listening': return 'LISTENING';
    case 'romaji-match': return 'ROMAJI MATCH';
    case 'word-meaning': return 'WORD MEANING';
    case 'word-reading': return 'READING IN CONTEXT';
  }
}

const styles = StyleSheet.create({
  content: { paddingVertical: Spacing.lg, gap: Spacing.md },
  progressArea: { gap: Spacing.xs },
  progressTrack: { height: 8, borderRadius: 4, overflow: 'hidden' },
  progressFill: { height: '100%', borderRadius: 4 },
  tipCard: { padding: Spacing.md },
  characterCard: { gap: Spacing.md },
  characterHeading: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
  glyphBox: { width: 72, height: 72, borderRadius: BorderRadius.lg, alignItems: 'center', justifyContent: 'center' },
  characterGlyph: { fontSize: 42, lineHeight: 54 },
  characterCopy: { flex: 1, gap: Spacing.xxs },
  exampleBox: { minHeight: 72, padding: Spacing.sm, borderRadius: BorderRadius.md, flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  exampleCopy: { flex: 1, gap: 2 },
  quizStartCard: { gap: Spacing.sm, marginTop: Spacing.xs },
  questionCard: { gap: Spacing.md },
  questionPrompt: { minHeight: 80, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: Spacing.md },
  promptText: { textAlign: 'center', flexShrink: 1 },
  wordPrompt: { alignItems: 'center', gap: Spacing.xxs },
  options: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm },
  option: { width: '48%', minHeight: 64, flexGrow: 1, paddingHorizontal: Spacing.xs, borderWidth: 1, borderRadius: BorderRadius.md, alignItems: 'center', justifyContent: 'center' },
  optionText: { textAlign: 'center' },
  pressed: { opacity: 0.8 },
  feedback: { padding: Spacing.md, borderRadius: BorderRadius.md, gap: Spacing.xs },
  resultCard: { gap: Spacing.sm, alignItems: 'stretch', paddingVertical: Spacing.xl },
  reviewCard: { gap: Spacing.xs },
  reviewTitle: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: Spacing.sm },
  actionGroup: { gap: Spacing.sm, marginTop: Spacing.sm },
  matchBoard: { gap: Spacing.md },
  matchColumn: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'stretch', gap: Spacing.xs },
  matchLabel: { width: '100%', fontWeight: '700' },
  matchTile: { width: '48%', minHeight: 54, borderWidth: 1, borderRadius: BorderRadius.md, alignItems: 'center', justifyContent: 'center', padding: Spacing.xs },
  resultMark: { width: 76, height: 76, borderRadius: BorderRadius.pill, alignItems: 'center', justifyContent: 'center', alignSelf: 'center' },
});
