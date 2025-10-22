/**
 * Hook for realistic typing delay
 * Calculates delay based on message length
 */

import { useState, useEffect } from 'react';

interface UseTypingDelayOptions {
  messageLength: number;
  minDelay?: number; // minimum delay in ms
  maxDelay?: number; // maximum delay in ms
  speedPerChar?: number; // ms per character
}

export const useTypingDelay = ({
  messageLength,
  minDelay = 500,
  maxDelay = 3000,
  speedPerChar = 50,
}: UseTypingDelayOptions) => {
  const [isTyping, setIsTyping] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Calculate realistic typing delay
    let delay = messageLength * speedPerChar;
    
    // Add some randomness (±20%)
    const randomFactor = 0.8 + Math.random() * 0.4;
    delay = Math.floor(delay * randomFactor);
    
    // Clamp between min and max
    delay = Math.max(minDelay, Math.min(maxDelay, delay));

    // Update progress
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        const next = prev + 5;
        return next >= 100 ? 100 : next;
      });
    }, delay / 20);

    // Complete typing
    const timer = setTimeout(() => {
      setIsTyping(false);
      setProgress(100);
    }, delay);

    return () => {
      clearTimeout(timer);
      clearInterval(progressInterval);
    };
  }, [messageLength, minDelay, maxDelay, speedPerChar]);

  return { isTyping, progress, delay: messageLength * speedPerChar };
};

