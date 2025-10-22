/**
 * Challenge Tracker Component
 * Displays active challenges with progress
 */

'use client';

import { motion } from 'framer-motion';
import { Challenge } from '@/lib/challenges/challengeManager';
import { useChallenges } from '@/lib/challenges/challengeManager';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Check, Lock } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ChallengeTrackerProps {
  challenge: Challenge;
  progress?: number;
  className?: string;
}

export const ChallengeTracker = ({ 
  challenge, 
  progress = 0,
  className 
}: ChallengeTrackerProps) => {
  const { isCompleted } = useChallenges();
  const completed = isCompleted(challenge.id);

  const difficultyColors = {
    easy: 'bg-green-500/10 text-green-500 border-green-500/20',
    medium: 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20',
    hard: 'bg-red-500/10 text-red-500 border-red-500/20',
    tutorial: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
    milestone: 'bg-purple-500/10 text-purple-500 border-purple-500/20',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(className)}
    >
      <Card className={cn(
        "p-4 relative overflow-hidden transition-all",
        completed ? "bg-green-500/5 border-green-500/20" : "bg-card"
      )}>
        {/* Completion Overlay */}
        {completed && (
          <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-transparent pointer-events-none" />
        )}

        <div className="relative flex items-start gap-4">
          {/* Icon */}
          <div className={cn(
            "w-12 h-12 rounded-full flex items-center justify-center text-2xl shrink-0",
            completed ? "bg-green-500/20" : "bg-secondary"
          )}>
            {completed ? (
              <Check className="w-6 h-6 text-green-500" />
            ) : (
              <span>{challenge.icon}</span>
            )}
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2 mb-2">
              <div className="flex-1">
                <h4 className={cn(
                  "font-semibold mb-1.5",
                  completed && "line-through opacity-60"
                )}>
                  {challenge.title}
                </h4>
                <p className="text-sm text-muted-foreground mb-3">
                  {challenge.description}
                </p>
              </div>

              {/* Difficulty Badge */}
              <Badge 
                variant="outline" 
                className={cn("text-xs capitalize shrink-0 h-fit", difficultyColors[challenge.difficulty])}
              >
                {challenge.difficulty}
              </Badge>
            </div>

            {/* Rewards - More Prominent */}
            <div className="flex items-center gap-2 mb-3 flex-wrap">
              {challenge.reward.xp > 0 && (
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-500/10 border border-blue-500/20">
                  <span className="text-xs">⚡</span>
                  <span className="text-blue-600 dark:text-blue-400 font-bold text-sm">+{challenge.reward.xp}</span>
                  <span className="text-xs text-muted-foreground">XP</span>
                </div>
              )}
              {challenge.reward.coins > 0 && (
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-yellow-500/10 border border-yellow-500/20">
                  <span className="text-xs">🪙</span>
                  <span className="text-yellow-600 dark:text-yellow-400 font-bold text-sm">+{challenge.reward.coins}</span>
                  <span className="text-xs text-muted-foreground">coins</span>
                </div>
              )}
              {completed && (
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-green-500/10 border border-green-500/20">
                  <Check className="w-3 h-3 text-green-500" />
                  <span className="text-xs text-green-600 dark:text-green-400 font-medium">Earned!</span>
                </div>
              )}
            </div>

            {/* Progress Bar */}
            {!completed && progress !== undefined && (
              <div className="mt-3 space-y-1.5">
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Progress</span>
                  <span>{Math.round(progress)}%</span>
                </div>
                <div className="h-2 bg-secondary rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                    className="h-full bg-primary rounded-full"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </Card>
    </motion.div>
  );
};

