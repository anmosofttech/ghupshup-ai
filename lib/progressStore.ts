/**
 * Progress Store - Manages user XP, level, coins, and streaks
 */

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { indexedDBService, UserProgressRecord } from '@/lib/storage/indexedDB';

interface ProgressState {
  userId: string;
  level: number;
  xp: number;
  coins: number;
  streak: number;
  lastStreakDate: Date | null;
  completedChallenges: string[];
  unlockedCharacters: string[];
  friendships: Record<string, number>; // characterId -> level (1-10)
  achievements: string[];
  
  // Actions
  addXP: (amount: number) => void;
  addCoins: (amount: number) => void;
  spendCoins: (amount: number) => boolean;
  updateStreak: () => void;
  completeChallenge: (challengeId: string) => void;
  unlockCharacter: (characterId: string) => void;
  updateFriendship: (characterId: string, increment: number) => void;
  addAchievement: (achievementId: string) => void;
  loadProgress: (userId: string) => Promise<void>;
  saveProgress: () => Promise<void>;
  reset: () => void;
}

// XP calculation: Level N requires N * 100 + (N - 1) * 50 total XP
export const getXPForLevel = (level: number): number => {
  let totalXP = 0;
  for (let i = 1; i < level; i++) {
    totalXP += i * 100 + (i - 1) * 50;
  }
  return totalXP;
};

export const getLevelFromXP = (xp: number): number => {
  let level = 1;
  let requiredXP = 0;
  while (xp >= requiredXP) {
    level++;
    requiredXP = getXPForLevel(level);
  }
  return level - 1;
};

const initialState = {
  userId: 'anonymous',
  level: 1,
  xp: 0,
  coins: 100, // Starting coins
  streak: 0,
  lastStreakDate: null,
  completedChallenges: [],
  unlockedCharacters: [],
  friendships: {},
  achievements: [],
};

export const useProgressStore = create<ProgressState>()(
  persist(
    (set, get) => ({
      ...initialState,

      addXP: (amount) => {
        set((state) => {
          const newXP = state.xp + amount;
          const newLevel = getLevelFromXP(newXP);
          const leveledUp = newLevel > state.level;

          // Award coins on level up
          if (leveledUp) {
            return {
              xp: newXP,
              level: newLevel,
              coins: state.coins + 25,
            };
          }

          return { xp: newXP, level: newLevel };
        });
        get().saveProgress();
      },

      addCoins: (amount) => {
        set((state) => ({
          coins: state.coins + amount,
        }));
        get().saveProgress();
      },

      spendCoins: (amount) => {
        const state = get();
        if (state.coins >= amount) {
          set({ coins: state.coins - amount });
          get().saveProgress();
          return true;
        }
        return false;
      },

      updateStreak: () => {
        set((state) => {
          const today = new Date();
          today.setHours(0, 0, 0, 0);
          
          const lastDate = state.lastStreakDate 
            ? new Date(state.lastStreakDate) 
            : null;
          
          if (lastDate) {
            lastDate.setHours(0, 0, 0, 0);
            const diffDays = Math.floor(
              (today.getTime() - lastDate.getTime()) / (1000 * 60 * 60 * 24)
            );

            if (diffDays === 0) {
              // Already updated today
              return state;
            } else if (diffDays === 1) {
              // Continue streak
              const newStreak = state.streak + 1;
              return {
                streak: newStreak,
                lastStreakDate: today,
                coins: state.coins + 5, // Daily streak bonus
              };
            } else {
              // Streak broken
              return {
                streak: 1,
                lastStreakDate: today,
              };
            }
          }

          // First time
          return {
            streak: 1,
            lastStreakDate: today,
          };
        });
        get().saveProgress();
      },

      completeChallenge: (challengeId) => {
        set((state) => {
          if (state.completedChallenges.includes(challengeId)) {
            return state;
          }
          return {
            completedChallenges: [...state.completedChallenges, challengeId],
          };
        });
        get().saveProgress();
      },

      unlockCharacter: (characterId) => {
        set((state) => {
          if (state.unlockedCharacters.includes(characterId)) {
            return state;
          }
          return {
            unlockedCharacters: [...state.unlockedCharacters, characterId],
          };
        });
        get().saveProgress();
      },

      updateFriendship: (characterId, increment) => {
        set((state) => {
          const currentLevel = state.friendships[characterId] || 0;
          const newLevel = Math.min(10, Math.max(0, currentLevel + increment));
          return {
            friendships: {
              ...state.friendships,
              [characterId]: newLevel,
            },
          };
        });
        get().saveProgress();
      },

      addAchievement: (achievementId) => {
        set((state) => {
          if (state.achievements.includes(achievementId)) {
            return state;
          }
          return {
            achievements: [...state.achievements, achievementId],
            coins: state.coins + 50, // Achievement bonus
          };
        });
        get().saveProgress();
      },

      loadProgress: async (userId) => {
        try {
          const progress = await indexedDBService.getUserProgress(userId);
          if (progress) {
            set({
              userId: progress.userId,
              level: progress.level,
              xp: progress.xp,
              coins: progress.coins,
              streak: progress.streak,
              lastStreakDate: progress.lastStreakDate,
              completedChallenges: progress.completedChallenges,
              unlockedCharacters: progress.unlockedCharacters,
              friendships: progress.friendships,
              achievements: progress.achievements,
            });
          } else {
            // Initialize new user
            set({ ...initialState, userId });
            get().saveProgress();
          }
        } catch (error) {
          console.error('Failed to load progress:', error);
        }
      },

      saveProgress: async () => {
        const state = get();
        const progress: UserProgressRecord = {
          userId: state.userId,
          level: state.level,
          xp: state.xp,
          coins: state.coins,
          streak: state.streak,
          lastStreakDate: state.lastStreakDate || new Date(),
          completedChallenges: state.completedChallenges,
          unlockedCharacters: state.unlockedCharacters,
          friendships: state.friendships,
          achievements: state.achievements,
          updatedAt: new Date(),
        };

        try {
          await indexedDBService.saveUserProgress(progress);
        } catch (error) {
          console.error('Failed to save progress:', error);
        }
      },

      reset: () => {
        set(initialState);
      },
    }),
    {
      name: 'progress-storage',
      partialize: (state) => ({
        userId: state.userId,
        level: state.level,
        xp: state.xp,
        coins: state.coins,
        streak: state.streak,
        lastStreakDate: state.lastStreakDate,
        completedChallenges: state.completedChallenges,
        unlockedCharacters: state.unlockedCharacters,
        friendships: state.friendships,
        achievements: state.achievements,
      }),
    }
  )
);

