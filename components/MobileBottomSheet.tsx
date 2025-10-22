/**
 * Mobile Bottom Sheet Component
 * Shows character details on mobile devices
 */

'use client';

import { motion, AnimatePresence, PanInfo } from 'framer-motion';
import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { X, ChevronDown, Users, MessageCircle, Sparkles } from 'lucide-react';
import { Avatar } from '@/types';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface MobileBottomSheetProps {
  isOpen: boolean;
  onClose: () => void;
  avatar: Avatar;
}

export const MobileBottomSheet = ({ isOpen, onClose, avatar }: MobileBottomSheetProps) => {
  const [isDragging, setIsDragging] = useState(false);
  const constraintsRef = useRef(null);

  // Prevent body scroll when sheet is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleDragEnd = (event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    setIsDragging(false);
    // Close if dragged down more than 100px
    if (info.offset.y > 100) {
      onClose();
    }
  };

  // Generate stats based on avatar ID
  const getAvatarStats = (avatarId: string) => {
    const hash = avatarId.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const views = ((hash % 15) + 10) + '.' + (hash % 9);
    const messages = (hash % 400) + 100;
    return { views: `${views}K`, messages };
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
          />

          {/* Bottom Sheet */}
          <motion.div
            ref={constraintsRef}
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            drag="y"
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={0.2}
            onDragStart={() => setIsDragging(true)}
            onDragEnd={handleDragEnd}
            className="fixed bottom-0 left-0 right-0 bg-card rounded-t-3xl z-50 max-h-[85vh] overflow-hidden shadow-2xl lg:hidden"
          >
            {/* Drag Handle */}
            <div className="flex justify-center pt-3 pb-2 cursor-grab active:cursor-grabbing">
              <div className="w-12 h-1.5 bg-muted-foreground/30 rounded-full" />
            </div>

            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-background/80 backdrop-blur-sm"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Content */}
            <div className="overflow-y-auto max-h-[calc(85vh-2rem)] pb-6">
              {/* Character Image */}
              <div className="relative h-48 overflow-hidden">
                <div className={`absolute inset-0 bg-gradient-to-br ${avatar.color}`}>
                  {avatar.imageUrl && 
                   avatar.imageUrl !== '/avatars/luna.png' && 
                   avatar.imageUrl !== '/avatars/nova.png' ? (
                    <Image
                      src={avatar.imageUrl}
                      alt={avatar.name}
                      fill
                      className="object-cover object-top"
                      sizes="100vw"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-24 h-24 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white text-5xl font-bold border-4 border-white/20">
                        {avatar.name.charAt(0)}
                      </div>
                    </div>
                  )}
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
              </div>

              {/* Character Info */}
              <div className="px-6 space-y-4 -mt-8 relative z-10">
                {/* Name and Stats */}
                <div className="text-center space-y-3">
                  <h2 className="text-2xl font-bold">{avatar.name}</h2>
                  
                  <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground">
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
                <div className="space-y-2">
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
                <div className="space-y-2">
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
                <div className="space-y-2">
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
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

