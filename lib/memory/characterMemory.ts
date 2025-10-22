/**
 * Character Memory System
 * Tracks conversation topics and user facts for personalized responses
 */

import { indexedDBService, MemoryRecord } from '@/lib/storage/indexedDB';
import { Message } from '@/types';

export interface Topic {
  name: string;
  mentionedAt: Date;
  relevance: number;
}

export interface UserFact {
  fact: string;
  confidence: number;
  learnedAt: Date;
}

export class CharacterMemoryManager {
  private userId: string;
  private characterId: string;

  constructor(userId: string, characterId: string) {
    this.userId = userId;
    this.characterId = characterId;
  }

  /**
   * Extract topics from conversation
   */
  async extractTopics(messages: Message[]): Promise<Topic[]> {
    // Simple keyword-based topic extraction
    // In production, you'd use NLP/LLM for better extraction
    const topicKeywords = {
      work: ['job', 'work', 'office', 'career', 'business', 'project'],
      family: ['family', 'parents', 'siblings', 'children', 'mom', 'dad'],
      hobbies: ['hobby', 'enjoy', 'fun', 'play', 'watch', 'read', 'music'],
      food: ['food', 'eat', 'restaurant', 'cook', 'meal', 'lunch', 'dinner'],
      travel: ['travel', 'trip', 'vacation', 'visit', 'journey', 'tour'],
      health: ['health', 'fitness', 'gym', 'exercise', 'wellness', 'doctor'],
      education: ['study', 'school', 'college', 'learn', 'education', 'course'],
      technology: ['tech', 'computer', 'phone', 'software', 'app', 'coding'],
      movies: ['movie', 'film', 'cinema', 'watch', 'series', 'show'],
      sports: ['sport', 'cricket', 'football', 'game', 'match', 'play'],
      love: ['love', 'relationship', 'dating', 'partner', 'romantic'],
      friends: ['friend', 'buddy', 'pal', 'mate', 'hang out'],
    };

    const topicCounts: Record<string, number> = {};
    const recentMessages = messages.slice(-20); // Last 20 messages

    recentMessages.forEach((msg) => {
      const content = msg.content.toLowerCase();
      
      Object.entries(topicKeywords).forEach(([topic, keywords]) => {
        keywords.forEach((keyword) => {
          if (content.includes(keyword)) {
            topicCounts[topic] = (topicCounts[topic] || 0) + 1;
          }
        });
      });
    });

    // Convert to topics array and sort by relevance
    const topics: Topic[] = Object.entries(topicCounts)
      .map(([name, count]) => ({
        name,
        mentionedAt: new Date(),
        relevance: count,
      }))
      .sort((a, b) => b.relevance - a.relevance)
      .slice(0, 3); // Keep top 3 topics

    return topics;
  }

  /**
   * Extract user facts from conversation
   */
  async extractUserFacts(messages: Message[]): Promise<Record<string, UserFact>> {
    const facts: Record<string, UserFact> = {};
    
    // Simple pattern matching for facts
    // In production, use NLP/LLM for better extraction
    const patterns = [
      { key: 'name', regex: /my name is (\w+)/i },
      { key: 'age', regex: /i am (\d+) years? old/i },
      { key: 'location', regex: /i live in (\w+)/i },
      { key: 'occupation', regex: /i (?:am a|work as) (\w+)/i },
      { key: 'favorite_color', regex: /my favorite colou?r is (\w+)/i },
      { key: 'favorite_food', regex: /i love (\w+) food/i },
      { key: 'pet', regex: /i have a (\w+)/i },
    ];

    messages
      .filter((m) => m.senderType === 'user')
      .forEach((msg) => {
        patterns.forEach(({ key, regex }) => {
          const match = msg.content.match(regex);
          if (match) {
            facts[key] = {
              fact: match[1],
              confidence: 0.8,
              learnedAt: msg.timestamp,
            };
          }
        });
      });

    return facts;
  }

  /**
   * Update memory with new conversation data
   */
  async updateMemory(messages: Message[]): Promise<void> {
    const topics = await this.extractTopics(messages);
    const userFacts = await this.extractUserFacts(messages);

    // Load existing memory
    const existingMemory = await indexedDBService.getMemory(
      this.userId,
      this.characterId
    );

    // Merge with existing data
    const mergedFacts = existingMemory
      ? { ...existingMemory.userFacts, ...userFacts }
      : userFacts;

    const memory: MemoryRecord = {
      userId: this.userId,
      characterId: this.characterId,
      topics,
      userFacts: mergedFacts,
      lastUpdated: new Date(),
    };

    await indexedDBService.saveMemory(memory);
  }

  /**
   * Get memory for context injection
   */
  async getMemory(): Promise<MemoryRecord | null> {
    return await indexedDBService.getMemory(this.userId, this.characterId);
  }

  /**
   * Build context string for system prompt
   */
  async buildContextString(): Promise<string> {
    const memory = await this.getMemory();
    
    if (!memory) return '';

    const contextParts: string[] = [];

    // Add topics
    if (memory.topics.length > 0) {
      const topicNames = memory.topics.map((t) => t.name).join(', ');
      contextParts.push(`Recent topics discussed: ${topicNames}`);
    }

    // Add user facts
    const factEntries = Object.entries(memory.userFacts);
    if (factEntries.length > 0) {
      const factsText = factEntries
        .map(([key, { fact }]) => `${key}: ${fact}`)
        .join(', ');
      contextParts.push(`User information: ${factsText}`);
    }

    return contextParts.join('. ');
  }

  /**
   * Clear memory (for testing or reset)
   */
  async clearMemory(): Promise<void> {
    const emptyMemory: MemoryRecord = {
      userId: this.userId,
      characterId: this.characterId,
      topics: [],
      userFacts: {},
      lastUpdated: new Date(),
    };

    await indexedDBService.saveMemory(emptyMemory);
  }
}

/**
 * Hook for using character memory in components
 */
export const useCharacterMemory = (userId: string, characterId: string) => {
  const manager = new CharacterMemoryManager(userId, characterId);

  return {
    updateMemory: (messages: Message[]) => manager.updateMemory(messages),
    getMemory: () => manager.getMemory(),
    buildContext: () => manager.buildContextString(),
    clearMemory: () => manager.clearMemory(),
  };
};

