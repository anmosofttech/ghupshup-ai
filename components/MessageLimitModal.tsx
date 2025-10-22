/**
 * Message Limit Modal
 * Shows when users hit their message limit and encourages login/signup
 */

'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, MessageCircle, Sparkles, Crown, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';

interface MessageLimitModalProps {
  isOpen: boolean;
  onClose: () => void;
  isLoggedIn: boolean;
  messageCount: number;
  maxMessages: number;
}

export function MessageLimitModal({
  isOpen,
  onClose,
  isLoggedIn,
  messageCount,
  maxMessages,
}: MessageLimitModalProps) {
  const router = useRouter();

  const handleSignUp = () => {
    router.push('/signup');
  };

  const handleLogin = () => {
    router.push('/login');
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
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-md"
          >
            <div className="glass-morphism border-white/20 rounded-3xl p-8 shadow-2xl m-4">
              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 text-white/60 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Content for non-logged-in users */}
              {!isLoggedIn && (
                <>
                  {/* Icon */}
                  <div className="flex justify-center mb-6">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-yellow-400 via-orange-500 to-red-500 flex items-center justify-center shadow-2xl shadow-orange-500/50">
                      <MessageCircle className="w-10 h-10 text-white" />
                    </div>
                  </div>

                  {/* Title */}
                  <h2 className="text-3xl font-bold mb-3 text-center bg-gradient-to-r from-white via-yellow-200 to-orange-200 bg-clip-text text-transparent">
                    Message Limit Reached! 🎯
                  </h2>

                  {/* Message */}
                  <p className="text-white/70 text-center mb-6">
                    You've used all <span className="font-bold text-white">{messageCount}</span> free messages with this character.
                  </p>

                  {/* Benefits */}
                  <div className="space-y-3 mb-6">
                    <div className="flex items-start gap-3 p-3 rounded-xl bg-white/5">
                      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center flex-shrink-0">
                        <Sparkles className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-white text-sm">20 Messages Per Character</h4>
                        <p className="text-xs text-white/60">Chat more with each AI character</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 p-3 rounded-xl bg-white/5">
                      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center flex-shrink-0">
                        <MessageCircle className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-white text-sm">Save Chat History</h4>
                        <p className="text-xs text-white/60">Never lose your conversations</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 p-3 rounded-xl bg-white/5">
                      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center flex-shrink-0">
                        <Crown className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-white text-sm">Earn Rewards & Level Up</h4>
                        <p className="text-xs text-white/60">Complete challenges and track progress</p>
                      </div>
                    </div>
                  </div>

                  {/* CTA Buttons */}
                  <div className="space-y-3">
                    <Button
                      onClick={handleSignUp}
                      className="w-full py-6 rounded-2xl bg-gradient-to-r from-purple-500 via-pink-500 to-purple-600 text-white font-semibold shadow-2xl shadow-purple-500/50 hover:shadow-purple-500/70 transition-all text-base"
                    >
                      <Sparkles className="w-5 h-5 mr-2" />
                      Create Free Account
                    </Button>
                    
                    <Button
                      onClick={handleLogin}
                      variant="outline"
                      className="w-full py-6 rounded-2xl glass-input border-white/30 text-white hover:bg-white/10 text-base"
                    >
                      Already have an account? Sign In
                    </Button>
                  </div>

                  <p className="text-xs text-center text-white/40 mt-4">
                    Free forever • No credit card required
                  </p>
                </>
              )}

              {/* Content for logged-in users */}
              {isLoggedIn && (
                <>
                  {/* Icon */}
                  <div className="flex justify-center mb-6">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500 flex items-center justify-center shadow-2xl shadow-purple-500/50">
                      <Zap className="w-10 h-10 text-white" />
                    </div>
                  </div>

                  {/* Title */}
                  <h2 className="text-3xl font-bold mb-3 text-center bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent">
                    Daily Limit Reached! ⚡
                  </h2>

                  {/* Message */}
                  <p className="text-white/70 text-center mb-6">
                    You've used all <span className="font-bold text-white">{maxMessages} messages</span> with this character today.
                  </p>

                  {/* Info Box */}
                  <div className="p-4 rounded-2xl bg-gradient-to-br from-purple-500/10 to-pink-500/10 border border-purple-500/20 mb-6">
                    <div className="flex items-start gap-3">
                      <MessageCircle className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-semibold text-white text-sm mb-1">Your limit resets in:</h4>
                        <p className="text-white/70 text-sm">24 hours from your first message</p>
                      </div>
                    </div>
                  </div>

                  {/* Suggestions */}
                  <div className="space-y-3 mb-6">
                    <p className="text-sm font-semibold text-white/80">Meanwhile, you can:</p>
                    
                    <div className="flex items-center gap-2 p-3 rounded-xl bg-white/5">
                      <Sparkles className="w-4 h-4 text-purple-400" />
                      <p className="text-sm text-white/70">Chat with other AI characters</p>
                    </div>

                    <div className="flex items-center gap-2 p-3 rounded-xl bg-white/5">
                      <Crown className="w-4 h-4 text-yellow-400" />
                      <p className="text-sm text-white/70">Complete daily challenges</p>
                    </div>
                  </div>

                  {/* CTA Button */}
                  <Button
                    onClick={onClose}
                    className="w-full py-6 rounded-2xl bg-gradient-to-r from-purple-500 via-pink-500 to-purple-600 text-white font-semibold shadow-2xl shadow-purple-500/50 hover:shadow-purple-500/70 transition-all text-base"
                  >
                    Explore Other Characters
                  </Button>
                </>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

