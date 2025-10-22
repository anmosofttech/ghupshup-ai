/**
 * Avatar Registry
 * 
 * This module serves as the central registry for all avatar profiles.
 * Each avatar is defined in its own file under /profiles/ for better
 * organization and maintainability.
 * 
 * To add a new avatar:
 * 1. Create a new file in /profiles/ (e.g., newAvatar.ts)
 * 2. Define the avatar using createAvatarProfile()
 * 3. Import it here and add to the avatars array
 * 4. The avatar will automatically be available throughout the app
 */

import { Avatar } from '@/types';

// Import all avatar profiles
import { luna } from './profiles/luna';
import { savita } from './profiles/savita';
import { sweety } from './profiles/sweety';
import { priya } from './profiles/priya';
import { jasleen } from './profiles/jasleen';
import { ananya } from './profiles/ananya';
import { khushi } from './profiles/khushi';
import { deepika } from './profiles/deepika';
import { aiko } from './profiles/aiko';
import { nina } from './profiles/nina';

/**
 * Complete list of all available avatars
 * Maintain this array in your preferred display order
 * Priority avatars (Savita, Nina, Khushi) are placed first for featured carousel
 */
export const avatars: Avatar[] = [
  savita,
  nina,
  khushi,
  luna,
  sweety,
  priya,
  jasleen,
  ananya,
  deepika,
  aiko,
];

/**
 * Get an avatar by its unique ID
 * @param id - The unique identifier for the avatar
 * @returns Avatar object if found, undefined otherwise
 */
export const getAvatarById = (id: string): Avatar | undefined => {
  return avatars.find(avatar => avatar.id === id);
};

/**
 * Get avatars by category
 * @param category - Category to filter by
 * @returns Array of avatars in the specified category
 */
export const getAvatarsByCategory = (category: string): Avatar[] => {
  return avatars.filter(avatar => avatar.category === category);
};

/**
 * Get avatars by tag
 * @param tag - Tag to filter by
 * @returns Array of avatars that have the specified tag
 */
export const getAvatarsByTag = (tag: string): Avatar[] => {
  return avatars.filter(avatar => avatar.tags.includes(tag));
};

/**
 * Get all unique tags across all avatars
 * @returns Array of unique tags
 */
export const getAllTags = (): string[] => {
  const tags = new Set<string>();
  avatars.forEach(avatar => {
    avatar.tags.forEach(tag => tags.add(tag));
  });
  return Array.from(tags).sort();
};

/**
 * Search avatars by name or description
 * @param query - Search query string
 * @returns Array of avatars matching the search
 */
export const searchAvatars = (query: string): Avatar[] => {
  const lowercaseQuery = query.toLowerCase();
  return avatars.filter(avatar =>
    avatar.name.toLowerCase().includes(lowercaseQuery) ||
    avatar.description.toLowerCase().includes(lowercaseQuery) ||
    avatar.personality.toLowerCase().includes(lowercaseQuery)
  );
};

// Re-export types for convenience
export type { AvatarProfile } from './types';
export { createAvatarProfile } from './types';

