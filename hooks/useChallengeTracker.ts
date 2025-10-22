/**
 * Challenge Tracker Hook
 * Tracks user actions in chat and completes challenges
 */

import { useState, useEffect, useRef, useCallback } from 'react';
import { useChallenges, Challenge } from '@/lib/challenges/challengeManager';
import { useProgressStore } from '@/lib/progressStore';

interface ChatStats {
  messagesSent: number;
  conversationStartTime: number | null;
  conversationDuration: number;
  charactersChattedWith: Set<string>;
}

export function useChallengeTracker(avatarId: string) {
  const [chatStats, setChatStats] = useState<ChatStats>({
    messagesSent: 0,
    conversationStartTime: null,
    conversationDuration: 0,
    charactersChattedWith: new Set<string>(),
  });

  const [completedChallengeId, setCompletedChallengeId] = useState<string | null>(null);
  const [completedChallenge, setCompletedChallenge] = useState<Challenge | null>(null);
  
  const { trackProgress, getDailyChallenges } = useChallenges();
  const { completedChallenges } = useProgressStore();
  const durationIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Start conversation timer
  useEffect(() => {
    setChatStats((prev) => ({
      ...prev,
      conversationStartTime: Date.now(),
      charactersChattedWith: new Set([...prev.charactersChattedWith, avatarId]),
    }));

    // Update duration every second
    durationIntervalRef.current = setInterval(() => {
      setChatStats((prev) => {
        if (prev.conversationStartTime) {
          const duration = Math.floor((Date.now() - prev.conversationStartTime) / 1000);
          return { ...prev, conversationDuration: duration };
        }
        return prev;
      });
    }, 1000);

    return () => {
      if (durationIntervalRef.current) {
        clearInterval(durationIntervalRef.current);
      }
    };
  }, [avatarId]);

  // Track message sent
  const trackMessageSent = useCallback(() => {
    setChatStats((prev) => {
      const newMessageCount = prev.messagesSent + 1;
      
      // Check for message count challenges
      const completed = trackProgress('message_sent', newMessageCount);
      if (completed.length > 0) {
        const challenges = getDailyChallenges();
        const challenge = challenges.find((c) => c.id === completed[0]);
        if (challenge) {
          setCompletedChallengeId(completed[0]);
          setCompletedChallenge(challenge);
        }
      }

      return {
        ...prev,
        messagesSent: newMessageCount,
      };
    });
  }, [trackProgress, getDailyChallenges]);

  // Check duration challenges
  useEffect(() => {
    if (chatStats.conversationDuration > 0) {
      const completed = trackProgress('conversation_duration', chatStats.conversationDuration);
      if (completed.length > 0) {
        const challenges = getDailyChallenges();
        const challenge = challenges.find((c) => c.id === completed[0]);
        if (challenge) {
          setCompletedChallengeId(completed[0]);
          setCompletedChallenge(challenge);
        }
      }
    }
  }, [chatStats.conversationDuration, trackProgress, getDailyChallenges]);

  // Check character count challenges
  useEffect(() => {
    if (chatStats.charactersChattedWith.size > 0) {
      const completed = trackProgress('characters_chatted', chatStats.charactersChattedWith.size);
      if (completed.length > 0) {
        const challenges = getDailyChallenges();
        const challenge = challenges.find((c) => c.id === completed[0]);
        if (challenge) {
          setCompletedChallengeId(completed[0]);
          setCompletedChallenge(challenge);
        }
      }
    }
  }, [chatStats.charactersChattedWith, trackProgress, getDailyChallenges]);

  // Check time-based challenges
  useEffect(() => {
    const hour = new Date().getHours();
    const completed = trackProgress('time_check', hour);
    if (completed.length > 0) {
      const challenges = getDailyChallenges();
      const challenge = challenges.find((c) => c.id === completed[0]);
      if (challenge) {
        setCompletedChallengeId(completed[0]);
        setCompletedChallenge(challenge);
      }
    }
  }, [trackProgress, getDailyChallenges]);

  const clearCompletedChallenge = useCallback(() => {
    setCompletedChallengeId(null);
    setCompletedChallenge(null);
  }, []);

  return {
    chatStats,
    trackMessageSent,
    completedChallengeId,
    completedChallenge,
    clearCompletedChallenge,
    activeChallenges: getDailyChallenges(),
    completedChallenges,
  };
}

