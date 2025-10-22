/**
 * Challenges Page
 * Displays daily, weekly, and special challenges (logged in)
 * Or shows preview/teaser to encourage signup (logged out)
 */

'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { useChallenges } from '@/lib/challenges/challengeManager';
import { ChallengeTracker } from '@/components/ChallengeTracker';
import { DailyChallengeCard } from '@/components/DailyChallengeCard';
import { useSidebarStore } from '@/lib/store';
import { useProgressStore } from '@/lib/progressStore';
import { cn } from '@/lib/utils';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Trophy, Star, Flame, Calendar, Target, Zap, Crown, Lock, Sparkles } from 'lucide-react';
import Link from 'next/link';
import GlassCard from '@/components/GlassCard';

export default function ChallengesPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const { isOpen: isSidebarOpen } = useSidebarStore();
  const { level, streak, coins, xp } = useProgressStore();
  const { getDailyChallenges, getWeeklyChallenges, getSpecialChallenges, isCompleted } = useChallenges();

  // Get challenges with safety checks
  const dailyChallenges = getDailyChallenges() || [];
  const weeklyChallenges = getWeeklyChallenges() || [];
  const specialChallenges = getSpecialChallenges() || [];

  // Calculate completion stats with safety checks
  const dailyCompleted = dailyChallenges.filter((c) => c && c.id && isCompleted(c.id)).length;
  const weeklyCompleted = weeklyChallenges.filter((c) => c && c.id && isCompleted(c.id)).length;
  const specialCompleted = specialChallenges.filter((c) => c && c.id && isCompleted(c.id)).length;

  // Show loading state
  if (loading) {
    return (
      <div className={cn(
        "min-h-screen bg-background flex items-center justify-center transition-all duration-300",
        isSidebarOpen ? "md:ml-[280px]" : "md:ml-16"
      )}>
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  // Show preview/teaser for non-logged-in users
  if (!user) {
    return (
      <div className={cn(
        "min-h-screen bg-gradient-to-br from-background via-background/95 to-background transition-all duration-300 pt-20 pb-16 px-4 overflow-hidden relative",
        isSidebarOpen ? "md:ml-[280px]" : "md:ml-16"
      )}>
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-30">
          <motion.div
            className="absolute w-[500px] h-[500px] rounded-full"
            style={{
              background: 'radial-gradient(circle, rgba(234, 179, 8, 0.3) 0%, transparent 70%)',
              filter: 'blur(60px)',
            }}
            initial={{ x: '-10%', y: '50%' }}
            animate={{
              x: ['10%', '-5%', '15%', '10%'],
              y: ['50%', '55%', '45%', '50%'],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
          <motion.div
            className="absolute right-0 top-0 w-[600px] h-[600px] rounded-full"
            style={{
              background: 'radial-gradient(circle, rgba(249, 115, 22, 0.3) 0%, transparent 70%)',
              filter: 'blur(70px)',
            }}
            initial={{ x: '10%', y: '10%' }}
            animate={{
              x: ['10%', '5%', '15%', '10%'],
              y: ['10%', '15%', '5%', '10%'],
            }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        </div>

        <div className="container mx-auto max-w-4xl relative z-10">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12 text-center"
          >
            <div className="flex justify-center mb-4">
              <div className="bg-gradient-to-br from-yellow-500 via-orange-500 to-red-500 p-5 rounded-3xl shadow-2xl">
                <Trophy className="w-12 h-12 text-white" />
              </div>
            </div>
            <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400 bg-clip-text text-transparent">
              Daily Challenges
            </h1>
            <p className="text-xl text-muted-foreground mb-2">
              Compete, Win & Earn Rewards Every Day!
            </p>
            <p className="text-sm text-muted-foreground/70">
              Sign up to unlock daily challenges and start earning 🏆
            </p>
          </motion.div>

          {/* Preview Cards */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[
              {
                icon: Zap,
                title: 'Daily Tasks',
                description: 'Complete 3-5 fun challenges every day',
                color: 'from-yellow-500 to-orange-500',
                example: 'Chat 5 times',
              },
              {
                icon: Crown,
                title: 'Win Rewards',
                description: 'Earn XP, coins & unlock achievements',
                color: 'from-orange-500 to-red-500',
                example: '+50 XP, +20 coins',
              },
              {
                icon: Sparkles,
                title: 'Level Up',
                description: 'Climb the leaderboard & show off',
                color: 'from-red-500 to-pink-500',
                example: 'Reach Level 10',
              },
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + index * 0.1 }}
              >
                <GlassCard className="p-6 rounded-3xl relative overflow-hidden">
                  <div className="absolute inset-0 opacity-10">
                    <div className={`absolute inset-0 bg-gradient-to-br ${feature.color}`} />
                  </div>
                  <div className="relative">
                    <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4`}>
                      <feature.icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground mb-3">
                      {feature.description}
                    </p>
                    <div className="glass-input rounded-xl px-3 py-2 text-xs text-muted-foreground">
                      Example: {feature.example}
                    </div>
                  </div>
                  <div className="absolute top-3 right-3">
                    <Lock className="w-4 h-4 text-white/50" />
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>

          {/* Preview Challenge Cards (Blurred) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mb-12 relative"
          >
            <div className="glass-morphism rounded-3xl p-6 relative overflow-hidden">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <Calendar className="w-6 h-6" />
                Today's Challenges Preview
              </h2>
              <div className="grid md:grid-cols-2 gap-4 blur-sm pointer-events-none select-none">
                {dailyChallenges.slice(0, 4).filter(c => c && c.id).map((challenge) => (
                  <div key={challenge.id} className="glass-input rounded-2xl p-4">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
                        <Trophy className="w-5 h-5 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold mb-1">{challenge.title}</h4>
                        <p className="text-xs text-muted-foreground">{challenge.description}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <Badge variant="secondary" className="text-xs">
                            +{challenge.reward?.xp || 0} XP
                          </Badge>
                          <Badge variant="secondary" className="text-xs">
                            +{challenge.reward?.coins || 0} coins
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent flex items-center justify-center">
                <div className="text-center">
                  <Lock className="w-12 h-12 mx-auto mb-3 text-primary" />
                  <p className="text-lg font-semibold mb-2">Sign up to unlock challenges!</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* CTA Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="text-center space-y-4"
          >
            <Link href="/signup">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-12 py-4 rounded-2xl bg-gradient-to-r from-yellow-500 via-orange-500 to-red-500 text-white font-bold text-lg shadow-2xl hover:shadow-yellow-500/50 transition-all"
              >
                Start Earning Rewards Now! 🏆
              </motion.button>
            </Link>

            <p className="text-sm text-muted-foreground">
              Already have an account?{' '}
              <Link href="/login" className="text-primary hover:underline font-semibold">
                Sign in
              </Link>
            </p>

            <p className="text-xs text-muted-foreground/60">
              Join <span className="text-yellow-500 font-semibold">10,000+ users</span> completing challenges in India 🇮🇳
            </p>
          </motion.div>
        </div>
      </div>
    );
  }

  // Full challenges page for logged-in users
  return (
    <div className={cn(
      "min-h-screen bg-background transition-all duration-300 pt-20 pb-16 px-4",
      isSidebarOpen ? "md:ml-[280px]" : "md:ml-16"
    )}>
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center gap-3 mb-3">
            <Trophy className="w-8 h-8 text-yellow-500" />
            <h1 className="text-4xl font-bold">Challenges</h1>
          </div>
          <p className="text-muted-foreground">
            Complete challenges to earn XP and coins. New daily challenges refresh every 24 hours!
          </p>
        </motion.div>

        {/* Stats Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
        >
          <Card className="p-4 bg-card border-border/50">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center">
                <Star className="w-5 h-5 text-blue-500" />
              </div>
              <div>
                <p className="text-2xl font-bold">{level}</p>
                <p className="text-xs text-muted-foreground">Level</p>
              </div>
            </div>
          </Card>

          <Card className="p-4 bg-card border-border/50">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-orange-500/10 flex items-center justify-center">
                <Flame className="w-5 h-5 text-orange-500" />
              </div>
              <div>
                <p className="text-2xl font-bold">{streak}</p>
                <p className="text-xs text-muted-foreground">Streak</p>
              </div>
            </div>
          </Card>

          <Card className="p-4 bg-card border-border/50">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-yellow-500/10 flex items-center justify-center">
                <span className="text-xl">🪙</span>
              </div>
              <div>
                <p className="text-2xl font-bold">{coins}</p>
                <p className="text-xs text-muted-foreground">Coins</p>
              </div>
            </div>
          </Card>

          <Card className="p-4 bg-card border-border/50">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-purple-500/10 flex items-center justify-center">
                <Target className="w-5 h-5 text-purple-500" />
              </div>
              <div>
                <p className="text-2xl font-bold">{dailyCompleted}/{dailyChallenges.length}</p>
                <p className="text-xs text-muted-foreground">Today</p>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Challenges Tabs */}
        <Tabs defaultValue="daily" className="space-y-6">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-3">
            <TabsTrigger value="daily" className="gap-2">
              <Calendar className="w-4 h-4" />
              <span className="hidden sm:inline">Daily</span>
              <Badge variant="secondary" className="ml-1">
                {dailyCompleted}/{dailyChallenges.length}
              </Badge>
            </TabsTrigger>
            
            <TabsTrigger value="weekly" className="gap-2">
              <Trophy className="w-4 h-4" />
              <span className="hidden sm:inline">Weekly</span>
              <Badge variant="secondary" className="ml-1">
                {weeklyCompleted}/{weeklyChallenges.length}
              </Badge>
            </TabsTrigger>
            
            <TabsTrigger value="special" className="gap-2">
              <Star className="w-4 h-4" />
              <span className="hidden sm:inline">Special</span>
              <Badge variant="secondary" className="ml-1">
                {specialCompleted}/{specialChallenges.length}
              </Badge>
            </TabsTrigger>
          </TabsList>

          {/* Daily Challenges */}
          <TabsContent value="daily" className="space-y-4">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-2xl font-semibold">Today&apos;s Challenges</h2>
                <p className="text-sm text-muted-foreground">
                  Complete these challenges before midnight
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {dailyChallenges.filter(c => c && c.id).map((challenge, index) => (
                <motion.div
                  key={challenge.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <DailyChallengeCard 
                    challenge={challenge} 
                    progress={0} // You can track real progress here
                  />
                </motion.div>
              ))}
            </div>
          </TabsContent>

          {/* Weekly Challenges */}
          <TabsContent value="weekly" className="space-y-4">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-2xl font-semibold">Weekly Challenges</h2>
                <p className="text-sm text-muted-foreground">
                  Longer challenges with bigger rewards
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {weeklyChallenges.filter(c => c && c.id).map((challenge, index) => (
                <motion.div
                  key={challenge.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <ChallengeTracker challenge={challenge} progress={0} />
                </motion.div>
              ))}
            </div>
          </TabsContent>

          {/* Special Challenges */}
          <TabsContent value="special" className="space-y-4">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-2xl font-semibold">Milestones & Special</h2>
                <p className="text-sm text-muted-foreground">
                  One-time achievements and milestones
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {specialChallenges.filter(c => c && c.id).map((challenge, index) => (
                <motion.div
                  key={challenge.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <ChallengeTracker challenge={challenge} />
                </motion.div>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* Tips Card */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-8"
        >
          <Card className="p-6 bg-primary/5 border-primary/20">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                <Trophy className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold mb-2">Pro Tips!</h3>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Complete daily challenges to build your streak</li>
                  <li>• Weekly challenges offer bigger rewards but take more time</li>
                  <li>• Milestone challenges are one-time only - make them count!</li>
                  <li>• Use earned coins in the shop to unlock premium features</li>
                </ul>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
