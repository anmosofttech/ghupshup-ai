/**
 * Personalization Modal
 * Captures user preferences (age, gender, mood) to recommend avatars
 */

'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import GlassCard from '@/components/GlassCard';

interface PersonalizationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onComplete: (preferences: UserPreferences) => void;
}

export interface UserPreferences {
  age: string;
  gender: string;
  mood: string;
}

const AGE_OPTIONS = [
  { value: '18-22', label: '18-22', emoji: '🎓' },
  { value: '22-26', label: '22-26', emoji: '💼' },
  { value: '26-30', label: '26-30', emoji: '🚀' },
  { value: '30+', label: '30+', emoji: '⭐' },
];

const GENDER_OPTIONS = [
  { value: 'male', label: 'Male', emoji: '👨' },
  { value: 'female', label: 'Female', emoji: '👩' },
  { value: 'non-binary', label: 'Non-Binary', emoji: '🌈' },
  { value: 'prefer-not-to-say', label: 'Prefer not to say', emoji: '🤐' },
];

const MOOD_OPTIONS = [
  { value: 'happy', label: 'Happy & Energetic', emoji: '😄', color: 'from-yellow-400 to-orange-400' },
  { value: 'calm', label: 'Calm & Relaxed', emoji: '😌', color: 'from-blue-400 to-cyan-400' },
  { value: 'curious', label: 'Curious & Learning', emoji: '🤔', color: 'from-purple-400 to-pink-400' },
  { value: 'romantic', label: 'Romantic & Flirty', emoji: '😍', color: 'from-pink-400 to-red-400' },
  { value: 'stressed', label: 'Stressed & Need Support', emoji: '😰', color: 'from-gray-400 to-gray-500' },
  { value: 'adventurous', label: 'Adventurous & Bold', emoji: '🔥', color: 'from-orange-400 to-red-500' },
];

export function PersonalizationModal({ isOpen, onClose, onComplete }: PersonalizationModalProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [age, setAge] = useState<string>('');
  const [gender, setGender] = useState<string>('');
  const [mood, setMood] = useState<string>('');

  const handleComplete = () => {
    if (age && gender && mood) {
      onComplete({ age, gender, mood });
      onClose();
    }
  };

  const canProceed = () => {
    if (step === 1) return age !== '';
    if (step === 2) return gender !== '';
    if (step === 3) return mood !== '';
    return false;
  };

  const handleNext = () => {
    if (step === 3) {
      handleComplete();
    } else {
      setStep((prev) => (prev + 1) as 1 | 2 | 3);
    }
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
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
            onClick={onClose}
          />

          {/* Modal */}
          <div className="fixed inset-0 flex items-center justify-center z-[101] p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="w-full max-w-lg relative"
              onClick={(e) => e.stopPropagation()}
            >
              <GlassCard className="p-6 md:p-8 relative overflow-hidden">
                {/* Close Button */}
                <button
                  onClick={onClose}
                  className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors z-10"
                  aria-label="Close"
                >
                  <X className="w-5 h-5 text-white" />
                </button>

                {/* Header */}
                <div className="text-center mb-6">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                    className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg"
                  >
                    <Sparkles className="w-8 h-8 text-white" />
                  </motion.div>
                  <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
                    Let's Personalize Your Experience!
                  </h2>
                  <p className="text-white/70 text-sm">
                    Tell us about yourself to get perfect avatar recommendations
                  </p>
                </div>

                {/* Progress Indicator */}
                <div className="flex items-center justify-center gap-2 mb-8">
                  {[1, 2, 3].map((s) => (
                    <div
                      key={s}
                      className={cn(
                        'h-1.5 rounded-full transition-all duration-300',
                        s === step ? 'w-12 bg-gradient-to-r from-purple-400 to-pink-400' : 'w-8 bg-white/20'
                      )}
                    />
                  ))}
                </div>

                {/* Step 1: Age */}
                {step === 1 && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                  >
                    <h3 className="text-xl font-semibold text-white mb-4 text-center">
                      What's your age range?
                    </h3>
                    <div className="grid grid-cols-2 gap-3">
                      {AGE_OPTIONS.map((option) => (
                        <button
                          key={option.value}
                          onClick={() => setAge(option.value)}
                          className={cn(
                            'glass-input p-4 rounded-xl transition-all duration-200 hover:scale-105',
                            age === option.value
                              ? 'bg-gradient-to-br from-purple-500/30 to-pink-500/30 border-purple-400'
                              : 'hover:bg-white/5'
                          )}
                        >
                          <div className="text-3xl mb-2">{option.emoji}</div>
                          <div className="text-white font-medium">{option.label}</div>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* Step 2: Gender */}
                {step === 2 && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                  >
                    <h3 className="text-xl font-semibold text-white mb-4 text-center">
                      What's your gender?
                    </h3>
                    <div className="grid grid-cols-2 gap-3">
                      {GENDER_OPTIONS.map((option) => (
                        <button
                          key={option.value}
                          onClick={() => setGender(option.value)}
                          className={cn(
                            'glass-input p-4 rounded-xl transition-all duration-200 hover:scale-105',
                            gender === option.value
                              ? 'bg-gradient-to-br from-purple-500/30 to-pink-500/30 border-purple-400'
                              : 'hover:bg-white/5'
                          )}
                        >
                          <div className="text-3xl mb-2">{option.emoji}</div>
                          <div className="text-white font-medium text-sm">{option.label}</div>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* Step 3: Mood */}
                {step === 3 && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                  >
                    <h3 className="text-xl font-semibold text-white mb-4 text-center">
                      What's your mood today?
                    </h3>
                    <div className="grid grid-cols-2 gap-3">
                      {MOOD_OPTIONS.map((option) => (
                        <button
                          key={option.value}
                          onClick={() => setMood(option.value)}
                          className={cn(
                            'glass-input p-4 rounded-xl transition-all duration-200 hover:scale-105',
                            mood === option.value
                              ? `bg-gradient-to-br ${option.color} bg-opacity-30 border-opacity-80`
                              : 'hover:bg-white/5'
                          )}
                        >
                          <div className="text-3xl mb-2">{option.emoji}</div>
                          <div className="text-white font-medium text-sm">{option.label}</div>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* Navigation Buttons */}
                <div className="flex items-center justify-between mt-8 gap-3">
                  {step > 1 && (
                    <Button
                      variant="outline"
                      onClick={() => setStep((prev) => (prev - 1) as 1 | 2 | 3)}
                      className="bg-white/10 hover:bg-white/20 border-white/20 text-white"
                    >
                      Back
                    </Button>
                  )}
                  <Button
                    onClick={handleNext}
                    disabled={!canProceed()}
                    className={cn(
                      'bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white shadow-lg disabled:opacity-50 disabled:cursor-not-allowed',
                      step === 1 && 'ml-auto'
                    )}
                  >
                    {step === 3 ? (
                      <>
                        Get Recommendations
                        <Sparkles className="w-4 h-4 ml-2" />
                      </>
                    ) : (
                      <>
                        Next
                        <ChevronRight className="w-4 h-4 ml-2" />
                      </>
                    )}
                  </Button>
                </div>

                {/* Skip Option */}
                <button
                  onClick={onClose}
                  className="w-full text-center text-white/60 hover:text-white/80 text-sm mt-4 transition-colors"
                >
                  I'll explore on my own
                </button>
              </GlassCard>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}

