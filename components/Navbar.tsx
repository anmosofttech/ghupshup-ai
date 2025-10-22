'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Sparkles, Home, Trophy, User, LogOut, Mail, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import FeatureLockedModal from '@/components/FeatureLockedModal';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export function Navbar() {
  const { user, signOut } = useAuth();
  const router = useRouter();
  const [lockedFeature, setLockedFeature] = useState<'challenges' | 'profile' | null>(null);

  const handleFeatureClick = (feature: 'challenges' | 'profile', path: string) => {
    if (!user) {
      setLockedFeature(feature);
    } else {
      router.push(path);
    }
  };

  return (
    <>
      <nav className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/95 backdrop-blur-xl supports-[backdrop-filter]:bg-background/95">
        <div className="container flex h-16 items-center justify-between px-4 max-w-7xl mx-auto">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 hover:opacity-80 transition-opacity group">
            <div className="bg-gradient-to-br from-purple-500 via-pink-500 to-purple-600 p-2 rounded-xl shadow-lg shadow-primary/25 group-hover:shadow-primary/40 transition-shadow">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Gupshup AI
            </span>
          </Link>

          {/* Center Navigation */}
          <TooltipProvider delayDuration={200}>
            <div className="hidden md:flex items-center gap-2">
              <Link href="/">
                <Button variant="ghost" size="sm" className="rounded-full gap-2">
                  <Home className="w-4 h-4" />
                  Home
                </Button>
              </Link>
              
              {/* Challenges - Always visible */}
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="rounded-full gap-2 relative"
                    onClick={() => handleFeatureClick('challenges', '/challenges')}
                  >
                    <Trophy className="w-4 h-4" />
                    Challenges
                    {!user && (
                      <span className="absolute -top-1 -right-1 w-2 h-2 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full animate-pulse" />
                    )}
                  </Button>
                </TooltipTrigger>
                {!user && (
                  <TooltipContent className="glass-morphism border-white/20 text-white">
                    <p className="text-sm">Complete daily challenges & earn rewards! 🏆</p>
                  </TooltipContent>
                )}
              </Tooltip>

              {/* Profile - Always visible */}
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="rounded-full gap-2 relative"
                    onClick={() => handleFeatureClick('profile', '/profile')}
                  >
                    <User className="w-4 h-4" />
                    Profile
                    {!user && (
                      <span className="absolute -top-1 -right-1 w-2 h-2 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full animate-pulse" />
                    )}
                  </Button>
                </TooltipTrigger>
                {!user && (
                  <TooltipContent className="glass-morphism border-white/20 text-white">
                    <p className="text-sm">Track your AI journey & chat history! 📊</p>
                  </TooltipContent>
                )}
              </Tooltip>
            </div>
          </TooltipProvider>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="rounded-full border-border/50 hover:border-primary/50 gap-2"
                >
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white text-xs font-semibold">
                    {user.email?.charAt(0).toUpperCase()}
                  </div>
                  <span className="hidden md:inline">Account</span>
                  <ChevronDown className="w-3 h-3 opacity-50" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">My Account</p>
                    <p className="text-xs leading-none text-muted-foreground flex items-center gap-1.5 mt-1">
                      <Mail className="w-3 h-3" />
                      {user.email}
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/profile" className="cursor-pointer">
                    <User className="w-4 h-4 mr-2" />
                    Profile
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/challenges" className="cursor-pointer">
                    <Trophy className="w-4 h-4 mr-2" />
                    Challenges
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem 
                  onClick={() => signOut()}
                  className="cursor-pointer text-destructive focus:text-destructive"
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <>
              <Button 
                variant="outline" 
                size="sm" 
                className="rounded-full border-border/50 hover:border-primary/50"
                asChild
              >
                <Link href="/login">Sign in</Link>
              </Button>
              <Button 
                size="sm" 
                className="rounded-full bg-primary hover:bg-primary/90 shadow-lg shadow-primary/25"
                asChild
              >
                <Link href="/signup">
                  <User className="w-4 h-4 mr-1.5" />
                  Sign up
                </Link>
              </Button>
            </>
          )}
        </div>
      </div>
    </nav>

      {/* Feature Locked Modal */}
      {lockedFeature && (
        <FeatureLockedModal
          isOpen={true}
          onClose={() => setLockedFeature(null)}
          feature={lockedFeature}
        />
      )}
    </>
  );
}

