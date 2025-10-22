/**
 * User Store - Manages user profile and preferences
 */

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface UserProfile {
  id: string;
  username: string;
  displayName: string;
  email?: string;
  avatarUrl?: string;
  phoneNumber?: string;
  language: 'en' | 'hi' | 'hinglish';
  createdAt: Date;
  lastActiveAt: Date;
}

export interface UserPreferences {
  theme: 'light' | 'dark' | 'auto';
  notifications: boolean;
  textSize: 'small' | 'medium' | 'large';
  soundEnabled: boolean;
  autoPlayVoice: boolean;
  typingSpeed: 'slow' | 'normal' | 'fast';
}

interface UserState {
  profile: UserProfile | null;
  preferences: UserPreferences;
  isAuthenticated: boolean;
  setProfile: (profile: UserProfile) => void;
  updateProfile: (updates: Partial<UserProfile>) => void;
  setPreferences: (preferences: Partial<UserPreferences>) => void;
  logout: () => void;
}

const defaultPreferences: UserPreferences = {
  theme: 'auto',
  notifications: true,
  textSize: 'medium',
  soundEnabled: true,
  autoPlayVoice: false,
  typingSpeed: 'normal',
};

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      profile: null,
      preferences: defaultPreferences,
      isAuthenticated: false,

      setProfile: (profile) =>
        set({
          profile: {
            ...profile,
            lastActiveAt: new Date(),
          },
          isAuthenticated: true,
        }),

      updateProfile: (updates) =>
        set((state) => ({
          profile: state.profile
            ? {
                ...state.profile,
                ...updates,
                lastActiveAt: new Date(),
              }
            : null,
        })),

      setPreferences: (preferences) =>
        set((state) => ({
          preferences: {
            ...state.preferences,
            ...preferences,
          },
        })),

      logout: () =>
        set({
          profile: null,
          isAuthenticated: false,
          preferences: defaultPreferences,
        }),
    }),
    {
      name: 'user-storage',
      partialize: (state) => ({
        profile: state.profile,
        preferences: state.preferences,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);

