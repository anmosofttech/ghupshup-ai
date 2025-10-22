'use client';

import { Message } from '@/types';
import { motion } from 'framer-motion';
import { format } from 'date-fns';
import Image from 'next/image';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { User, Bot } from 'lucide-react';

interface MessageBubbleProps {
  message: Message;
  avatarName?: string;
  avatarColor?: string;
  avatarImageUrl?: string;
}

export function MessageBubble({ message, avatarName, avatarColor, avatarImageUrl }: MessageBubbleProps) {
  const isUser = message.senderType === 'user';
  const hasValidImage = avatarImageUrl && avatarImageUrl !== '/avatars/luna.png' && avatarImageUrl !== '/avatars/nova.png';

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`flex gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'} mb-6`}
    >
      {/* Avatar */}
      <Avatar className={`relative w-9 h-9 shrink-0 ring-2 overflow-hidden ${!isUser && avatarColor ? `bg-gradient-to-br ${avatarColor} ring-primary/20` : 'bg-primary ring-primary/30'}`}>
        {!isUser && hasValidImage ? (
          <Image
            src={avatarImageUrl}
            alt={avatarName || 'Avatar'}
            fill
            className="object-cover object-top"
            sizes="36px"
          />
        ) : (
          <AvatarFallback className="text-white text-sm">
            {isUser ? (
              <User className="w-4 h-4" />
            ) : (
              avatarName?.charAt(0) || <Bot className="w-4 h-4" />
            )}
          </AvatarFallback>
        )}
      </Avatar>

      {/* Message Content */}
      <div className={`flex flex-col max-w-[75%] md:max-w-[65%] ${isUser ? 'items-end' : 'items-start'}`}>
        <div
          className={`rounded-2xl px-4 py-3 shadow-sm ${
            isUser
              ? 'bg-primary text-primary-foreground rounded-tr-none shadow-primary/10'
              : 'bg-card border border-border/50 rounded-tl-none'
          }`}
        >
          <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
        </div>
        <span className="text-xs text-muted-foreground/70 mt-1.5 px-2">
          {format(new Date(message.timestamp), 'HH:mm')}
        </span>
      </div>
    </motion.div>
  );
}

