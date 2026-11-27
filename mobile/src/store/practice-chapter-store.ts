import { Platform } from 'react-native';
import * as SecureStore from 'expo-secure-store';
import { create } from 'zustand';

const STORAGE_KEY = 'kanora.practice-chapters';

export type SelfIntroDraft = {
  name: string;
  nameReading: string;
  age: string;
  country: string;
  city: string;
  occupation: string;
  hobby: string;
  favorite: string;
  languages: string;
};

export type GrammarAttempt = { attempts: number; bestScore: number; latestScore: number; mistakes: string[] };
type StoredProgress = {
  introDraft: SelfIntroDraft;
  savedIntro: SelfIntroDraft | null;
  completedGrammar: string[];
  grammarAttempts: Record<string, GrammarAttempt>;
  completedChallenges: string[];
  mixedReviewScores: number[];
};

const emptyIntro: SelfIntroDraft = { name: '', nameReading: '', age: '', country: '', city: '', occupation: '', hobby: '', favorite: '', languages: '' };
const emptyProgress: StoredProgress = { introDraft: emptyIntro, savedIntro: null, completedGrammar: [], grammarAttempts: {}, completedChallenges: [], mixedReviewScores: [] };

function sanitizeIntro(value: unknown): SelfIntroDraft {
  if (!value || typeof value !== 'object') return { ...emptyIntro };
  const candidate = value as Partial<Record<keyof SelfIntroDraft, unknown>>;
  return Object.fromEntries(Object.keys(emptyIntro).map((key) => [key, typeof candidate[key as keyof SelfIntroDraft] === 'string' ? (candidate[key as keyof SelfIntroDraft] as string).slice(0, 100) : ''])) as unknown as SelfIntroDraft;
}

async function readStorage(): Promise<StoredProgress> {
  try {
    const stored = Platform.OS === 'web'
      ? (typeof localStorage === 'undefined' ? null : localStorage.getItem(STORAGE_KEY))
      : await SecureStore.getItemAsync(STORAGE_KEY);
    if (!stored) return emptyProgress;
    const value = JSON.parse(stored) as Partial<StoredProgress>;
    return {
      introDraft: sanitizeIntro(value.introDraft),
      savedIntro: value.savedIntro ? sanitizeIntro(value.savedIntro) : null,
      completedGrammar: Array.isArray(value.completedGrammar) ? value.completedGrammar.filter((id): id is string => typeof id === 'string') : [],
      grammarAttempts: value.grammarAttempts && typeof value.grammarAttempts === 'object' ? value.grammarAttempts : {},
      completedChallenges: Array.isArray(value.completedChallenges) ? value.completedChallenges.filter((id): id is string => typeof id === 'string') : [],
      mixedReviewScores: Array.isArray(value.mixedReviewScores) ? value.mixedReviewScores.filter((score): score is number => Number.isInteger(score) && score >= 0 && score <= 100) : [],
    };
  } catch {
    return emptyProgress;
  }
}

async function writeStorage(value: StoredProgress) {
  const serialized = JSON.stringify(value);
  if (Platform.OS === 'web') {
    if (typeof localStorage !== 'undefined') localStorage.setItem(STORAGE_KEY, serialized);
    return;
  }
  await SecureStore.setItemAsync(STORAGE_KEY, serialized);
}

type PracticeChapterState = StoredProgress & {
  hasLoaded: boolean;
  isLoading: boolean;
  load: () => Promise<void>;
  updateIntroDraft: (draft: Partial<SelfIntroDraft>) => void;
  saveIntroduction: () => Promise<void>;
  recordGrammarAttempt: (id: string, score: number, mistakes: string[]) => void;
  recordMixedReview: (score: number) => void;
  completeChallenge: (id: string) => void;
};

function persistedValues(state: PracticeChapterState): StoredProgress {
  return {
    introDraft: state.introDraft,
    savedIntro: state.savedIntro,
    completedGrammar: state.completedGrammar,
    grammarAttempts: state.grammarAttempts,
    completedChallenges: state.completedChallenges,
    mixedReviewScores: state.mixedReviewScores,
  };
}

export const usePracticeChapterStore = create<PracticeChapterState>((set, get) => ({
  ...emptyProgress,
  hasLoaded: false,
  isLoading: false,
  load: async () => {
    if (get().hasLoaded || get().isLoading) return;
    set({ isLoading: true });
    const stored = await readStorage();
    set({ ...stored, hasLoaded: true, isLoading: false });
  },
  updateIntroDraft: (draft) => set((state) => ({ introDraft: { ...state.introDraft, ...draft } })),
  saveIntroduction: async () => {
    const current = get();
    const next = { ...persistedValues(current), savedIntro: { ...current.introDraft } };
    set({ savedIntro: next.savedIntro });
    await writeStorage(next);
  },
  recordGrammarAttempt: (id, score, mistakes) => {
    const current = get();
    const prior = current.grammarAttempts[id] ?? { attempts: 0, bestScore: 0, latestScore: 0, mistakes: [] };
    const grammarAttempts = {
      ...current.grammarAttempts,
      [id]: {
        attempts: prior.attempts + 1,
        bestScore: Math.max(prior.bestScore, score),
        latestScore: score,
        mistakes: [...new Set([...prior.mistakes, ...mistakes])].slice(-50),
      },
    };
    const completedGrammar = score >= 60 && !current.completedGrammar.includes(id)
      ? [...current.completedGrammar, id]
      : current.completedGrammar;
    const next = { ...persistedValues(current), grammarAttempts, completedGrammar };
    set({ grammarAttempts, completedGrammar });
    void writeStorage(next).catch(() => undefined);
  },
  recordMixedReview: (score) => {
    const current = get();
    const next = { ...persistedValues(current), mixedReviewScores: [...current.mixedReviewScores, score].slice(-20) };
    set({ mixedReviewScores: next.mixedReviewScores });
    void writeStorage(next).catch(() => undefined);
  },
  completeChallenge: (id) => {
    const current = get();
    if (current.completedChallenges.includes(id)) return;
    const next = { ...persistedValues(current), completedChallenges: [...current.completedChallenges, id] };
    set({ completedChallenges: next.completedChallenges });
    void writeStorage(next).catch(() => undefined);
  },
}));
