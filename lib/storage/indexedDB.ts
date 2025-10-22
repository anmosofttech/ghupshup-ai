/**
 * IndexedDB wrapper for offline chat history storage
 * Provides a clean API for storing and retrieving chat data
 */

import { Message } from '@/types';

const DB_NAME = 'gupshupAI';
const DB_VERSION = 1;

// Store names
const STORES = {
  MESSAGES: 'messages',
  CHAT_HISTORY: 'chatHistory',
  USER_PROGRESS: 'userProgress',
  MEMORY: 'characterMemory',
} as const;

export interface ChatHistoryRecord {
  id: string;
  userId: string;
  characterId: string;
  messages: Message[];
  lastMessageAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface MemoryRecord {
  userId: string;
  characterId: string;
  topics: Array<{
    name: string;
    mentionedAt: Date;
    relevance: number;
  }>;
  userFacts: Record<string, {
    fact: string;
    confidence: number;
    learnedAt: Date;
  }>;
  lastUpdated: Date;
}

export interface UserProgressRecord {
  userId: string;
  level: number;
  xp: number;
  coins: number;
  streak: number;
  lastStreakDate: Date;
  completedChallenges: string[];
  unlockedCharacters: string[];
  friendships: Record<string, number>;
  achievements: string[];
  updatedAt: Date;
}

class IndexedDBService {
  private db: IDBDatabase | null = null;
  private initPromise: Promise<IDBDatabase> | null = null;

  /**
   * Initialize the database
   */
  async init(): Promise<IDBDatabase> {
    if (this.db) return this.db;
    if (this.initPromise) return this.initPromise;

    this.initPromise = new Promise((resolve, reject) => {
      if (typeof window === 'undefined') {
        reject(new Error('IndexedDB is only available in the browser'));
        return;
      }

      const request = indexedDB.open(DB_NAME, DB_VERSION);

      request.onerror = () => reject(request.error);
      request.onsuccess = () => {
        this.db = request.result;
        resolve(this.db);
      };

      request.onupgradeneeded = (event) => {
        const db = (event.target as IDBOpenDBRequest).result;

        // Messages store
        if (!db.objectStoreNames.contains(STORES.MESSAGES)) {
          const messageStore = db.createObjectStore(STORES.MESSAGES, {
            keyPath: 'id',
          });
          messageStore.createIndex('characterId', 'avatarId', { unique: false });
          messageStore.createIndex('timestamp', 'timestamp', { unique: false });
        }

        // Chat history store
        if (!db.objectStoreNames.contains(STORES.CHAT_HISTORY)) {
          const chatStore = db.createObjectStore(STORES.CHAT_HISTORY, {
            keyPath: 'id',
          });
          chatStore.createIndex('userId', 'userId', { unique: false });
          chatStore.createIndex('characterId', 'characterId', { unique: false });
          chatStore.createIndex('lastMessageAt', 'lastMessageAt', { unique: false });
        }

        // User progress store
        if (!db.objectStoreNames.contains(STORES.USER_PROGRESS)) {
          db.createObjectStore(STORES.USER_PROGRESS, {
            keyPath: 'userId',
          });
        }

        // Character memory store
        if (!db.objectStoreNames.contains(STORES.MEMORY)) {
          const memoryStore = db.createObjectStore(STORES.MEMORY, {
            keyPath: ['userId', 'characterId'],
          });
          memoryStore.createIndex('userId', 'userId', { unique: false });
        }
      };
    });

    return this.initPromise;
  }

  /**
   * Save a message to IndexedDB
   */
  async saveMessage(message: Message): Promise<void> {
    const db = await this.init();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction([STORES.MESSAGES], 'readwrite');
      const store = transaction.objectStore(STORES.MESSAGES);
      const request = store.put(message);

      request.onerror = () => reject(request.error);
      request.onsuccess = () => resolve();
    });
  }

  /**
   * Get all messages for a character
   */
  async getMessagesByCharacter(characterId: string): Promise<Message[]> {
    const db = await this.init();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction([STORES.MESSAGES], 'readonly');
      const store = transaction.objectStore(STORES.MESSAGES);
      const index = store.index('characterId');
      const request = index.getAll(characterId);

      request.onerror = () => reject(request.error);
      request.onsuccess = () => {
        const messages = request.result || [];
        // Sort by timestamp
        messages.sort((a, b) => 
          new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
        );
        resolve(messages);
      };
    });
  }

  /**
   * Save chat history
   */
  async saveChatHistory(chatHistory: ChatHistoryRecord): Promise<void> {
    const db = await this.init();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction([STORES.CHAT_HISTORY], 'readwrite');
      const store = transaction.objectStore(STORES.CHAT_HISTORY);
      const request = store.put(chatHistory);

      request.onerror = () => reject(request.error);
      request.onsuccess = () => resolve();
    });
  }

  /**
   * Get chat history by user and character
   */
  async getChatHistory(
    userId: string,
    characterId: string
  ): Promise<ChatHistoryRecord | null> {
    const db = await this.init();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction([STORES.CHAT_HISTORY], 'readonly');
      const store = transaction.objectStore(STORES.CHAT_HISTORY);
      const request = store.getAll();

      request.onerror = () => reject(request.error);
      request.onsuccess = () => {
        const records = request.result || [];
        const history = records.find(
          (r) => r.userId === userId && r.characterId === characterId
        );
        resolve(history || null);
      };
    });
  }

  /**
   * Save user progress
   */
  async saveUserProgress(progress: UserProgressRecord): Promise<void> {
    const db = await this.init();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction([STORES.USER_PROGRESS], 'readwrite');
      const store = transaction.objectStore(STORES.USER_PROGRESS);
      const request = store.put(progress);

      request.onerror = () => reject(request.error);
      request.onsuccess = () => resolve();
    });
  }

  /**
   * Get user progress
   */
  async getUserProgress(userId: string): Promise<UserProgressRecord | null> {
    const db = await this.init();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction([STORES.USER_PROGRESS], 'readonly');
      const store = transaction.objectStore(STORES.USER_PROGRESS);
      const request = store.get(userId);

      request.onerror = () => reject(request.error);
      request.onsuccess = () => resolve(request.result || null);
    });
  }

  /**
   * Save character memory
   */
  async saveMemory(memory: MemoryRecord): Promise<void> {
    const db = await this.init();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction([STORES.MEMORY], 'readwrite');
      const store = transaction.objectStore(STORES.MEMORY);
      const request = store.put(memory);

      request.onerror = () => reject(request.error);
      request.onsuccess = () => resolve();
    });
  }

  /**
   * Get character memory
   */
  async getMemory(
    userId: string,
    characterId: string
  ): Promise<MemoryRecord | null> {
    const db = await this.init();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction([STORES.MEMORY], 'readonly');
      const store = transaction.objectStore(STORES.MEMORY);
      const request = store.get([userId, characterId]);

      request.onerror = () => reject(request.error);
      request.onsuccess = () => resolve(request.result || null);
    });
  }

  /**
   * Clear all data (for logout or reset)
   */
  async clearAllData(): Promise<void> {
    const db = await this.init();
    return new Promise((resolve, reject) => {
      const storeNames = [
        STORES.MESSAGES,
        STORES.CHAT_HISTORY,
        STORES.USER_PROGRESS,
        STORES.MEMORY,
      ];
      
      const transaction = db.transaction(storeNames, 'readwrite');
      let cleared = 0;

      storeNames.forEach((storeName) => {
        const store = transaction.objectStore(storeName);
        const request = store.clear();
        
        request.onsuccess = () => {
          cleared++;
          if (cleared === storeNames.length) resolve();
        };
        request.onerror = () => reject(request.error);
      });
    });
  }

  /**
   * Delete old messages (keep last 30 days)
   */
  async pruneOldMessages(daysToKeep: number = 30): Promise<number> {
    const db = await this.init();
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - daysToKeep);

    return new Promise((resolve, reject) => {
      const transaction = db.transaction([STORES.MESSAGES], 'readwrite');
      const store = transaction.objectStore(STORES.MESSAGES);
      const index = store.index('timestamp');
      const request = index.openCursor();
      
      let deleted = 0;

      request.onsuccess = (event) => {
        const cursor = (event.target as IDBRequest<IDBCursorWithValue>).result;
        if (cursor) {
          const message = cursor.value as Message;
          if (new Date(message.timestamp) < cutoffDate) {
            cursor.delete();
            deleted++;
          }
          cursor.continue();
        } else {
          resolve(deleted);
        }
      };

      request.onerror = () => reject(request.error);
    });
  }
}

// Export singleton instance
export const indexedDBService = new IndexedDBService();

