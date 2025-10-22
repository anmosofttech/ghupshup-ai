/**
 * Challenge Manager
 * Handles challenge tracking, completion, and rewards
 */

import challengesData from '@/config/challenges.json';
import { useProgressStore } from '@/lib/progressStore';

export interface Challenge {
  id: string;
  title: string;
  description: string;
  type: string;
  requirement: number | string;
  reward: {
    xp: number;
    coins: number;
  };
  icon: string;
  difficulty: 'easy' | 'medium' | 'hard' | 'tutorial' | 'milestone';
  oneTime?: boolean;
}

export interface ChallengeProgress {
  challengeId: string;
  progress: number;
  completed: boolean;
  completedAt?: Date;
}

class ChallengeManager {
  private challenges: {
    daily: Challenge[];
    weekly: Challenge[];
    special: Challenge[];
  };

  constructor() {
    this.challenges = {
      daily: challengesData.daily_challenges,
      weekly: challengesData.weekly_challenges,
      special: challengesData.special_challenges,
    };
  }

  /**
   * Get daily challenges
   */
  getDailyChallenges(): Challenge[] {
    return this.challenges.daily || [];
  }

  /**
   * Get random daily challenges for the day (3 challenges)
   */
  getDailyChallengeSelection(seed: string = new Date().toDateString()): Challenge[] {
    const allDaily = this.challenges.daily || [];
    if (allDaily.length === 0) return [];
    
    const random = this.seededRandom(seed);
    
    // Fisher-Yates shuffle with seeded random
    const shuffled = [...allDaily];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    
    return shuffled.slice(0, 3).filter(c => c && c.id);
  }

  /**
   * Get weekly challenges
   */
  getWeeklyChallenges(): Challenge[] {
    return this.challenges.weekly || [];
  }

  /**
   * Get special/milestone challenges
   */
  getSpecialChallenges(): Challenge[] {
    return this.challenges.special || [];
  }

  /**
   * Check if a challenge is completed
   */
  isChallengeCompleted(challengeId: string): boolean {
    const completed = useProgressStore.getState().completedChallenges;
    return completed.includes(challengeId);
  }

  /**
   * Track challenge progress
   */
  trackProgress(
    challengeType: string,
    value: number | string,
    metadata?: Record<string, any>
  ): string[] {
    const completedChallenges: string[] = [];
    const allChallenges = [
      ...this.challenges.daily,
      ...this.challenges.weekly,
      ...this.challenges.special,
    ];

    allChallenges.forEach((challenge) => {
      if (this.isChallengeCompleted(challenge.id) && challenge.oneTime) {
        return; // Skip one-time challenges that are already completed
      }

      let isComplete = false;

      switch (challenge.type) {
        case 'count':
          if (challengeType === 'message_sent' && typeof value === 'number') {
            isComplete = value >= challenge.requirement;
          }
          break;

        case 'duration':
          if (challengeType === 'conversation_duration' && typeof value === 'number') {
            isComplete = value >= challenge.requirement;
          }
          break;

        case 'unique_characters':
          if (challengeType === 'characters_chatted' && typeof value === 'number') {
            isComplete = value >= challenge.requirement;
          }
          break;

        case 'time_based':
          if (challengeType === 'time_check') {
            const hour = new Date().getHours();
            if (challenge.id === 'morning_chat') {
              isComplete = hour < 10;
            } else if (challenge.id === 'night_owl') {
              isComplete = hour >= 22 || hour < 6;
            }
          }
          break;

        case 'day_based':
          if (challengeType === 'day_check') {
            const day = new Date().getDay();
            isComplete = day === 0 || day === 6; // Sunday or Saturday
          }
          break;

        case 'streak':
          if (challengeType === 'streak_check' && typeof value === 'number') {
            isComplete = value >= challenge.requirement;
          }
          break;

        case 'accent_discovery':
          if (challengeType === 'accent_tried' && metadata?.accents) {
            const accents = metadata.accents as string[];
            isComplete = accents.length >= challenge.requirement;
          }
          break;

        case 'milestone':
          if (challengeType === 'level_up' && typeof value === 'number') {
            isComplete = value >= challenge.requirement;
          }
          break;

        case 'memory_trigger':
          if (challengeType === 'fact_shared') {
            isComplete = true;
          }
          break;
      }

      if (isComplete && !this.isChallengeCompleted(challenge.id)) {
        this.completeChallenge(challenge.id);
        completedChallenges.push(challenge.id);
      }
    });

    return completedChallenges;
  }

  /**
   * Complete a challenge and give rewards
   */
  completeChallenge(challengeId: string): void {
    const challenge = this.findChallenge(challengeId);
    if (!challenge) return;

    const progressStore = useProgressStore.getState();
    
    // Mark as completed
    progressStore.completeChallenge(challengeId);
    
    // Give rewards
    if (challenge.reward.xp > 0) {
      progressStore.addXP(challenge.reward.xp);
    }
    if (challenge.reward.coins > 0) {
      progressStore.addCoins(challenge.reward.coins);
    }

    // Save progress
    progressStore.saveProgress();
  }

  /**
   * Find a challenge by ID
   */
  findChallenge(challengeId: string): Challenge | undefined {
    const allChallenges = [
      ...this.challenges.daily,
      ...this.challenges.weekly,
      ...this.challenges.special,
    ];
    return allChallenges.find((c) => c.id === challengeId);
  }

  /**
   * Get challenge progress percentage
   */
  getChallengeProgress(challengeId: string, currentValue: number): number {
    const challenge = this.findChallenge(challengeId);
    if (!challenge || typeof challenge.requirement !== 'number') return 0;

    return Math.min(100, (currentValue / challenge.requirement) * 100);
  }

  /**
   * Reset daily challenges (call this daily)
   */
  resetDailyChallenges(): void {
    const progressStore = useProgressStore.getState();
    const completedChallenges = progressStore.completedChallenges;
    
    // Remove daily challenge IDs
    const dailyIds = this.challenges.daily.map((c) => c.id);
    const filtered = completedChallenges.filter((id) => !dailyIds.includes(id));
    
    // Update store (would need to add this method to progressStore)
    // For now, this is a placeholder
  }

  /**
   * Seeded random number generator
   */
  private seededRandom(seed: string): () => number {
    let hash = 0;
    for (let i = 0; i < seed.length; i++) {
      const char = seed.charCodeAt(i);
      hash = (hash << 5) - hash + char;
      hash = hash & hash;
    }
    
    return () => {
      hash = (hash * 9301 + 49297) % 233280;
      return hash / 233280;
    };
  }
}

// Export singleton instance
export const challengeManager = new ChallengeManager();

// Hook for using challenges in components
export const useChallenges = () => {
  const { completedChallenges } = useProgressStore();

  return {
    getDailyChallenges: () => challengeManager.getDailyChallengeSelection(),
    getWeeklyChallenges: () => challengeManager.getWeeklyChallenges(),
    getSpecialChallenges: () => challengeManager.getSpecialChallenges(),
    isCompleted: (challengeId: string) => completedChallenges.includes(challengeId),
    trackProgress: challengeManager.trackProgress.bind(challengeManager),
    completeChallenge: challengeManager.completeChallenge.bind(challengeManager),
    getChallengeProgress: challengeManager.getChallengeProgress.bind(challengeManager),
  };
};

