/**
 * Personalization Store
 * Manages user preferences and avatar recommendations
 */

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface UserPreferences {
  age: string;
  gender: string;
  mood: string;
  completedAt?: Date;
}

interface PersonalizationState {
  preferences: UserPreferences | null;
  hasCompletedOnboarding: boolean;
  shouldShowModal: boolean;
  setPreferences: (preferences: UserPreferences) => void;
  setShouldShowModal: (show: boolean) => void;
  clearPreferences: () => void;
}

export const usePersonalizationStore = create<PersonalizationState>()(
  persist(
    (set) => ({
      preferences: null,
      hasCompletedOnboarding: false,
      shouldShowModal: false,

      setPreferences: (preferences) =>
        set({
          preferences: { ...preferences, completedAt: new Date() },
          hasCompletedOnboarding: true,
          shouldShowModal: false,
        }),

      setShouldShowModal: (show) =>
        set({ shouldShowModal: show }),

      clearPreferences: () =>
        set({
          preferences: null,
          hasCompletedOnboarding: false,
          shouldShowModal: false,
        }),
    }),
    {
      name: 'personalization-storage',
      skipHydration: true,
    }
  )
);

