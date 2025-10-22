export type AvatarCategory = 
  | '⭐ Recommend'
  | 'Play & Fun'
  | 'Helper'
  | 'Original'
  | 'Anime & Game'
  | 'Fiction & Media';

export interface Avatar {
  id: string;
  name: string;
  description: string;
  personality: string;
  systemPrompt: string;
  imageUrl: string;
  tags: string[];
  color: string;
  category: AvatarCategory;
  accent?: 'neutral' | 'hinglish' | 'bengali' | 'tamil' | 'punjabi' | 'marathi';
}

export interface Message {
  id: string;
  conversationId: string;
  avatarId: string;
  senderType: 'user' | 'avatar';
  content: string;
  timestamp: Date;
}

export interface Conversation {
  id: string;
  userId: string;
  avatarId: string;
  createdAt: Date;
  updatedAt: Date;
  messages: Message[];
}

export interface User {
  id: string;
  email: string;
  username: string;
  createdAt: Date;
}

