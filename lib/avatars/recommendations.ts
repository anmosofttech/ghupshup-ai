/**
 * Avatar Recommendation Engine
 * Recommends avatars based on user preferences (age, gender, mood)
 */

import { Avatar } from '@/types';
import { UserPreferences } from '@/lib/personalizationStore';

// Mood to avatar mapping
const MOOD_AVATAR_MAPPING: Record<string, string[]> = {
  happy: ['sweety', 'khushi', 'nova', 'ananya'],
  calm: ['luna', 'priya', 'deepika', 'jasleen'],
  curious: ['nova', 'aiko', 'nina', 'ananya'],
  romantic: ['deepika', 'savita', 'priya', 'jasleen'],
  stressed: ['luna', 'priya', 'ananya', 'khushi'],
  adventurous: ['nina', 'savita', 'nova', 'aiko'],
};

// Age-based recommendations (avatars that appeal to different age groups)
const AGE_AVATAR_MAPPING: Record<string, string[]> = {
  '18-22': ['sweety', 'khushi', 'nova', 'aiko', 'ananya'],
  '22-26': ['deepika', 'priya', 'nina', 'jasleen', 'ananya'],
  '26-30': ['savita', 'deepika', 'priya', 'luna', 'jasleen'],
  '30+': ['savita', 'luna', 'priya', 'deepika', 'nina'],
};

// Gender-based preferences (which avatars each gender might prefer)
const GENDER_AVATAR_MAPPING: Record<string, string[]> = {
  male: ['deepika', 'priya', 'savita', 'khushi', 'jasleen', 'ananya'],
  female: ['nova', 'luna', 'nina', 'aiko', 'sweety'],
  'non-binary': ['nova', 'luna', 'aiko', 'nina', 'ananya'],
  'prefer-not-to-say': ['nova', 'luna', 'deepika', 'priya', 'nina'],
};

/**
 * Calculate avatar score based on user preferences
 */
function calculateAvatarScore(
  avatarId: string,
  preferences: UserPreferences
): number {
  let score = 0;

  // Mood match (weight: 50%)
  const moodAvatars = MOOD_AVATAR_MAPPING[preferences.mood] || [];
  const moodIndex = moodAvatars.indexOf(avatarId);
  if (moodIndex !== -1) {
    score += (5 - moodIndex) * 10; // Higher score for earlier matches
  }

  // Age match (weight: 30%)
  const ageAvatars = AGE_AVATAR_MAPPING[preferences.age] || [];
  const ageIndex = ageAvatars.indexOf(avatarId);
  if (ageIndex !== -1) {
    score += (5 - ageIndex) * 6;
  }

  // Gender match (weight: 20%)
  const genderAvatars = GENDER_AVATAR_MAPPING[preferences.gender] || [];
  const genderIndex = genderAvatars.indexOf(avatarId);
  if (genderIndex !== -1) {
    score += (6 - genderIndex) * 4;
  }

  return score;
}

/**
 * Get recommended avatars based on user preferences
 */
export function getRecommendedAvatars(
  avatars: Avatar[],
  preferences: UserPreferences | null,
  limit: number = 6
): Avatar[] {
  if (!preferences) {
    // Return top avatars if no preferences
    return avatars.slice(0, limit);
  }

  // Calculate scores for all avatars
  const scoredAvatars = avatars.map((avatar) => ({
    avatar,
    score: calculateAvatarScore(avatar.id, preferences),
  }));

  // Sort by score (descending) and return top matches
  return scoredAvatars
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((item) => item.avatar);
}

/**
 * Get mood-based description for recommendations
 */
export function getMoodDescription(mood: string): string {
  const descriptions: Record<string, string> = {
    happy: 'energetic and fun companions who match your positive vibes',
    calm: 'peaceful and relaxing companions for your chill time',
    curious: 'knowledgeable friends who love exploring new ideas',
    romantic: 'charming companions for deep, meaningful conversations',
    stressed: 'supportive friends who will help you unwind',
    adventurous: 'bold and exciting companions for thrilling chats',
  };

  return descriptions[mood] || 'amazing AI companions';
}

/**
 * Get personalized greeting based on preferences
 */
export function getPersonalizedGreeting(preferences: UserPreferences): string {
  const moodGreetings: Record<string, string> = {
    happy: '🎉 Great vibes! Here are some cheerful companions for you',
    calm: '😌 Time to relax. These companions will keep you calm',
    curious: '🤔 Ready to explore? These AI friends love learning too',
    romantic: '💕 Feeling the love? Connect with these charming companions',
    stressed: '💆 Need support? These friends are here to help you unwind',
    adventurous: "🔥 Let's go! These bold companions match your energy",
  };

  return moodGreetings[preferences.mood] || '✨ Here are your personalized recommendations';
}

/**
 * Get emoji for mood
 */
export function getMoodEmoji(mood: string): string {
  const emojis: Record<string, string> = {
    happy: '😄',
    calm: '😌',
    curious: '🤔',
    romantic: '😍',
    stressed: '😰',
    adventurous: '🔥',
  };

  return emojis[mood] || '✨';
}

