import { Platform } from 'react-native';
import * as SecureStore from 'expo-secure-store';
import { create } from 'zustand';

export type JlptLevel = 'N5' | 'N4' | 'N3' | 'N2' | 'N1';
export type LearningPreferences = {
  jlptGoal: JlptLevel | null;
  dailyUnitGoal: number;
  weeklyUnitGoal: number;
};

const STORAGE_KEY = 'kanora.learning-preferences';
const defaults: LearningPreferences = { jlptGoal: null, dailyUnitGoal: 1, weeklyUnitGoal: 5 };

function isJlptLevel(value: unknown): value is JlptLevel {
  return value === 'N5' || value === 'N4' || value === 'N3' || value === 'N2' || value === 'N1';
}

async function readPreferences(): Promise<LearningPreferences> {
  try {
    const stored = Platform.OS === 'web'
      ? (typeof localStorage === 'undefined' ? null : localStorage.getItem(STORAGE_KEY))
      : await SecureStore.getItemAsync(STORAGE_KEY);
    if (!stored) return defaults;
    const value = JSON.parse(stored) as Partial<LearningPreferences>;
    return {
      jlptGoal: isJlptLevel(value.jlptGoal) ? value.jlptGoal : null,
      dailyUnitGoal: Number.isInteger(value.dailyUnitGoal) ? Math.max(1, Math.min(10, value.dailyUnitGoal!)) : defaults.dailyUnitGoal,
      weeklyUnitGoal: Number.isInteger(value.weeklyUnitGoal) ? Math.max(1, Math.min(70, value.weeklyUnitGoal!)) : defaults.weeklyUnitGoal,
    };
  } catch {
    return defaults;
  }
}

async function writePreferences(preferences: LearningPreferences) {
  const value = JSON.stringify(preferences);
  if (Platform.OS === 'web') {
    if (typeof localStorage !== 'undefined') localStorage.setItem(STORAGE_KEY, value);
    return;
  }
  await SecureStore.setItemAsync(STORAGE_KEY, value);
}

type LearningPreferencesState = LearningPreferences & {
  hasLoaded: boolean;
  isLoading: boolean;
  load: () => Promise<void>;
  setJlptGoal: (level: JlptLevel) => void;
  setDailyUnitGoal: (goal: number) => void;
  setWeeklyUnitGoal: (goal: number) => void;
};

export const useLearningPreferencesStore = create<LearningPreferencesState>((set, get) => ({
  ...defaults,
  hasLoaded: false,
  isLoading: false,
  load: async () => {
    if (get().hasLoaded || get().isLoading) return;
    set({ isLoading: true });
    const preferences = await readPreferences();
    set({ ...preferences, hasLoaded: true, isLoading: false });
  },
  setJlptGoal: (jlptGoal) => {
    const next = { jlptGoal, dailyUnitGoal: get().dailyUnitGoal, weeklyUnitGoal: get().weeklyUnitGoal };
    set({ jlptGoal });
    void writePreferences(next).catch(() => undefined);
  },
  setDailyUnitGoal: (dailyUnitGoal) => {
    const next = {
      jlptGoal: get().jlptGoal,
      dailyUnitGoal: Math.max(1, Math.min(10, Math.round(dailyUnitGoal))),
      weeklyUnitGoal: get().weeklyUnitGoal,
    };
    set({ dailyUnitGoal: next.dailyUnitGoal });
    void writePreferences(next).catch(() => undefined);
  },
  setWeeklyUnitGoal: (weeklyUnitGoal) => {
    const next = {
      jlptGoal: get().jlptGoal,
      dailyUnitGoal: get().dailyUnitGoal,
      weeklyUnitGoal: Math.max(1, Math.min(70, Math.round(weeklyUnitGoal))),
    };
    set({ weeklyUnitGoal: next.weeklyUnitGoal });
    void writePreferences(next).catch(() => undefined);
  },
}));
