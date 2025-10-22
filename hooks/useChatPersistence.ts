/**
 * Hook for chat persistence using IndexedDB
 * Automatically saves and loads chat history
 */

import { useEffect } from 'react';
import { useChatStore } from '@/lib/store';
import { indexedDBService } from '@/lib/storage/indexedDB';
import { Message } from '@/types';

export const useChatPersistence = (characterId: string, userId: string = 'anonymous') => {
  const { messages, addMessage, setMessages } = useChatStore();

  // Load messages from IndexedDB on mount
  useEffect(() => {
    const loadMessages = async () => {
      try {
        const savedMessages = await indexedDBService.getMessagesByCharacter(characterId);
        if (savedMessages.length > 0) {
          // Only set if we don't already have messages loaded
          const currentMessages = messages.filter(m => m.avatarId === characterId);
          if (currentMessages.length === 0) {
            setMessages([...messages, ...savedMessages]);
          }
        }
      } catch (error) {
        console.error('Failed to load messages from IndexedDB:', error);
      }
    };

    loadMessages();
  }, [characterId]); // eslint-disable-line react-hooks/exhaustive-deps

  // Save messages to IndexedDB whenever they change
  useEffect(() => {
    const characterMessages = messages.filter(m => m.avatarId === characterId);
    
    if (characterMessages.length === 0) return;

    const saveMessages = async () => {
      try {
        // Save individual messages
        const lastMessage = characterMessages[characterMessages.length - 1];
        if (lastMessage) {
          await indexedDBService.saveMessage(lastMessage);
        }

        // Update chat history record
        const chatHistory = {
          id: `${userId}-${characterId}`,
          userId,
          characterId,
          messages: characterMessages,
          lastMessageAt: new Date(),
          createdAt: characterMessages[0]?.timestamp || new Date(),
          updatedAt: new Date(),
        };

        await indexedDBService.saveChatHistory(chatHistory);
      } catch (error) {
        console.error('Failed to save messages to IndexedDB:', error);
      }
    };

    // Debounce save to avoid too many writes
    const timeoutId = setTimeout(saveMessages, 500);
    return () => clearTimeout(timeoutId);
  }, [messages, characterId, userId]);

  return {
    saveMessage: async (message: Message) => {
      addMessage(message);
      try {
        await indexedDBService.saveMessage(message);
      } catch (error) {
        console.error('Failed to save message:', error);
      }
    },
  };
};

