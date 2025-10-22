/**
 * Message Limit Hook
 * Tracks and manages message limits per avatar for logged-in and anonymous users
 */

import { useState, useEffect } from 'react';

const MESSAGE_LIMIT_KEY = 'gupshup_message_limits';

interface MessageLimits {
  [avatarId: string]: {
    count: number;
    timestamp: number;
  };
}

const LIMITS = {
  ANONYMOUS: 3,
  LOGGED_IN: 20,
} as const;

export function useMessageLimit(avatarId: string, isLoggedIn: boolean) {
  const [messageCount, setMessageCount] = useState(0);
  const [hasReachedLimit, setHasReachedLimit] = useState(false);
  const maxMessages = isLoggedIn ? LIMITS.LOGGED_IN : LIMITS.ANONYMOUS;

  // Load message count from localStorage
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const stored = localStorage.getItem(MESSAGE_LIMIT_KEY);
    if (stored) {
      try {
        const limits: MessageLimits = JSON.parse(stored);
        const avatarLimit = limits[avatarId];
        
        if (avatarLimit) {
          // Check if it's been more than 24 hours (for logged-in users)
          const now = Date.now();
          const hoursSince = (now - avatarLimit.timestamp) / (1000 * 60 * 60);
          
          if (isLoggedIn && hoursSince >= 24) {
            // Reset count after 24 hours for logged-in users
            setMessageCount(0);
            updateStoredCount(0);
          } else {
            setMessageCount(avatarLimit.count);
          }
        }
      } catch (error) {
        console.error('Error loading message limits:', error);
      }
    }
  }, [avatarId, isLoggedIn]);

  // Check if limit is reached
  useEffect(() => {
    setHasReachedLimit(messageCount >= maxMessages);
  }, [messageCount, maxMessages]);

  // Update stored count
  const updateStoredCount = (count: number) => {
    if (typeof window === 'undefined') return;

    const stored = localStorage.getItem(MESSAGE_LIMIT_KEY);
    const limits: MessageLimits = stored ? JSON.parse(stored) : {};
    
    limits[avatarId] = {
      count,
      timestamp: Date.now(),
    };
    
    localStorage.setItem(MESSAGE_LIMIT_KEY, JSON.stringify(limits));
  };

  // Increment message count
  const incrementCount = () => {
    const newCount = messageCount + 1;
    setMessageCount(newCount);
    updateStoredCount(newCount);
    return newCount;
  };

  // Reset count (for testing or manual reset)
  const resetCount = () => {
    setMessageCount(0);
    updateStoredCount(0);
  };

  // Check if user can send message
  const canSendMessage = messageCount < maxMessages;

  return {
    messageCount,
    maxMessages,
    hasReachedLimit,
    canSendMessage,
    incrementCount,
    resetCount,
    remainingMessages: Math.max(0, maxMessages - messageCount),
  };
}

