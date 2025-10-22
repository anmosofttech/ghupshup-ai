/**
 * Firebase Configuration and Initialization
 * Supports both Firebase and Supabase for flexibility
 */

// Firebase types and interfaces
export interface FirebaseConfig {
  apiKey: string;
  authDomain: string;
  projectId: string;
  storageBucket: string;
  messagingSenderId: string;
  appId: string;
}

// For now, we'll use localStorage + IndexedDB as the primary storage
// Firebase/Supabase will be optional and can be added via env vars

export const getFirebaseConfig = (): FirebaseConfig | null => {
  if (typeof window === 'undefined') return null;

  const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
  
  if (!apiKey) {
    console.warn('Firebase not configured. Using local storage only.');
    return null;
  }

  return {
    apiKey,
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || '',
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || '',
    storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || '',
    messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || '',
    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || '',
  };
};

// Storage provider type
export type StorageProvider = 'local' | 'firebase' | 'supabase';

export const getStorageProvider = (): StorageProvider => {
  if (process.env.NEXT_PUBLIC_USE_FIREBASE === 'true') return 'firebase';
  if (process.env.NEXT_PUBLIC_USE_SUPABASE === 'true') return 'supabase';
  return 'local';
};

// Export a flag to check if cloud storage is available
export const isCloudStorageEnabled = (): boolean => {
  return getStorageProvider() !== 'local';
};

