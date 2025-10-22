import { Avatar } from '@/types';

/**
 * Avatar profile configuration
 * Each avatar should export a profile object of this type
 */
export type AvatarProfile = Avatar;

/**
 * Helper type for creating avatar profiles with type safety
 */
export const createAvatarProfile = (profile: AvatarProfile): AvatarProfile => profile;

