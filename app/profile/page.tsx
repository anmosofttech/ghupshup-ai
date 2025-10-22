/**
 * User Profile Page
 * Shows user stats, settings, and achievements (logged in)
 * Or shows preview/teaser to encourage signup (logged out)
 */

'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import { ProfileCard } from '@/components/ProfileCard';
import { SettingsPanel } from '@/components/SettingsPanel';
import { useSidebarStore } from '@/lib/store';
import { cn } from '@/lib/utils';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { User, Settings, Trophy, Heart, Lock, MessageCircle, BarChart3, Sparkles } from 'lucide-react';
import GlassCard from '@/components/GlassCard';

export default function ProfilePage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const { isOpen: isSidebarOpen } = useSidebarStore();
  const [activeTab, setActiveTab] = useState('profile');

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
              background: 'radial-gradient(circle, rgba(168, 85, 247, 0.3) 0%, transparent 70%)',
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
              background: 'radial-gradient(circle, rgba(236, 72, 153, 0.3) 0%, transparent 70%)',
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
              <div className="bg-gradient-to-br from-purple-500 via-pink-500 to-purple-600 p-5 rounded-3xl shadow-2xl">
                <User className="w-12 h-12 text-white" />
              </div>
            </div>
            <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 via-pink-400 to-purple-600 bg-clip-text text-transparent">
              Your Profile
            </h1>
            <p className="text-xl text-muted-foreground mb-2">
              Track Your AI Journey & Progress
            </p>
            <p className="text-sm text-muted-foreground/70">
              Create a profile to save conversations and track progress 📊
            </p>
          </motion.div>

          {/* Preview Cards */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[
              {
                icon: MessageCircle,
                title: 'Chat History',
                description: 'Never lose your conversations',
                color: 'from-purple-500 to-pink-500',
                example: 'All chats saved',
              },
              {
                icon: BarChart3,
                title: 'Your Progress',
                description: 'See your XP, level & achievements',
                color: 'from-pink-500 to-red-500',
                example: 'Level 5, 250 XP',
              },
              {
                icon: Sparkles,
                title: 'Personalized',
                description: 'AI remembers you & your preferences',
                color: 'from-red-500 to-orange-500',
                example: 'Custom settings',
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
                      {feature.example}
                    </div>
                  </div>
                  <div className="absolute top-3 right-3">
                    <Lock className="w-4 h-4 text-white/50" />
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>

          {/* Preview Profile Card (Blurred) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mb-12 relative"
          >
            <div className="glass-morphism rounded-3xl p-6 relative overflow-hidden">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <User className="w-6 h-6" />
                Profile Preview
              </h2>
              <div className="blur-sm pointer-events-none select-none space-y-6">
                {/* Mock Profile Stats */}
                <div className="grid grid-cols-4 gap-4">
                  {['Level 5', '250 XP', '15 Chats', '3 Day Streak'].map((stat, i) => (
                    <div key={i} className="glass-input rounded-2xl p-4 text-center">
                      <p className="text-2xl font-bold">{stat.split(' ')[0]}</p>
                      <p className="text-xs text-muted-foreground">{stat.split(' ').slice(1).join(' ')}</p>
                    </div>
                  ))}
                </div>

                {/* Mock Recent Activity */}
                <div className="glass-input rounded-2xl p-4">
                  <h3 className="font-semibold mb-3">Recent Activity</h3>
                  <div className="space-y-2">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="flex items-center gap-3 p-2 bg-background/50 rounded-lg">
                        <div className="w-8 h-8 rounded-full bg-primary/20" />
                        <div className="flex-1">
                          <div className="h-3 bg-white/10 rounded w-3/4 mb-1" />
                          <div className="h-2 bg-white/5 rounded w-1/2" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent flex items-center justify-center">
                <div className="text-center">
                  <Lock className="w-12 h-12 mx-auto mb-3 text-primary" />
                  <p className="text-lg font-semibold mb-2">Create a profile to unlock!</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Feature Highlights */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="mb-12"
          >
            <GlassCard className="p-8 rounded-3xl">
              <h3 className="text-2xl font-bold mb-6 text-center">What You Get</h3>
              <div className="grid md:grid-cols-2 gap-6">
                {[
                  {
                    title: '💬 Saved Conversations',
                    description: 'Access your chat history from any device anytime',
                  },
                  {
                    title: '📊 Progress Tracking',
                    description: 'See your level, XP, coins, and achievements',
                  },
                  {
                    title: '🎯 Daily Challenges',
                    description: 'Complete tasks and earn rewards every day',
                  },
                  {
                    title: '⚙️ Custom Settings',
                    description: 'Personalize your AI chat experience',
                  },
                  {
                    title: '🏆 Achievements',
                    description: 'Unlock badges and show off your progress',
                  },
                  {
                    title: '❤️ Character Bonds',
                    description: 'Build friendships with your favorite AI characters',
                  },
                ].map((feature, index) => (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.8 + index * 0.1 }}
                    className="glass-input rounded-2xl p-4"
                  >
                    <h4 className="font-semibold mb-1">{feature.title}</h4>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </motion.div>
                ))}
              </div>
            </GlassCard>
          </motion.div>

          {/* CTA Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="text-center space-y-4"
          >
            <Link href="/signup">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-12 py-4 rounded-2xl bg-gradient-to-r from-purple-500 via-pink-500 to-purple-600 text-white font-bold text-lg shadow-2xl hover:shadow-purple-500/50 transition-all"
              >
                Create Your Profile Now! 🚀
              </motion.button>
            </Link>

            <p className="text-sm text-muted-foreground">
              Already have an account?{' '}
              <Link href="/login" className="text-primary hover:underline font-semibold">
                Sign in
              </Link>
            </p>

            <p className="text-xs text-muted-foreground/60">
              Join <span className="text-purple-400 font-semibold">10,000+ users</span> tracking their AI journey in India 🇮🇳
            </p>
          </motion.div>
        </div>
      </div>
    );
  }

  // Full profile page for logged-in users
  return (
    <div className={cn(
      "min-h-screen bg-background transition-all duration-300 pt-20 pb-16 px-4",
      isSidebarOpen ? "md:ml-[280px]" : "md:ml-16"
    )}>
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold mb-2">My Profile</h1>
          <p className="text-muted-foreground">
            Manage your account, view stats, and customize your experience
          </p>
        </motion.div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 max-w-2xl mx-auto">
            <TabsTrigger value="profile" className="gap-2">
              <User className="w-4 h-4" />
              <span className="hidden sm:inline">Profile</span>
            </TabsTrigger>
            <TabsTrigger value="settings" className="gap-2">
              <Settings className="w-4 h-4" />
              <span className="hidden sm:inline">Settings</span>
            </TabsTrigger>
            <TabsTrigger value="achievements" className="gap-2">
              <Trophy className="w-4 h-4" />
              <span className="hidden sm:inline">Achievements</span>
            </TabsTrigger>
            <TabsTrigger value="friends" className="gap-2">
              <Heart className="w-4 h-4" />
              <span className="hidden sm:inline">Friends</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="profile" className="space-y-6">
            <ProfileCard />
          </TabsContent>

          <TabsContent value="settings" className="space-y-6">
            <SettingsPanel />
          </TabsContent>

          <TabsContent value="achievements" className="space-y-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <Trophy className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
              <h3 className="text-xl font-semibold mb-2">Achievements Coming Soon!</h3>
              <p className="text-muted-foreground">
                Complete challenges and unlock special achievements
              </p>
            </motion.div>
          </TabsContent>

          <TabsContent value="friends" className="space-y-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <Heart className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
              <h3 className="text-xl font-semibold mb-2">Character Friendships</h3>
              <p className="text-muted-foreground">
                Build friendships by chatting with characters
              </p>
            </motion.div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
