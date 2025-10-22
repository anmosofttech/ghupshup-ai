/**
 * FeatureLockedModal Component
 * Beautiful modal to encourage users to sign up for locked features
 */

'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, Trophy, User, Sparkles, Crown, Zap, Heart } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

interface FeatureLockedModalProps {
  isOpen: boolean;
  onClose: () => void;
  feature: 'challenges' | 'profile';
}

const featureData = {
  challenges: {
    icon: Trophy,
    title: 'Daily Challenges',
    subtitle: 'Compete, Win & Earn Rewards',
    benefits: [
      {
        icon: Zap,
        title: 'Daily Tasks',
        description: 'Complete fun challenges every day',
      },
      {
        icon: Crown,
        title: 'Win Rewards',
        description: 'Earn XP, coins & unlock achievements',
      },
      {
        icon: Sparkles,
        title: 'Level Up',
        description: 'Climb the leaderboard & show off your skills',
      },
    ],
    cta: 'Start Earning Rewards!',
    color: 'from-yellow-500 via-orange-500 to-red-500',
  },
  profile: {
    icon: User,
    title: 'Your Profile',
    subtitle: 'Track Your AI Journey',
    benefits: [
      {
        icon: Heart,
        title: 'Chat History',
        description: 'Never lose your conversations',
      },
      {
        icon: Crown,
        title: 'Your Progress',
        description: 'See your XP, level & achievements',
      },
      {
        icon: Sparkles,
        title: 'Personalized',
        description: 'AI remembers you & your preferences',
      },
    ],
    cta: 'Create Your Profile!',
    color: 'from-purple-500 via-pink-500 to-purple-600',
  },
};

export default function FeatureLockedModal({ isOpen, onClose, feature }: FeatureLockedModalProps) {
  const data = featureData[feature];
  const Icon = data.icon;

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
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-50"
          />

          {/* Modal */}
          <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: 'spring', duration: 0.5 }}
              className="glass-morphism rounded-[32px] max-w-md w-full p-8 relative overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 p-2 rounded-full glass-input hover:bg-white/10 transition-all"
              >
                <X className="w-5 h-5 text-white/70" />
              </button>

              {/* Icon */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring' }}
                className="flex justify-center mb-6"
              >
                <div className={`bg-gradient-to-br ${data.color} p-5 rounded-3xl shadow-2xl`}>
                  <Icon className="w-10 h-10 text-white" />
                </div>
              </motion.div>

              {/* Header */}
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-center mb-6"
              >
                <h2 className="text-3xl font-bold mb-2 bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent">
                  {data.title}
                </h2>
                <p className="text-white/70 text-sm">
                  {data.subtitle}
                </p>
              </motion.div>

              {/* Benefits */}
              <div className="space-y-4 mb-8">
                {data.benefits.map((benefit, index) => (
                  <motion.div
                    key={benefit.title}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                    className="flex gap-4 items-start glass-input p-4 rounded-2xl"
                  >
                    <div className="shrink-0">
                      <benefit.icon className="w-6 h-6 text-purple-400" />
                    </div>
                    <div>
                      <h3 className="text-white font-semibold text-sm mb-1">
                        {benefit.title}
                      </h3>
                      <p className="text-white/60 text-xs">
                        {benefit.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* CTA */}
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.7 }}
                className="space-y-3"
              >
                {/* Primary CTA - Sign Up */}
                <Link href="/signup" onClick={onClose}>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`w-full py-4 rounded-2xl bg-gradient-to-r ${data.color} text-white font-semibold shadow-2xl hover:shadow-purple-500/70 transition-all`}
                  >
                    {data.cta}
                  </motion.button>
                </Link>

                {/* Secondary CTA - Sign In */}
                <Link href="/login" onClick={onClose}>
                  <Button
                    variant="outline"
                    className="w-full py-4 rounded-2xl glass-input border-white/20 text-white hover:bg-white/10 transition-all"
                  >
                    Already have an account? Sign In
                  </Button>
                </Link>
              </motion.div>

              {/* Social Proof */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9 }}
                className="text-center text-xs text-white/40 mt-6"
              >
                Join <span className="text-purple-400 font-semibold">10,000+ users</span> chatting with AI in India 🇮🇳
              </motion.p>

              {/* Decorative gradient */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-purple-600" />
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}

