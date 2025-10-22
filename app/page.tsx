'use client';

import { motion } from 'framer-motion';
import { AvatarCard } from '@/components/AvatarCard';
import { FeaturedCarousel } from '@/components/FeaturedCarousel';
import { avatars, getAvatarsByCategory } from '@/lib/avatars';
import { AvatarCategory } from '@/types';
import { Sparkles, Search, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useState, useMemo, useEffect } from 'react';
import { PersonalizationModal, UserPreferences } from '@/components/PersonalizationModal';
import { usePersonalizationStore } from '@/lib/personalizationStore';
import { getRecommendedAvatars, getPersonalizedGreeting, getMoodEmoji } from '@/lib/avatars/recommendations';

const categories: AvatarCategory[] = [
  '⭐ Recommend',
  'Play & Fun',
  'Helper',
  'Original',
  'Anime & Game',
  'Fiction & Media'
];

import { useSidebarStore } from '@/lib/store';
import { cn } from '@/lib/utils';

export default function Home() {
  const [activeCategory, setActiveCategory] = useState<AvatarCategory>('⭐ Recommend');
  const [mounted, setMounted] = useState(false);
  const { isOpen: isSidebarOpen } = useSidebarStore();
  const {
    preferences,
    hasCompletedOnboarding,
    shouldShowModal,
    setPreferences,
    setShouldShowModal,
  } = usePersonalizationStore();

  // Rehydrate personalization store on mount
  useEffect(() => {
    usePersonalizationStore.persist.rehydrate();
    setMounted(true);
  }, []);

  // Show personalization modal after 3 seconds if not completed
  useEffect(() => {
    if (!mounted) return;

    if (!hasCompletedOnboarding) {
      const timer = setTimeout(() => {
        setShouldShowModal(true);
      }, 3000); // 3 seconds delay

      return () => clearTimeout(timer);
    }
  }, [hasCompletedOnboarding, setShouldShowModal, mounted]);

  // Handle personalization completion
  const handlePersonalizationComplete = (prefs: UserPreferences) => {
    setPreferences(prefs);
  };

  // Get recommended avatars based on preferences
  const recommendedAvatars = useMemo(() => {
    return getRecommendedAvatars(avatars, preferences, 8);
  }, [preferences]);

  // Filter avatars by selected category
  const filteredAvatars = useMemo(() => {
    if (activeCategory === '⭐ Recommend') {
      return recommendedAvatars;
    }
    return getAvatarsByCategory(activeCategory);
  }, [activeCategory, recommendedAvatars]);

  return (
    <div className={cn(
      "min-h-screen bg-background transition-all duration-300",
      isSidebarOpen ? "md:ml-[280px]" : "md:ml-16"
    )}>
      {/* Hero Section with Search */}
      <section className="relative overflow-hidden pt-8 pb-12 px-4">
        <div className="container mx-auto max-w-7xl">
          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl mx-auto mb-12"
          >
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                placeholder="Search for characters..."
                className="pl-12 h-14 bg-card/50 border-border/50 rounded-2xl text-lg backdrop-blur-sm"
              />
            </div>
          </motion.div>

          {/* Featured Carousel */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mb-12"
          >
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold mb-2">Featured Characters</h2>
              <p className="text-muted-foreground">Start chatting with our popular AI companions</p>
            </div>
            <FeaturedCarousel avatars={avatars} />
          </motion.div>
        </div>

        {/* Decorative Gradient */}
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-gradient-to-br from-primary/20 via-primary/10 to-transparent rounded-full blur-3xl -z-10 animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-gradient-to-tl from-accent/20 via-accent/10 to-transparent rounded-full blur-3xl -z-10 animate-pulse" style={{ animationDelay: '1s' }} />
      </section>

      {/* Main Content Section */}
      <section className="px-4 pb-16">
        <div className="container mx-auto max-w-7xl">
          {/* Personalized Greeting */}
          {preferences && activeCategory === '⭐ Recommend' && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 p-4 rounded-2xl bg-gradient-to-r from-purple-500/10 via-pink-500/10 to-purple-500/10 border border-purple-500/20"
            >
              <div className="flex items-center gap-3">
                <div className="text-3xl">{getMoodEmoji(preferences.mood)}</div>
                <div>
                  <h3 className="font-semibold text-lg">
                    {getPersonalizedGreeting(preferences)}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Based on your mood and preferences
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShouldShowModal(true)}
                  className="ml-auto rounded-full"
                >
                  Update
                </Button>
              </div>
            </motion.div>
          )}

          {/* Category Tabs */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mb-8"
          >
            <div className="flex items-center gap-2 mb-6">
              <Sparkles className="w-5 h-5 text-primary" />
              <h2 className="text-xl font-semibold">
                {activeCategory === '⭐ Recommend' && preferences ? 'Recommended For You' : 'For You'}
              </h2>
            </div>
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={activeCategory === category ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setActiveCategory(category)}
                  className={`
                    rounded-full px-6 whitespace-nowrap transition-all
                    ${activeCategory === category 
                      ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/25' 
                      : 'hover:bg-secondary/50'
                    }
                  `}
                >
                  {category}
                </Button>
              ))}
            </div>
          </motion.div>

          {/* Avatar Grid */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {filteredAvatars.length > 0 ? (
              filteredAvatars.map((avatar, index) => (
                <AvatarCard key={avatar.id} avatar={avatar} index={index} />
              ))
            ) : (
              <div className="col-span-full text-center py-12">
                <p className="text-muted-foreground">No avatars found in this category yet.</p>
              </div>
            )}
          </motion.div>

          {/* Load More */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-12 text-center"
          >
            <Button variant="outline" size="lg" className="rounded-full px-8">
              Load more characters
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 py-8 px-4 mt-12">
        <div className="container mx-auto max-w-7xl">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-sm text-muted-foreground">
              © 2025 Gupshup AI. Built with Next.js, OpenAI, and ❤️
            </div>
            <div className="flex gap-4">
              <Badge variant="outline" className="cursor-pointer hover:bg-secondary/50">
                Privacy
              </Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-secondary/50">
                Terms
              </Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-secondary/50">
                Contact
              </Badge>
            </div>
          </div>
        </div>
      </footer>

      {/* Personalization Modal */}
      <PersonalizationModal
        isOpen={shouldShowModal}
        onClose={() => setShouldShowModal(false)}
        onComplete={handlePersonalizationComplete}
      />
    </div>
  );
}
