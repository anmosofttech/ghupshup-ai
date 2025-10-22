/**
 * Animated Message Component
 * Provides smooth animations for message appearance with typing effect
 */

'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MessageBubble } from '@/components/MessageBubble';
import { Message } from '@/types';

interface AnimatedMessageProps {
  message: Message;
  avatarName: string;
  avatarColor: string;
  avatarImageUrl?: string;
  typingSpeed?: number; // milliseconds per character
  enableTypingEffect?: boolean;
}

export const AnimatedMessage = ({
  message,
  avatarName,
  avatarColor,
  avatarImageUrl,
  typingSpeed = 30,
  enableTypingEffect = true,
}: AnimatedMessageProps) => {
  const [displayedContent, setDisplayedContent] = useState('');
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    // Only show typing effect for avatar messages
    if (message.senderType === 'user' || !enableTypingEffect) {
      setDisplayedContent(message.content);
      setIsComplete(true);
      return;
    }

    let currentIndex = 0;
    const content = message.content;

    const interval = setInterval(() => {
      if (currentIndex <= content.length) {
        setDisplayedContent(content.slice(0, currentIndex));
        currentIndex++;
      } else {
        setIsComplete(true);
        clearInterval(interval);
      }
    }, typingSpeed);

    return () => clearInterval(interval);
  }, [message, typingSpeed, enableTypingEffect]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ 
        duration: 0.4,
        ease: [0.23, 1, 0.32, 1], // Custom easing for smooth entry
      }}
    >
      <MessageBubble
        message={{
          ...message,
          content: displayedContent,
        }}
        avatarName={avatarName}
        avatarColor={avatarColor}
        avatarImageUrl={avatarImageUrl}
      />
      
      {/* Typing cursor for avatar messages */}
      {!isComplete && message.senderType === 'avatar' && (
        <motion.span
          animate={{ opacity: [1, 0, 1] }}
          transition={{ duration: 0.8, repeat: Infinity }}
          className="inline-block w-1 h-4 bg-primary ml-1"
        />
      )}
    </motion.div>
  );
};

