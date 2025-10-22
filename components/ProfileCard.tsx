/**
 * Profile Card Component
 * Displays user profile information
 */

'use client';

import { motion } from 'framer-motion';
import { useUserStore } from '@/lib/userStore';
import { useProgressStore } from '@/lib/progressStore';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  User, 
  Mail, 
  Phone, 
  Globe, 
  Edit, 
  Trophy,
  Flame,
  Coins as CoinsIcon,
  Star,
  TrendingUp,
} from 'lucide-react';
import Image from 'next/image';
import { getXPForLevel } from '@/lib/progressStore';

export const ProfileCard = () => {
  const { profile, preferences } = useUserStore();
  const { level, xp, coins, streak, achievements, friendships } = useProgressStore();

  const displayName = profile?.displayName || profile?.username || 'Anonymous User';
  const initials = displayName.split(' ').map(n => n[0]).join('').toUpperCase();

  // Calculate XP progress to next level
  const currentLevelXP = getXPForLevel(level);
  const nextLevelXP = getXPForLevel(level + 1);
  const xpProgress = ((xp - currentLevelXP) / (nextLevelXP - currentLevelXP)) * 100;

  // Calculate total friendship points
  const totalFriendship = Object.values(friendships).reduce((sum, level) => sum + level, 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Main Profile Card */}
      <Card className="p-6 bg-card border-border/50">
        <div className="flex flex-col md:flex-row gap-6">
          {/* Avatar Section */}
          <div className="flex flex-col items-center gap-3">
            <div className="relative">
              <Avatar className="w-24 h-24 ring-4 ring-primary/20">
                {profile?.avatarUrl ? (
                  <Image
                    src={profile.avatarUrl}
                    alt={displayName}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <AvatarFallback className="text-2xl bg-gradient-to-br from-primary to-primary/70 text-white">
                    {initials}
                  </AvatarFallback>
                )}
              </Avatar>
              
              {/* Level Badge */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -bottom-2 -right-2 bg-primary text-primary-foreground rounded-full w-10 h-10 flex items-center justify-center font-bold text-sm shadow-lg"
              >
                {level}
              </motion.div>
            </div>

            <Button variant="outline" size="sm" className="gap-2">
              <Edit className="w-4 h-4" />
              Edit Profile
            </Button>
          </div>

          {/* Info Section */}
          <div className="flex-1 space-y-4">
            <div>
              <h2 className="text-2xl font-bold mb-1">{displayName}</h2>
              {profile?.username && profile.username !== displayName && (
                <p className="text-sm text-muted-foreground">@{profile.username}</p>
              )}
            </div>

            {/* Contact Info */}
            <div className="space-y-2">
              {profile?.email && (
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Mail className="w-4 h-4" />
                  <span>{profile.email}</span>
                </div>
              )}
              
              {profile?.phoneNumber && (
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Phone className="w-4 h-4" />
                  <span>{profile.phoneNumber}</span>
                </div>
              )}
              
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Globe className="w-4 h-4" />
                <span>
                  {profile?.language === 'hinglish' ? 'Hinglish' : 
                   profile?.language === 'hi' ? 'Hindi' : 'English'}
                </span>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="flex flex-wrap gap-3 pt-2">
              <Badge variant="secondary" className="gap-1.5 px-3 py-1.5">
                <CoinsIcon className="w-4 h-4 text-yellow-500" />
                <span className="font-semibold">{coins}</span>
                <span className="text-xs">coins</span>
              </Badge>
              
              <Badge variant="secondary" className="gap-1.5 px-3 py-1.5">
                <Flame className="w-4 h-4 text-orange-500" />
                <span className="font-semibold">{streak}</span>
                <span className="text-xs">day streak</span>
              </Badge>
              
              <Badge variant="secondary" className="gap-1.5 px-3 py-1.5">
                <Trophy className="w-4 h-4 text-purple-500" />
                <span className="font-semibold">{achievements.length}</span>
                <span className="text-xs">achievements</span>
              </Badge>
            </div>
          </div>
        </div>

        {/* XP Progress Bar */}
        <div className="mt-6 space-y-2">
          <div className="flex justify-between items-center text-sm">
            <div className="flex items-center gap-2">
              <Star className="w-4 h-4 text-yellow-500" />
              <span className="font-semibold">Level {level}</span>
            </div>
            <span className="text-muted-foreground">
              {xp - currentLevelXP} / {nextLevelXP - currentLevelXP} XP
            </span>
          </div>
          
          <div className="relative h-3 bg-secondary rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${xpProgress}%` }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="absolute top-0 left-0 h-full bg-gradient-to-r from-primary to-primary/70 rounded-full"
            />
          </div>
        </div>
      </Card>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="p-4 bg-card border-border/50">
          <div className="flex flex-col items-center gap-2">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
              <Star className="w-6 h-6 text-primary" />
            </div>
            <p className="text-2xl font-bold">{level}</p>
            <p className="text-xs text-muted-foreground">Level</p>
          </div>
        </Card>

        <Card className="p-4 bg-card border-border/50">
          <div className="flex flex-col items-center gap-2">
            <div className="w-12 h-12 rounded-full bg-yellow-500/10 flex items-center justify-center">
              <CoinsIcon className="w-6 h-6 text-yellow-500" />
            </div>
            <p className="text-2xl font-bold">{coins}</p>
            <p className="text-xs text-muted-foreground">Coins</p>
          </div>
        </Card>

        <Card className="p-4 bg-card border-border/50">
          <div className="flex flex-col items-center gap-2">
            <div className="w-12 h-12 rounded-full bg-orange-500/10 flex items-center justify-center">
              <Flame className="w-6 h-6 text-orange-500" />
            </div>
            <p className="text-2xl font-bold">{streak}</p>
            <p className="text-xs text-muted-foreground">Day Streak</p>
          </div>
        </Card>

        <Card className="p-4 bg-card border-border/50">
          <div className="flex flex-col items-center gap-2">
            <div className="w-12 h-12 rounded-full bg-purple-500/10 flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-purple-500" />
            </div>
            <p className="text-2xl font-bold">{totalFriendship}</p>
            <p className="text-xs text-muted-foreground">Friendship</p>
          </div>
        </Card>
      </div>
    </motion.div>
  );
};

