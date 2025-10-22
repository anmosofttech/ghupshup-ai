'use client';

import { Avatar } from '@/types';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { AccentBadge } from '@/components/AccentBadge';
import { motion } from 'framer-motion';
import { MessageCircle, Users } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

interface AvatarCardProps {
  avatar: Avatar;
  index: number;
  featured?: boolean;
}

// Generate consistent stats based on avatar ID
function getAvatarStats(avatarId: string) {
  const hash = avatarId.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const views = (hash % 150) + 50; // Between 50-200K
  return `${views}K`;
}

export function AvatarCard({ avatar, index, featured = false }: AvatarCardProps) {
  if (featured) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3, delay: index * 0.05 }}
        className="flex-shrink-0"
      >
        <Card className="group overflow-hidden border border-border/50 hover:border-primary/50 bg-card/50 backdrop-blur-sm transition-all duration-300 hover:shadow-2xl hover:shadow-primary/20 w-[320px]">
          <CardContent className="p-0">
            {/* Avatar Image Section */}
            <div className={`relative h-56 bg-gradient-to-br ${avatar.color} overflow-hidden`}>
              {avatar.imageUrl && avatar.imageUrl !== '/avatars/luna.png' && avatar.imageUrl !== '/avatars/nova.png' ? (
                <Image
                  src={avatar.imageUrl}
                  alt={avatar.name}
                  fill
                  className="object-cover object-top group-hover:scale-105 transition-transform duration-300"
                  sizes="320px"
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    className="w-32 h-32 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white text-5xl font-bold border border-white/20"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.2 }}
                  >
                    {avatar.name.charAt(0)}
                  </motion.div>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              
              {/* Stats Badge */}
              <div className="absolute top-3 left-3 z-10">
                <div className="flex items-center gap-1 bg-black/40 backdrop-blur-md px-2 py-1 rounded-full text-white text-xs">
                  <Users className="w-3 h-3" />
                  <span suppressHydrationWarning>{getAvatarStats(avatar.id)}</span>
                </div>
              </div>
            </div>

            {/* Content Section */}
            <div className="p-4 space-y-3">
              <div>
                <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors line-clamp-1">
                  {avatar.name}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">
                  {avatar.description}
                </p>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5">
                {avatar.accent && <AccentBadge accent={avatar.accent} />}
                {avatar.tags.slice(0, 3).map((tag, i) => (
                  <Badge key={i} variant="secondary" className="text-xs px-2 py-0.5 bg-secondary/50">
                    {tag}
                  </Badge>
                ))}
              </div>

              {/* CTA Button */}
              <Link href={`/chat/${avatar.id}`} prefetch={false} className="block">
                <Button 
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground transition-all duration-300 group/btn shadow-lg shadow-primary/25"
                  size="sm"
                >
                  <MessageCircle className="w-4 h-4 mr-2 group-hover/btn:scale-110 transition-transform" />
                  Chat Now
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
    >
      <Link href={`/chat/${avatar.id}`} prefetch={false}>
        <Card className="group cursor-pointer overflow-hidden hover:shadow-2xl hover:shadow-primary/20 transition-all duration-300 border border-border/50 hover:border-primary/50 bg-card/50 backdrop-blur-sm">
          <CardContent className="p-0">
            {/* Avatar Image Section */}
            <div className={`relative h-56 bg-gradient-to-br ${avatar.color} overflow-hidden`}>
              {avatar.imageUrl && avatar.imageUrl !== '/avatars/luna.png' && avatar.imageUrl !== '/avatars/nova.png' ? (
                <Image
                  src={avatar.imageUrl}
                  alt={avatar.name}
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              ) : (
                <>
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-black/5 transition-all duration-300" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div
                      className="w-32 h-32 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white text-5xl font-bold border border-white/20"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.2 }}
                    >
                      {avatar.name.charAt(0)}
                    </motion.div>
                  </div>
                </>
              )}
              {/* Stats Badge */}
              <div className="absolute top-3 left-3 z-10">
                <div className="flex items-center gap-1 bg-black/40 backdrop-blur-md px-2 py-1 rounded-full text-white text-xs">
                  <Users className="w-3 h-3" />
                  <span suppressHydrationWarning>{getAvatarStats(avatar.id)}</span>
                </div>
              </div>
            </div>

            {/* Content Section */}
            <div className="p-5 space-y-3">
              <div>
                <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors line-clamp-1">
                  {avatar.name}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
                  {avatar.description}
                </p>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5">
                {avatar.accent && <AccentBadge accent={avatar.accent} />}
                {avatar.tags.slice(0, 3).map((tag, i) => (
                  <Badge key={i} variant="secondary" className="text-xs px-2 py-0.5 bg-secondary/50">
                    {tag}
                  </Badge>
                ))}
              </div>

              {/* CTA Button */}
              <Button 
                className="w-full bg-primary/10 hover:bg-primary text-primary hover:text-primary-foreground transition-all duration-300 group/btn"
                size="sm"
              >
                <MessageCircle className="w-4 h-4 mr-2 group-hover/btn:scale-110 transition-transform" />
                Chat Now
              </Button>
            </div>
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  );
}

