import { create } from 'zustand';

import type { User } from '@/types/auth';

type AuthState = {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  isReady: boolean;
  setAuthenticatedUser: (user: User) => void;
  setLoading: (isLoading: boolean) => void;
  setReady: () => void;
  logout: () => void;
};

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: false,
  isReady: false,
  setAuthenticatedUser: (user) => set({ user, isAuthenticated: true, isLoading: false, isReady: true }),
  setLoading: (isLoading) => set({ isLoading }),
  setReady: () => set({ isReady: true, isLoading: false }),
  logout: () => set({ user: null, isAuthenticated: false, isLoading: false, isReady: true }),
}));
