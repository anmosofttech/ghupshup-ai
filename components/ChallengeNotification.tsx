/**
 * Challenge Notification Component
 * Small popup in chat window showing active challenges and progress
 */

'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, ChevronDown, ChevronUp, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Challenge } from '@/lib/challenges/challengeManager';
import { cn } from '@/lib/utils';

interface ChallengeNotificationProps {
  challenges: Challenge[];
  completedChallenges: string[];
  onClose: () => void;
}

export function ChallengeNotification({
  challenges,
  completedChallenges,
  onClose,
}: ChallengeNotificationProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  // Filter incomplete challenges
  const activeChallenges = challenges.filter(
    (c) => !completedChallenges.includes(c.id)
  );

  if (activeChallenges.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: -20, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.9 }}
      className={cn(
        "fixed z-40 w-72 max-w-[calc(100vw-2rem)]",
        // Mobile positioning - top right, below header
        "top-20 right-4",
        // Tablet positioning
        "md:top-20 md:right-6",
        // Desktop positioning - in chat area, avoiding profile panel on the right
        "lg:top-20 lg:right-[420px] xl:right-[500px]",
        // Max width to ensure it fits in chat area
        "lg:max-w-[calc(100vw-520px-80px)] xl:max-w-[calc(100vw-600px-80px)]"
      )}
    >
      <div className="bg-card border-2 border-primary/30 rounded-2xl shadow-2xl shadow-primary/20 overflow-hidden backdrop-blur-xl">
        {/* Header */}
        <div
          className="p-3 bg-gradient-to-r from-purple-500/10 to-pink-500/10 border-b border-border/50 cursor-pointer"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center">
                <Trophy className="w-4 h-4 text-white" />
              </div>
              <div>
                <h4 className="font-semibold text-sm">Active Challenges</h4>
                <p className="text-xs text-muted-foreground">
                  {activeChallenges.length} challenge{activeChallenges.length !== 1 ? 's' : ''} in progress
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7 rounded-full"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsExpanded(!isExpanded);
                }}
              >
                {isExpanded ? (
                  <ChevronDown className="w-4 h-4" />
                ) : (
                  <ChevronUp className="w-4 h-4" />
                )}
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7 rounded-full"
                onClick={(e) => {
                  e.stopPropagation();
                  onClose();
                }}
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Challenge List */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ height: 0 }}
              animate={{ height: 'auto' }}
              exit={{ height: 0 }}
              className="overflow-hidden"
            >
              <div className="p-3 space-y-2 max-h-64 overflow-y-auto">
                {activeChallenges.slice(0, 3).map((challenge) => (
                  <motion.div
                    key={challenge.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="p-2.5 rounded-xl bg-secondary/30 hover:bg-secondary/50 transition-colors"
                  >
                    <div className="flex items-start gap-2">
                      <div className="text-lg">{challenge.icon}</div>
                      <div className="flex-1 min-w-0">
                        <h5 className="font-medium text-xs mb-1 line-clamp-1">
                          {challenge.title}
                        </h5>
                        <p className="text-xs text-muted-foreground line-clamp-2 mb-2">
                          {challenge.description}
                        </p>
                        <div className="flex items-center gap-2">
                          <Badge variant="secondary" className="text-xs px-1.5 py-0">
                            +{challenge.reward.coins} 🪙
                          </Badge>
                          <Badge variant="secondary" className="text-xs px-1.5 py-0">
                            +{challenge.reward.xp} ⚡
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Minimized Preview */}
        {!isExpanded && activeChallenges.length > 0 && (
          <div className="p-3 bg-secondary/20">
            <div className="flex items-center gap-2">
              <div className="text-lg">{activeChallenges[0].icon}</div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium line-clamp-1">
                  {activeChallenges[0].title}
                </p>
              </div>
              <div className="flex items-center gap-1">
                <Badge variant="secondary" className="text-xs px-1.5 py-0">
                  +{activeChallenges[0].reward.coins} 🪙
                </Badge>
              </div>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}

