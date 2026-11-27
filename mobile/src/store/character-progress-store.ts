import { Platform } from 'react-native';
import * as SecureStore from 'expo-secure-store';
import { create } from 'zustand';

const STORAGE_KEY = 'kanora.character-progress';

async function persist(learned: string[]) {
  const value = JSON.stringify(learned);
  if (Platform.OS === 'web') {
    if (typeof localStorage !== 'undefined') localStorage.setItem(STORAGE_KEY, value);
    return;
  }
  await SecureStore.setItemAsync(STORAGE_KEY, value);
}

type CharacterProgressState = {
  learned: string[];
  hasLoaded: boolean;
  load: () => Promise<void>;
  toggleLearned: (id: string) => void;
};

export const useCharacterProgressStore = create<CharacterProgressState>((set, get) => ({
  learned: [],
  hasLoaded: false,
  load: async () => {
    if (get().hasLoaded) return;
    try {
      const stored = Platform.OS === 'web'
        ? (typeof localStorage === 'undefined' ? null : localStorage.getItem(STORAGE_KEY))
        : await SecureStore.getItemAsync(STORAGE_KEY);
      const parsed: unknown = stored ? JSON.parse(stored) : [];
      set({ learned: Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === 'string') : [], hasLoaded: true });
    } catch {
      set({ hasLoaded: true });
    }
  },
  toggleLearned: (id) => {
    const current = get().learned;
    const learned = current.includes(id) ? current.filter((item) => item !== id) : [...current, id];
    set({ learned });
    void persist(learned).catch(() => undefined);
  },
}));
