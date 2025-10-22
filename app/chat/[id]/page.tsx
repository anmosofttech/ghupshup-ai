'use client';

import { useState, useRef, useEffect, useMemo, use } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { getAvatarById } from '@/lib/avatars';
import { useChatStore, useSidebarStore } from '@/lib/store';
import { MessageBubble } from '@/components/MessageBubble';
import { TypingIndicator } from '@/components/TypingIndicator';
import { OfflineIndicator } from '@/components/OfflineIndicator';
import { MobileBottomSheet } from '@/components/MobileBottomSheet';
import { ChallengeNotification } from '@/components/ChallengeNotification';
import { ChallengeSuccessModal } from '@/components/ChallengeSuccessModal';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ArrowLeft, Send, Sparkles, Users, MessageCircle, Info, Trophy } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Message } from '@/types';
import { cn } from '@/lib/utils';
import { useChatPersistence } from '@/hooks/useChatPersistence';
import { useOfflineSync } from '@/hooks/useOfflineSync';
import { useTypingDelay } from '@/hooks/useTypingDelay';
import { useAuth } from '@/contexts/AuthContext';
import { useChallengeTracker } from '@/hooks/useChallengeTracker';
import { useMessageLimit } from '@/hooks/useMessageLimit';
import { MessageLimitModal } from '@/components/MessageLimitModal';

// Generate consistent stats based on avatar ID
function getAvatarStats(avatarId: string) {
  const hash = avatarId.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const views = ((hash % 15) + 10) + '.' + (hash % 9);
  const messages = (hash % 400) + 100;
  return { views: `${views}K`, messages };
}

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function ChatPage({ params }: PageProps) {
  const router = useRouter();
  const resolvedParams = use(params);
  const [isRedirecting, setIsRedirecting] = useState(false);
  const [showBottomSheet, setShowBottomSheet] = useState(false);
  const [showChallengeNotification, setShowChallengeNotification] = useState(true);
  const [showLimitModal, setShowLimitModal] = useState(false);
  
  const avatar = getAvatarById(resolvedParams.id);
  
  const { isTyping, addMessage, setIsTyping, messages: allMessages } = useChatStore();
  const { addRecentChat, updateRecentChat, isOpen: isSidebarOpen } = useSidebarStore();
  const { user } = useAuth();
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  // Hooks for persistence and offline sync
  const { saveMessage } = useChatPersistence(resolvedParams.id);
  const { isOnline, queueSize } = useOfflineSync();
  
  // Challenge tracking
  const {
    trackMessageSent,
    completedChallenge,
    clearCompletedChallenge,
    activeChallenges,
    completedChallenges,
  } = useChallengeTracker(resolvedParams.id);

  // Message limit tracking
  const {
    messageCount,
    maxMessages,
    hasReachedLimit,
    canSendMessage,
    incrementCount,
    remainingMessages,
  } = useMessageLimit(resolvedParams.id, !!user);

  // Get messages for current avatar only
  const messages = useMemo(() => {
    return avatar ? allMessages.filter(msg => msg.avatarId === avatar.id) : [];
  }, [avatar, allMessages]);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // Redirect if avatar not found
  useEffect(() => {
    if (!avatar && !isRedirecting) {
      setIsRedirecting(true);
      router.replace('/');
    }
  }, [avatar, router, isRedirecting]);

  if (!avatar) {
    return (
      <div className="flex items-center justify-center h-screen bg-background">
        <div className="text-center">
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  const handleSend = async () => {
    if (!input.trim() || !avatar) return;

    // Check message limit before sending
    if (!canSendMessage) {
      setShowLimitModal(true);
      return;
    }

    const userMessage: Message = {
      id: Date.now().toString(),
      conversationId: 'temp',
      avatarId: avatar.id,
      senderType: 'user',
      content: input.trim(),
      timestamp: new Date(),
    };

    // Save message with persistence
    await saveMessage(userMessage);
    const messageContent = input.trim();
    setInput('');
    
    // Increment message count
    incrementCount();
    
    // Track message for challenges
    trackMessageSent();
    
    // Calculate realistic typing delay
    const typingDelay = Math.min(
      Math.max(500, messageContent.length * 50),
      3000
    );
    
    setIsTyping(true);

    // Add to recent chats (only if logged in)
    addRecentChat({
      avatarId: avatar.id,
      avatarName: avatar.name,
      lastMessage: messageContent,
      avatarColor: avatar.color,
    }, !!user);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          avatarId: avatar.id,
          message: messageContent,
          conversationHistory: messages.slice(-10), // Last 10 messages for context
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to get response');
      }

      const data = await response.json();

      const avatarMessage: Message = {
        id: (Date.now() + 1).toString(),
        conversationId: 'temp',
        avatarId: avatar.id,
        senderType: 'avatar',
        content: data.message,
        timestamp: new Date(),
      };

      // Save avatar message with persistence
      await saveMessage(avatarMessage);
      
      // Update recent chat with avatar's response (only if logged in)
      updateRecentChat(avatar.id, data.message, !!user);
    } catch (error) {
      console.error('Error sending message:', error);
      const errorContent = error instanceof Error 
        ? error.message 
        : "I'm sorry, I'm having trouble connecting right now. Please try again.";
      
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        conversationId: 'temp',
        avatarId: avatar.id,
        senderType: 'avatar',
        content: errorContent,
        timestamp: new Date(),
      };
      addMessage(errorMessage);
      
      // Update recent chat with error message
      updateRecentChat(avatar.id, errorContent);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {/* Offline Indicator */}
      <OfflineIndicator />
      
      <div className="flex h-[calc(100vh-4rem)] bg-background overflow-hidden">
        {/* Left Side - Chat Area */}
        <div className={cn(
          "flex-1 flex flex-col border-r border-border/50 min-h-0 transition-all duration-300",
          isSidebarOpen ? "md:ml-[280px]" : "md:ml-16"
        )}>
          {/* Chat Header */}
          <div className="border-b border-border/50 bg-card/30 backdrop-blur-xl flex-shrink-0 relative z-10">
            <div className="flex items-center gap-3 px-4 py-3 md:pl-16">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => router.replace('/')}
                className="rounded-full hover:bg-secondary/50 relative z-20"
              >
                <ArrowLeft className="w-5 h-5" />
              </Button>

              <div className={`relative w-10 h-10 rounded-full bg-gradient-to-br ${avatar.color} flex items-center justify-center text-white text-sm font-bold ring-2 ring-primary/20 overflow-hidden`}>
                {avatar.imageUrl && avatar.imageUrl !== '/avatars/avatars/luna.png' && avatar.imageUrl !== '/avatars/nova.png' ? (
                  <Image
                    src={avatar.imageUrl}
                    alt={avatar.name}
                    fill
                    className="object-cover object-top"
                    sizes="40px"
                  />
                ) : (
                  avatar.name.charAt(0)
                )}
              </div>

              <div className="flex-1 min-w-0">
                <h1 className="text-base font-bold truncate">{avatar.name}</h1>
                <p className="text-xs text-muted-foreground/70 truncate">
                  {isOnline ? 'Online' : 'Offline'}
                  {queueSize > 0 && ` • ${queueSize} queued`}
                </p>
              </div>
              
              {/* Message Count Badge */}
              <Badge 
                variant={remainingMessages <= 1 ? "destructive" : remainingMessages <= 5 ? "default" : "secondary"}
                className="text-xs px-2 py-1"
              >
                {remainingMessages}/{maxMessages}
              </Badge>
              
              {/* Challenge Toggle Button */}
              {activeChallenges.length > 0 && (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setShowChallengeNotification(!showChallengeNotification)}
                  className={cn(
                    "rounded-full hover:bg-secondary/50 relative",
                    showChallengeNotification && "bg-primary/10"
                  )}
                  title="Toggle Challenges"
                >
                  <Trophy className={cn(
                    "w-5 h-5",
                    showChallengeNotification ? "text-primary" : ""
                  )} />
                  {!showChallengeNotification && (
                    <span className="absolute -top-1 -right-1 w-2 h-2 bg-yellow-500 rounded-full animate-pulse" />
                  )}
                </Button>
              )}
              
              {/* Mobile Info Button */}
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowBottomSheet(true)}
                className="lg:hidden rounded-full hover:bg-secondary/50"
              >
                <Info className="w-5 h-5" />
              </Button>
            </div>
          </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto bg-background scroll-smooth">
          <div className="max-w-3xl mx-auto py-6 px-4">
            {messages.length === 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="py-12 space-y-6"
              >
                <div className="bg-card/50 border border-border/50 rounded-2xl p-6">
                  <p className="text-sm text-muted-foreground mb-4">
                    <span className="font-semibold text-foreground">Intro:</span> {avatar.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {avatar.tags.map((tag, i) => (
                      <Badge key={i} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
                
                <div className="space-y-3">
                  <p className="text-xs text-muted-foreground font-medium px-2">Start the conversation:</p>
                  <div className="flex flex-wrap gap-2">
                    {avatar.id === 'luna' ? (
                      <>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          onClick={() => setInput("What's your favorite book?")}
                          className="rounded-full border-border/50 hover:border-primary/50 hover:bg-primary/5 text-xs"
                        >
                          📚 What&apos;s your favorite book?
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          onClick={() => setInput("Tell me about yourself")}
                          className="rounded-full border-border/50 hover:border-primary/50 hover:bg-primary/5 text-xs"
                        >
                          ✨ Tell me about yourself
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          onClick={() => setInput("How was your day?")}
                          className="rounded-full border-border/50 hover:border-primary/50 hover:bg-primary/5 text-xs"
                        >
                          💭 How was your day?
                        </Button>
                      </>
                    ) : (
                      <>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          onClick={() => setInput("Help me brainstorm ideas")}
                          className="rounded-full border-border/50 hover:border-primary/50 hover:bg-primary/5 text-xs"
                        >
                          💡 Help me brainstorm ideas
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          onClick={() => setInput("I need creative inspiration")}
                          className="rounded-full border-border/50 hover:border-primary/50 hover:bg-primary/5 text-xs"
                        >
                          ⚡ I need creative inspiration
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          onClick={() => setInput("What's trending in design?")}
                          className="rounded-full border-border/50 hover:border-primary/50 hover:bg-primary/5 text-xs"
                        >
                          🎨 What&apos;s trending in design?
                        </Button>
                      </>
                    )}
                  </div>
                </div>
              </motion.div>
            )}

            {messages.map((message) => (
              <MessageBubble
                key={message.id}
                message={message}
                avatarName={avatar.name}
                avatarColor={avatar.color}
                avatarImageUrl={avatar.imageUrl}
              />
            ))}

            <AnimatePresence>
              {isTyping && (
                <TypingIndicator
                  avatarName={avatar.name}
                  avatarColor={avatar.color}
                  avatarImageUrl={avatar.imageUrl}
                />
              )}
            </AnimatePresence>
            
            {/* Scroll anchor */}
            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Input Area - Fixed at bottom */}
        <div className="border-t border-border/50 bg-card/30 backdrop-blur-xl shrink-0">
          <div className="px-4 py-4">
            <div className="flex gap-3 items-end">
              <div className="flex-1 relative">
                <Input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder={`Message ${avatar.name}...`}
                  className="pr-4 h-11 rounded-2xl bg-secondary/50 border-border/50 focus:border-primary/50 transition-colors w-full"
                  disabled={isTyping}
                />
              </div>
              <Button
                onClick={handleSend}
                disabled={!input.trim() || isTyping}
                size="icon"
                className="shrink-0 h-11 w-11 rounded-full bg-primary hover:bg-primary/90 shadow-lg shadow-primary/25 disabled:opacity-50 disabled:shadow-none"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Character Profile */}
      <div className="hidden lg:flex lg:w-[400px] xl:w-[480px] flex-col bg-card/30">
        {/* Character Image */}
        <div className="relative h-[45%] overflow-hidden">
          <div className={`absolute inset-0 bg-gradient-to-br ${avatar.color}`}>
            {avatar.imageUrl && avatar.imageUrl !== '/avatars/luna.png' && avatar.imageUrl !== '/avatars/nova.png' ? (
              <Image
                src={avatar.imageUrl}
                alt={avatar.name}
                fill
                className="object-cover object-top"
                sizes="480px"
                priority
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-48 h-48 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white text-8xl font-bold border-4 border-white/20">
                  {avatar.name.charAt(0)}
                </div>
              </div>
            )}
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-card/80 via-transparent to-transparent" />
        </div>

        {/* Character Info */}
        <div className="flex-1 p-6 space-y-6 overflow-y-auto">
          {/* Name and Stats */}
          <div className="text-center space-y-4">
            <h2 className="text-3xl font-bold">{avatar.name}</h2>
            
            <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground" suppressHydrationWarning>
              <div className="flex items-center gap-1">
                <Users className="w-4 h-4" />
                <span>{getAvatarStats(avatar.id).views}</span>
              </div>
              <div className="w-1 h-1 rounded-full bg-muted-foreground/50" />
              <div className="flex items-center gap-1">
                <MessageCircle className="w-4 h-4" />
                <span>{getAvatarStats(avatar.id).messages}</span>
              </div>
            </div>

            <Button className="w-full rounded-full bg-primary hover:bg-primary/90">
              <Sparkles className="w-4 h-4 mr-2" />
              Follow
            </Button>
          </div>

          {/* About Section */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
              About
            </h3>
            <div className="bg-background/50 rounded-xl p-4 space-y-3">
              <p className="text-sm leading-relaxed">{avatar.description}</p>
              <div className="pt-2 border-t border-border/50">
                <p className="text-xs text-muted-foreground mb-2">Personality</p>
                <p className="text-sm">{avatar.personality}</p>
              </div>
            </div>
          </div>

          {/* Tags */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
              Traits
            </h3>
            <div className="flex flex-wrap gap-2">
              {avatar.tags.map((tag, i) => (
                <Badge key={i} variant="secondary" className="text-xs px-3 py-1">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>

          {/* Mood Indicator */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
              Current Mood
            </h3>
            <div className="bg-background/50 rounded-xl p-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">Friendly & Welcoming</p>
                  <p className="text-xs text-muted-foreground">Ready to chat!</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Mobile Bottom Sheet */}
      <MobileBottomSheet
        isOpen={showBottomSheet}
        onClose={() => setShowBottomSheet(false)}
        avatar={avatar}
      />
    </div>
    
    {/* Challenge Notification */}
    {showChallengeNotification && activeChallenges.length > 0 && (
      <ChallengeNotification
        challenges={activeChallenges}
        completedChallenges={completedChallenges}
        onClose={() => setShowChallengeNotification(false)}
      />
    )}
    
    {/* Challenge Success Modal */}
    <ChallengeSuccessModal
      isOpen={!!completedChallenge}
      challenge={completedChallenge}
      onClose={clearCompletedChallenge}
    />
    
    {/* Message Limit Modal */}
    <MessageLimitModal
      isOpen={showLimitModal}
      onClose={() => setShowLimitModal(false)}
      isLoggedIn={!!user}
      messageCount={messageCount}
      maxMessages={maxMessages}
    />
    </>
  );
}

