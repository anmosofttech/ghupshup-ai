'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

interface TypingIndicatorProps {
  avatarName: string;
  avatarColor: string;
  avatarImageUrl?: string;
  typingText?: string;
}

export function TypingIndicator({ 
  avatarName, 
  avatarColor,
  avatarImageUrl,
  typingText = 'typing',
}: TypingIndicatorProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -10, scale: 0.95 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="flex gap-3 mb-6"
    >
      <motion.div
        initial={{ scale: 0.8 }}
        animate={{ scale: 1 }}
        className="relative"
      >
        <Avatar className={`w-9 h-9 shrink-0 bg-gradient-to-br ${avatarColor} ring-2 ring-primary/20 overflow-hidden`}>
          {avatarImageUrl && 
           avatarImageUrl !== '/avatars/luna.png' && 
           avatarImageUrl !== '/avatars/nova.png' ? (
            <Image
              src={avatarImageUrl}
              alt={avatarName}
              fill
              className="object-cover object-top"
              sizes="36px"
            />
          ) : (
            <AvatarFallback className="text-white text-sm">{avatarName.charAt(0)}</AvatarFallback>
          )}
        </Avatar>
        
        {/* Pulsing ring animation */}
        <motion.div
          className="absolute inset-0 rounded-full border-2 border-primary/30"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.5, 0, 0.5],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </motion.div>

      <div className="flex flex-col gap-1">
        <div className="bg-card border border-border/50 rounded-2xl rounded-tl-none px-4 py-3 shadow-sm">
          <div className="flex gap-1.5">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="w-2 h-2 bg-primary/60 rounded-full"
                animate={{
                  y: [0, -6, 0],
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 0.6,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: i * 0.15,
                }}
              />
            ))}
          </div>
        </div>
        
        {/* Typing text */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-xs text-muted-foreground ml-2"
        >
          {avatarName} is {typingText}...
        </motion.p>
      </div>
    </motion.div>
  );
}

