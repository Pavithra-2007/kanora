import { Platform } from 'react-native';
import * as SecureStore from 'expo-secure-store';
import { create } from 'zustand';

import { hiraganaMicroLessons, katakanaMicroLessons } from '@/features/kana/micro-lessons';
import type { KanaScript } from '@/features/kana/kana-data';

const STORAGE_KEY = 'kanora.kana-progress';
const PASS_SCORE = 80;

export type KanaTrackProgress = {
  chartCompleted: boolean;
  quizPassed: boolean;
  bestScore: number;
  attempts: number;
  unitProgress: Record<string, KanaUnitProgress>;
};

export type KanaUnitProgress = {
  completed: boolean;
  attempts: number;
  bestScore: number;
  lastScore: number;
  correctAnswers: number;
  incorrectAnswers: number;
  completedAt?: string;
};

type KanaProgress = Record<KanaScript, KanaTrackProgress>;

const emptyUnitProgress = (): KanaUnitProgress => ({
  completed: false,
  attempts: 0,
  bestScore: 0,
  lastScore: 0,
  correctAnswers: 0,
  incorrectAnswers: 0,
});

const initialProgress: KanaProgress = {
  hiragana: {
    chartCompleted: false,
    quizPassed: false,
    bestScore: 0,
    attempts: 0,
    unitProgress: Object.fromEntries(hiraganaMicroLessons.map((unit) => [unit.id, emptyUnitProgress()])),
  },
  katakana: {
    chartCompleted: false,
    quizPassed: false,
    bestScore: 0,
    attempts: 0,
    unitProgress: Object.fromEntries(katakanaMicroLessons.map((unit) => [unit.id, emptyUnitProgress()])),
  },
};

async function readProgress(): Promise<KanaProgress> {
  try {
    const stored = Platform.OS === 'web'
      ? (typeof localStorage === 'undefined' ? null : localStorage.getItem(STORAGE_KEY))
      : await SecureStore.getItemAsync(STORAGE_KEY);
    if (!stored) return initialProgress;

    const value = JSON.parse(stored) as Partial<KanaProgress>;
    const sanitize = (script: KanaScript): KanaTrackProgress => {
      const saved = value[script];
      const unitProgress = (saved as KanaTrackProgress | undefined)?.unitProgress ?? {};
      return {
        ...initialProgress[script],
        ...saved,
        unitProgress: {
          ...initialProgress[script].unitProgress,
          ...unitProgress,
        },
      };
    };
    return { hiragana: sanitize('hiragana'), katakana: sanitize('katakana') };
  } catch {
    return initialProgress;
  }
}

async function writeProgress(progress: KanaProgress) {
  const serialized = JSON.stringify(progress);
  if (Platform.OS === 'web') {
    if (typeof localStorage !== 'undefined') localStorage.setItem(STORAGE_KEY, serialized);
    return;
  }
  await SecureStore.setItemAsync(STORAGE_KEY, serialized);
}

type KanaProgressState = {
  progress: KanaProgress;
  hasLoaded: boolean;
  isLoading: boolean;
  load: () => Promise<void>;
  markChartCompleted: (script: KanaScript) => void;
  recordQuiz: (script: KanaScript, scorePercent: number) => void;
  recordUnitQuiz: (script: KanaScript, unitId: string, correctAnswers: number, totalQuestions: number) => void;
};

export const KANA_PASS_SCORE = PASS_SCORE;

export const useKanaProgressStore = create<KanaProgressState>((set, get) => ({
  progress: initialProgress,
  hasLoaded: false,
  isLoading: false,
  load: async () => {
    if (get().hasLoaded || get().isLoading) return;
    set({ isLoading: true });
    const progress = await readProgress();
    set({ progress, hasLoaded: true, isLoading: false });
  },
  markChartCompleted: (script) => {
    const next = {
      ...get().progress,
      [script]: { ...get().progress[script], chartCompleted: true },
    };
    set({ progress: next });
    void writeProgress(next).catch(() => undefined);
  },
  recordQuiz: (script, scorePercent) => {
    const previous = get().progress[script];
    const next = {
      ...get().progress,
      [script]: {
        ...previous,
        quizPassed: previous.quizPassed || scorePercent >= PASS_SCORE,
        bestScore: Math.max(previous.bestScore, scorePercent),
        attempts: previous.attempts + 1,
      },
    };
    set({ progress: next });
    void writeProgress(next).catch(() => undefined);
  },
  recordUnitQuiz: (script, unitId, correctAnswers, totalQuestions) => {
    const previous = get().progress[script];
    const oldUnit = previous.unitProgress[unitId] ?? emptyUnitProgress();
    const safeTotal = Math.max(1, totalQuestions);
    const correct = Math.max(0, Math.min(safeTotal, correctAnswers));
    const score = Math.round((correct / safeTotal) * 100);
    const unitProgress = {
      ...previous.unitProgress,
      [unitId]: {
        completed: oldUnit.completed || score >= PASS_SCORE,
        attempts: oldUnit.attempts + 1,
        bestScore: Math.max(oldUnit.bestScore, score),
        lastScore: score,
        correctAnswers: oldUnit.correctAnswers + correct,
        incorrectAnswers: oldUnit.incorrectAnswers + safeTotal - correct,
        completedAt: oldUnit.completedAt ?? (score >= PASS_SCORE ? new Date().toISOString() : undefined),
      },
    };
    const lessons = script === 'hiragana' ? hiraganaMicroLessons : katakanaMicroLessons;
    const allScriptUnitsComplete = lessons.every((unit) => unitProgress[unit.id]?.completed);
    const next = {
      ...get().progress,
      [script]: {
        ...previous,
        unitProgress,
        attempts: previous.attempts + 1,
        bestScore: Math.max(previous.bestScore, score),
        chartCompleted: previous.chartCompleted || allScriptUnitsComplete,
        quizPassed: previous.quizPassed || allScriptUnitsComplete,
      },
    };
    set({ progress: next });
    void writeProgress(next).catch(() => undefined);
  },
}));
