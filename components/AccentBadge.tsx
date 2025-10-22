/**
 * Accent Badge Component
 * Displays accent/language badge on character cards
 */

'use client';

import { Badge } from '@/components/ui/badge';
import { getAccentBadge } from '@/lib/avatars/accents';
import type { AccentType } from '@/lib/avatars/accents';

interface AccentBadgeProps {
  accent?: AccentType;
  className?: string;
}

export const AccentBadge = ({ accent, className }: AccentBadgeProps) => {
  if (!accent || accent === 'neutral') return null;

  const { flag, name } = getAccentBadge(accent);

  return (
    <Badge 
      variant="secondary" 
      className={`text-xs font-medium ${className}`}
    >
      <span className="mr-1">{flag}</span>
      {name}
    </Badge>
  );
};

