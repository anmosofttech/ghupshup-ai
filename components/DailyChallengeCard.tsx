/**
 * Daily Challenge Card Component
 * Compact card for displaying daily challenges
 */

'use client';

import { motion } from 'framer-motion';
import { Challenge } from '@/lib/challenges/challengeManager';
import { useChallenges } from '@/lib/challenges/challengeManager';
import { Card } from '@/components/ui/card';
import { Check, Trophy } from 'lucide-react';
import { cn } from '@/lib/utils';

interface DailyChallengeCardProps {
  challenge: Challenge;
  progress?: number;
}

export const DailyChallengeCard = ({ 
  challenge, 
  progress = 0 
}: DailyChallengeCardProps) => {
  const { isCompleted } = useChallenges();
  const completed = isCompleted(challenge.id);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.2 }}
    >
      <Card className={cn(
        "p-4 cursor-pointer transition-all relative overflow-hidden",
        completed 
          ? "bg-green-500/5 border-green-500/30 hover:border-green-500/50" 
          : "hover:border-primary/50 hover:shadow-lg"
      )}>
        {/* Background Pattern */}
        <div className="absolute top-0 right-0 w-24 h-24 opacity-5">
          <div className="text-6xl">{challenge.icon}</div>
        </div>

        <div className="relative">
          {/* Header */}
          <div className="flex items-start gap-3 mb-3">
            <div className={cn(
              "w-10 h-10 rounded-lg flex items-center justify-center text-xl shrink-0",
              completed ? "bg-green-500/20" : "bg-primary/10"
            )}>
              {completed ? (
                <Check className="w-5 h-5 text-green-500" />
              ) : (
                <span>{challenge.icon}</span>
              )}
            </div>

            <div className="flex-1 min-w-0">
              <h3 className={cn(
                "font-semibold text-sm mb-1",
                completed && "line-through opacity-70"
              )}>
                {challenge.title}
              </h3>
              <p className="text-xs text-muted-foreground line-clamp-2 mb-2">
                {challenge.description}
              </p>
            </div>
          </div>

          {/* Rewards Badge */}
          <div className="mb-3 flex items-center gap-2 flex-wrap">
            <div className="flex items-center gap-1 px-2 py-1 rounded-lg bg-yellow-500/10 border border-yellow-500/20">
              <span className="text-yellow-600 dark:text-yellow-400 font-bold text-xs">+{challenge.reward.coins}</span>
              <span className="text-xs">🪙 coins</span>
            </div>
            <div className="flex items-center gap-1 px-2 py-1 rounded-lg bg-blue-500/10 border border-blue-500/20">
              <span className="text-blue-600 dark:text-blue-400 font-bold text-xs">+{challenge.reward.xp}</span>
              <span className="text-xs">⚡ XP</span>
            </div>
          </div>

          {/* Progress */}
          {!completed && (
            <div className="space-y-1.5">
              <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  className="h-full bg-gradient-to-r from-primary to-primary/70"
                />
              </div>
              <div className="text-center text-xs text-muted-foreground">
                {Math.round(progress)}% complete
              </div>
            </div>
          )}

          {/* Completed State */}
          {completed && (
            <div className="flex items-center gap-2 text-green-500 text-sm font-medium pt-2 border-t border-green-500/20">
              <Trophy className="w-4 h-4" />
              <span>Completed! Earned rewards</span>
            </div>
          )}
        </div>
      </Card>
    </motion.div>
  );
};

