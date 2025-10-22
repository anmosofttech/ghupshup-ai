'use client';

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, MessageCircle, Users, Pause, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar } from '@/types';
import { cn } from '@/lib/utils';

interface FeaturedCarouselProps {
  avatars: Avatar[];
}

// Generate consistent stats based on avatar ID
function getAvatarStats(avatarId: string) {
  const hash = avatarId.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const views = (hash % 150) + 50; // Between 50-200K
  return `${views}K`;
}

export function FeaturedCarousel({ avatars }: FeaturedCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const autoPlayRef = useRef<NodeJS.Timeout | null>(null);
  const pauseTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlaying) return;

    autoPlayRef.current = setInterval(() => {
      setCurrentIndex((prevIndex) => {
        const nextIndex = prevIndex + 1;
        if (nextIndex >= avatars.length) return 0;
        return nextIndex;
      });
    }, 4000); // Auto-scroll every 4 seconds

    return () => {
      if (autoPlayRef.current) {
        clearInterval(autoPlayRef.current);
      }
    };
  }, [isAutoPlaying, avatars.length]);

  // Pause auto-play and resume after delay
  const handleUserInteraction = () => {
    setIsAutoPlaying(false);
    
    // Clear existing pause timeout
    if (pauseTimeoutRef.current) {
      clearTimeout(pauseTimeoutRef.current);
    }

    // Resume auto-play after 8 seconds of no interaction
    pauseTimeoutRef.current = setTimeout(() => {
      setIsAutoPlaying(true);
    }, 8000);
  };

  const paginate = (newDirection: number) => {
    handleUserInteraction();
    setCurrentIndex((prevIndex) => {
      const nextIndex = prevIndex + newDirection;
      if (nextIndex < 0) return avatars.length - 1;
      if (nextIndex >= avatars.length) return 0;
      return nextIndex;
    });
  };

  const getVisibleCards = () => {
    const visible = [];
    for (let i = -2; i <= 2; i++) {
      const index = (currentIndex + i + avatars.length) % avatars.length;
      visible.push({ avatar: avatars[index], offset: i, uniqueKey: `${avatars[index].id}-${i}` });
    }
    return visible;
  };

  const currentAvatar = avatars[currentIndex];

  return (
    <div className="relative w-full">
      {/* Carousel Container */}
      <div className="relative h-[480px] flex items-center justify-center perspective-2000 overflow-hidden rounded-3xl">
        {/* Blurred Background */}
        <motion.div
          key={`bg-${currentAvatar.id}`}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1.2 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="absolute inset-0 -z-10"
        >
          {/* Background Image with Blur */}
          {currentAvatar.imageUrl &&
          currentAvatar.imageUrl !== '/avatars/luna.png' &&
          currentAvatar.imageUrl !== '/avatars/nova.png' ? (
            <div className="absolute inset-0">
              <Image
                src={currentAvatar.imageUrl}
                alt=""
                fill
                className="object-cover"
                sizes="100vw"
                priority
              />
            </div>
          ) : (
            <div className={`absolute inset-0 bg-gradient-to-br ${currentAvatar.color}`} />
          )}
          
          {/* Blur and Overlay Effects */}
          <div className="absolute inset-0 backdrop-blur-3xl bg-black/60" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/40" />
          
          {/* Animated Gradient Orbs */}
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        </motion.div>

        <div className="relative w-full max-w-6xl h-full flex items-center justify-center preserve-3d">
          {getVisibleCards().map(({ avatar, offset, uniqueKey }) => {
            const isCurrent = offset === 0;
            const isAdjacent = Math.abs(offset) === 1;
            const isVisible = Math.abs(offset) <= 2;

            if (!isVisible) return null;

            // Calculate transform based on position
            const scale = isCurrent ? 1 : isAdjacent ? 0.85 : 0.7;
            const translateX = offset * (isCurrent ? 0 : isAdjacent ? 320 : 450);
            const translateZ = isCurrent ? 0 : isAdjacent ? -100 : -200;
            const rotateY = offset * (isCurrent ? 0 : isAdjacent ? 15 : 25);
            const opacity = isCurrent ? 1 : isAdjacent ? 0.7 : 0.4;

            return (
              <motion.div
                key={uniqueKey}
                className="absolute"
                initial={false}
                animate={{
                  x: translateX,
                  z: translateZ,
                  scale,
                  rotateY,
                  opacity,
                }}
                transition={{
                  duration: 0.5,
                  ease: [0.32, 0.72, 0, 1],
                }}
                style={{
                  transformStyle: 'preserve-3d',
                  zIndex: isCurrent ? 10 : isAdjacent ? 5 : 1,
                }}
              >
                <div
                  className={cn(
                    'w-[280px] rounded-2xl overflow-hidden border transition-all duration-300',
                    isCurrent
                      ? 'border-primary/50 shadow-2xl shadow-primary/20'
                      : 'border-border/30 shadow-lg'
                  )}
                  onClick={() => {
                    if (!isCurrent) {
                      paginate(offset > 0 ? 1 : -1);
                    }
                  }}
                >
                  <div className="bg-card/95 backdrop-blur-sm">
                    {/* Character Image */}
                    <div
                      className={`relative h-[340px] bg-gradient-to-br ${avatar.color} overflow-hidden`}
                    >
                      {avatar.imageUrl &&
                      avatar.imageUrl !== '/avatars/luna.png' &&
                      avatar.imageUrl !== '/avatars/nova.png' ? (
                        <Image
                          src={avatar.imageUrl}
                          alt={avatar.name}
                          fill
                          className="object-cover object-top"
                          sizes="280px"
                          priority={isCurrent}
                        />
                      ) : (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-32 h-32 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white text-5xl font-bold border border-white/20">
                            {avatar.name.charAt(0)}
                          </div>
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                      {/* Stats Badge */}
                      <div className="absolute top-3 left-3">
                        <div className="flex items-center gap-1 bg-black/50 backdrop-blur-md px-2.5 py-1.5 rounded-full text-white text-xs font-medium">
                          <Users className="w-3 h-3" />
                          <span suppressHydrationWarning>{getAvatarStats(avatar.id)}</span>
                        </div>
                      </div>

                      {/* Character Info Overlay */}
                      <div className="absolute bottom-0 left-0 right-0 p-4">
                        <h3 className="text-white font-bold text-xl mb-1">{avatar.name}</h3>
                        <p className="text-white/80 text-sm line-clamp-2 mb-3">
                          {avatar.description}
                        </p>

                        {/* Tags */}
                        {isCurrent && (
                          <div className="flex flex-wrap gap-1.5 mb-3">
                            {avatar.tags.slice(0, 3).map((tag, i) => (
                              <Badge
                                key={i}
                                variant="secondary"
                                className="text-xs px-2 py-0.5 bg-white/20 backdrop-blur-sm text-white border-white/30"
                              >
                                {tag}
                              </Badge>
                            ))}
                          </div>
                        )}

                        {/* Chat Now Button */}
                        {isCurrent && (
                          <Link href={`/chat/${avatar.id}`} prefetch={false}>
                            <Button
                              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground transition-all duration-300 group/btn shadow-lg shadow-primary/25"
                              size="sm"
                            >
                              <MessageCircle className="w-4 h-4 mr-2 group-hover/btn:scale-110 transition-transform" />
                              Chat Now
                            </Button>
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Navigation Arrows */}
      <Button
        variant="ghost"
        size="icon"
        onClick={() => paginate(-1)}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-background/80 backdrop-blur-sm border border-border/50 hover:bg-background hover:border-primary/50 shadow-lg"
      >
        <ChevronLeft className="w-6 h-6" />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        onClick={() => paginate(1)}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-background/80 backdrop-blur-sm border border-border/50 hover:bg-background hover:border-primary/50 shadow-lg"
      >
        <ChevronRight className="w-6 h-6" />
      </Button>

      {/* Dots Indicator with Play/Pause */}
      <div className="flex justify-center items-center gap-4 mt-6">
        {/* Dots */}
        <div className="flex gap-2">
          {avatars.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                handleUserInteraction();
                setCurrentIndex(index);
              }}
              className={cn(
                'h-2 rounded-full transition-all duration-300',
                index === currentIndex
                  ? 'w-8 bg-primary'
                  : 'w-2 bg-muted-foreground/30 hover:bg-muted-foreground/50'
              )}
            />
          ))}
        </div>

        {/* Play/Pause Button */}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => {
            setIsAutoPlaying(!isAutoPlaying);
            if (pauseTimeoutRef.current) {
              clearTimeout(pauseTimeoutRef.current);
            }
          }}
          className="w-8 h-8 rounded-full hover:bg-secondary/50"
          title={isAutoPlaying ? 'Pause auto-scroll' : 'Resume auto-scroll'}
        >
          {isAutoPlaying ? (
            <Pause className="w-4 h-4" />
          ) : (
            <Play className="w-4 h-4" />
          )}
        </Button>
      </div>
    </div>
  );
}

