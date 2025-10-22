'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu,
  X,
  MessageCircle,
  LogIn,
  UserPlus,
  Home,
  Clock,
  Trash2,
  Trophy,
  User,
  LogOut,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { useSidebarStore } from '@/lib/store';
import { useAuth } from '@/contexts/AuthContext';
import { cn } from '@/lib/utils';
import FeatureLockedModal from '@/components/FeatureLockedModal';

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { isOpen, toggleSidebar, recentChats, removeRecentChat, setAuthState } = useSidebarStore();
  const { user, signOut } = useAuth();
  const [mounted, setMounted] = useState(false);
  const [lockedFeature, setLockedFeature] = useState<'challenges' | 'profile' | null>(null);

  // Rehydrate store on mount
  useEffect(() => {
    useSidebarStore.persist.rehydrate();
    setMounted(true);
  }, []);

  // Sync auth state with store
  useEffect(() => {
    setAuthState(!!user, user?.id || null);
  }, [user, setAuthState]);

  const handleFeatureClick = (feature: 'challenges' | 'profile', path: string, e: React.MouseEvent) => {
    e.preventDefault();
    if (!user) {
      setLockedFeature(feature);
      if (window.innerWidth < 768) {
        toggleSidebar();
      }
    } else {
      router.push(path);
      if (window.innerWidth < 768) {
        toggleSidebar();
      }
    }
  };

  // Prevent SSR hydration issues
  if (!mounted) {
    return null;
  }

  return (
    <>
      {/* Mobile Menu Button */}
      <Button
        variant="ghost"
        size="icon"
        onClick={toggleSidebar}
        className={cn(
          "fixed bottom-24 right-6 z-50 rounded-full bg-primary backdrop-blur-xl border-2 border-primary-foreground/20 shadow-2xl md:hidden",
          "hover:bg-primary/90 hover:scale-110 transition-all duration-200 w-14 h-14",
          "animate-pulse"
        )}
        title="Open Menu"
      >
        <Menu className="w-6 h-6 text-white" />
      </Button>

      {/* Desktop Toggle Button at sidebar edge */}
      <Button
        variant="ghost"
        size="icon"
        onClick={toggleSidebar}
        className={cn(
          "fixed top-32 z-40 rounded-r-full bg-primary/90 backdrop-blur-xl border-2 border-l-0 border-primary-foreground/20 shadow-xl hidden md:flex transition-all duration-300",
          "hover:bg-primary hover:scale-110 items-center justify-center w-10 h-10",
          isOpen ? "left-[280px]" : "left-16"
        )}
        title={isOpen ? "Close Sidebar" : "Open Sidebar"}
      >
        {isOpen ? <X className="w-4 h-4 text-white" /> : <Menu className="w-4 h-4 text-white" />}
      </Button>

      {/* Overlay for mobile */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={toggleSidebar}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 md:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar - Always visible on desktop (icon-only when collapsed), toggleable on mobile */}
      <motion.aside
        initial={false}
        animate={{ 
          x: 0,
          width: isOpen ? 280 : 64
        }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className={cn(
          "fixed top-16 left-0 h-[calc(100vh-4rem)] z-30",
          "bg-card/98 backdrop-blur-xl border-r border-border/50",
          "flex flex-col shadow-xl",
          "hidden md:flex"
        )}
      >

            {/* Navigation */}
            <div className="p-3 space-y-1">
              <Link href="/" onClick={() => window.innerWidth < 768 && toggleSidebar()}>
                <Button
                  variant={pathname === '/' ? 'secondary' : 'ghost'}
                  className={cn(
                    "w-full rounded-xl transition-all",
                    pathname === '/' && "bg-secondary/80",
                    isOpen ? "justify-start gap-2" : "justify-center px-2"
                  )}
                  title="Home"
                >
                  <Home className={cn("w-4 h-4", isOpen && "shrink-0")} />
                  {isOpen && <span className="truncate">Home</span>}
                </Button>
              </Link>

              {/* Challenges - Always visible */}
              <Button
                variant={pathname === '/challenges' ? 'secondary' : 'ghost'}
                className={cn(
                  "w-full rounded-xl transition-all relative",
                  pathname === '/challenges' && "bg-secondary/80",
                  isOpen ? "justify-start gap-2" : "justify-center px-2"
                )}
                title={user ? "Challenges" : "Challenges - Login to unlock! 🏆"}
                onClick={(e) => handleFeatureClick('challenges', '/challenges', e)}
              >
                <Trophy className={cn("w-4 h-4", isOpen && "shrink-0")} />
                {isOpen && <span className="truncate">Challenges</span>}
                {!user && (
                  <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full animate-pulse" />
                )}
              </Button>

              {/* Profile - Always visible */}
              <Button
                variant={pathname === '/profile' ? 'secondary' : 'ghost'}
                className={cn(
                  "w-full rounded-xl transition-all relative",
                  pathname === '/profile' && "bg-secondary/80",
                  isOpen ? "justify-start gap-2" : "justify-center px-2"
                )}
                title={user ? "Profile" : "Profile - Login to track your journey! 📊"}
                onClick={(e) => handleFeatureClick('profile', '/profile', e)}
              >
                <User className={cn("w-4 h-4", isOpen && "shrink-0")} />
                {isOpen && <span className="truncate">Profile</span>}
                {!user && (
                  <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full animate-pulse" />
                )}
              </Button>
            </div>

            {/* Recent Chats - Only show when logged in */}
            {user && (
              <>
                <Separator className="bg-border/50" />

                <div className="flex-1 overflow-hidden flex flex-col">
                  {isOpen && (
                    <div className="p-3 pb-2 flex items-center gap-2">
                      <Clock className="w-4 h-4 text-muted-foreground shrink-0" />
                      <h3 className="text-sm font-semibold text-muted-foreground truncate">Recent Chats</h3>
                    </div>
                  )}
                  {!isOpen && (
                    <div className="p-3 pb-2 flex items-center justify-center">
                      <Clock className="w-4 h-4 text-muted-foreground" />
                    </div>
                  )}

                  <ScrollArea className="flex-1 px-2">
                    {recentChats.length === 0 ? (
                      <div className={cn("p-4", isOpen ? "text-center" : "flex flex-col items-center")}>
                        <MessageCircle className="w-6 h-6 mx-auto mb-2 text-muted-foreground/50" />
                        {isOpen && (
                          <>
                            <p className="text-xs text-muted-foreground">
                              No recent chats yet
                            </p>
                            <p className="text-xs text-muted-foreground/70 mt-1">
                              Start a conversation!
                            </p>
                          </>
                        )}
                      </div>
                    ) : (
                      <div className="space-y-1 pb-4">
                        {recentChats.map((chat) => (
                          <div
                            key={chat.id}
                            className="group relative"
                          >
                            <Link
                              href={`/chat/${chat.avatarId}`}
                              onClick={() => window.innerWidth < 768 && toggleSidebar()}
                              className="block"
                            >
                              <motion.div
                                whileHover={{ scale: isOpen ? 1.02 : 1.05 }}
                                className={cn(
                                  "flex items-center rounded-xl transition-all cursor-pointer",
                                  "hover:bg-secondary/50",
                                  pathname === `/chat/${chat.avatarId}` && "bg-secondary/80",
                                  isOpen ? "gap-3 p-3" : "justify-center p-2"
                                )}
                                title={isOpen ? undefined : chat.avatarName}
                              >
                                <div
                                  className={cn(
                                    "rounded-full bg-gradient-to-br flex-shrink-0",
                                    "flex items-center justify-center text-white font-bold",
                                    "ring-2 ring-primary/20",
                                    chat.avatarColor,
                                    isOpen ? "w-10 h-10 text-sm" : "w-8 h-8 text-xs"
                                  )}
                                >
                                  {chat.avatarName.charAt(0)}
                                </div>
                                {isOpen && (
                                  <div className="flex-1 min-w-0">
                                    <p className="text-sm font-medium truncate">
                                      {chat.avatarName}
                                    </p>
                                    <p className="text-xs text-muted-foreground truncate">
                                      {chat.lastMessage}
                                    </p>
                                    <p className="text-xs text-muted-foreground/70 mt-0.5">
                                      {formatTimestamp(chat.timestamp)}
                                    </p>
                                  </div>
                                )}
                              </motion.div>
                            </Link>
                            
                            {/* Delete Button - Only show when expanded */}
                            {isOpen && (
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={(e) => {
                                  e.preventDefault();
                                  removeRecentChat(chat.id);
                                }}
                                className={cn(
                                  "absolute top-2 right-2 h-7 w-7 rounded-lg",
                                  "opacity-0 group-hover:opacity-100 transition-opacity",
                                  "hover:bg-destructive/10 hover:text-destructive"
                                )}
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </Button>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </ScrollArea>
                </div>
              </>
            )}

            {/* Auth Section at Bottom */}
            <div className="mt-auto border-t border-border/50 p-3 space-y-2">
              {user ? (
                // Logged In - Show Logout
                isOpen ? (
                  <Button
                    variant="outline"
                    className="w-full justify-start gap-2 rounded-xl border-border/50 hover:border-destructive/50 hover:bg-destructive/5"
                    onClick={() => signOut()}
                  >
                    <LogOut className="w-4 h-4 shrink-0" />
                    <span className="truncate">Logout</span>
                  </Button>
                ) : (
                  <Button
                    variant="outline"
                    className="w-full justify-center px-2 rounded-xl border-border/50 hover:border-destructive/50 hover:bg-destructive/5"
                    title="Logout"
                    onClick={() => signOut()}
                  >
                    <LogOut className="w-4 h-4" />
                  </Button>
                )
              ) : (
                // Logged Out - Show Sign In/Up
                <>
                  {isOpen && (
                    <>
                      <Button
                        variant="outline"
                        className="w-full justify-start gap-2 rounded-xl border-border/50 hover:border-primary/50 hover:bg-primary/5"
                        asChild
                      >
                        <Link href="/login">
                          <LogIn className="w-4 h-4 shrink-0" />
                          <span className="truncate">Sign In</span>
                        </Link>
                      </Button>
                      <Button
                        className="w-full justify-start gap-2 rounded-xl bg-primary hover:bg-primary/90 shadow-lg shadow-primary/25"
                        asChild
                      >
                        <Link href="/signup">
                          <UserPlus className="w-4 h-4 shrink-0" />
                          <span className="truncate">Sign Up</span>
                        </Link>
                      </Button>
                    </>
                  )}
                  {!isOpen && (
                    <>
                      <Button
                        variant="outline"
                        className="w-full justify-center px-2 rounded-xl border-border/50 hover:border-primary/50 hover:bg-primary/5"
                        title="Sign In"
                        asChild
                      >
                        <Link href="/login">
                          <LogIn className="w-4 h-4" />
                        </Link>
                      </Button>
                      <Button
                        className="w-full justify-center px-2 rounded-xl bg-primary hover:bg-primary/90 shadow-lg shadow-primary/25"
                        title="Sign Up"
                        asChild
                      >
                        <Link href="/signup">
                          <UserPlus className="w-4 h-4" />
                        </Link>
                      </Button>
                    </>
                  )}
                </>
              )}
            </div>
          </motion.aside>

      {/* Mobile Sidebar - Slide over */}
      <AnimatePresence>
        {isOpen && (
          <motion.aside
            initial={{ x: -300 }}
            animate={{ x: 0 }}
            exit={{ x: -300 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className={cn(
              "fixed top-16 left-0 h-[calc(100vh-4rem)] w-[280px] z-50",
              "bg-card/95 backdrop-blur-xl border-r border-border/50",
              "flex flex-col shadow-xl md:hidden"
            )}
          >
            {/* Mobile Header with Close Button */}
            <div className="p-3 border-b border-border/50 flex items-center justify-between">
              <h2 className="text-lg font-bold">Menu</h2>
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleSidebar}
                className="rounded-full"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>

            {/* Auth Section */}
            <div className="p-3 space-y-2">
              {user ? (
                <Button
                  variant="outline"
                  className="w-full justify-start gap-2 rounded-xl border-border/50 hover:border-destructive/50 hover:bg-destructive/5"
                  onClick={() => signOut()}
                >
                  <LogOut className="w-4 h-4 shrink-0" />
                  <span>Logout</span>
                </Button>
              ) : (
                <>
                  <Button
                    variant="outline"
                    className="w-full justify-start gap-2 rounded-xl border-border/50 hover:border-primary/50 hover:bg-primary/5"
                    asChild
                  >
                    <Link href="/login">
                      <LogIn className="w-4 h-4 shrink-0" />
                      <span>Sign In</span>
                    </Link>
                  </Button>
                  <Button
                    className="w-full justify-start gap-2 rounded-xl bg-primary hover:bg-primary/90 shadow-lg shadow-primary/25"
                    asChild
                  >
                    <Link href="/signup">
                      <UserPlus className="w-4 h-4 shrink-0" />
                      <span>Sign Up</span>
                    </Link>
                  </Button>
                </>
              )}
            </div>

            <Separator className="bg-border/50" />

            {/* Navigation */}
            <div className="p-3 space-y-1">
              <Link href="/" onClick={toggleSidebar}>
                <Button
                  variant={pathname === '/' ? 'secondary' : 'ghost'}
                  className={cn(
                    "w-full justify-start gap-2 rounded-xl",
                    pathname === '/' && "bg-secondary/80"
                  )}
                >
                  <Home className="w-4 h-4 shrink-0" />
                  <span>Home</span>
                </Button>
              </Link>

              {/* Challenges - Always visible */}
              <Button
                variant={pathname === '/challenges' ? 'secondary' : 'ghost'}
                className={cn(
                  "w-full justify-start gap-2 rounded-xl relative",
                  pathname === '/challenges' && "bg-secondary/80"
                )}
                onClick={(e) => handleFeatureClick('challenges', '/challenges', e)}
              >
                <Trophy className="w-4 h-4 shrink-0" />
                <span>Challenges</span>
                {!user && (
                  <span className="ml-auto flex items-center gap-1 text-xs text-yellow-500">
                    <span className="w-1.5 h-1.5 bg-yellow-500 rounded-full animate-pulse" />
                    Unlock
                  </span>
                )}
              </Button>

              {/* Profile - Always visible */}
              <Button
                variant={pathname === '/profile' ? 'secondary' : 'ghost'}
                className={cn(
                  "w-full justify-start gap-2 rounded-xl relative",
                  pathname === '/profile' && "bg-secondary/80"
                )}
                onClick={(e) => handleFeatureClick('profile', '/profile', e)}
              >
                <User className="w-4 h-4 shrink-0" />
                <span>Profile</span>
                {!user && (
                  <span className="ml-auto flex items-center gap-1 text-xs text-purple-400">
                    <span className="w-1.5 h-1.5 bg-purple-400 rounded-full animate-pulse" />
                    Unlock
                  </span>
                )}
              </Button>
            </div>

            {/* Recent Chats - Only show when logged in */}
            {user && (
              <>
                <Separator className="bg-border/50" />

                <div className="flex-1 overflow-hidden flex flex-col">
                  <div className="p-3 pb-2 flex items-center gap-2">
                    <Clock className="w-4 h-4 text-muted-foreground shrink-0" />
                    <h3 className="text-sm font-semibold text-muted-foreground">Recent Chats</h3>
                  </div>

                  <ScrollArea className="flex-1 px-2">
                    {recentChats.length === 0 ? (
                      <div className="p-4 text-center">
                        <MessageCircle className="w-8 h-8 mx-auto mb-2 text-muted-foreground/50" />
                        <p className="text-xs text-muted-foreground">
                          No recent chats yet
                        </p>
                        <p className="text-xs text-muted-foreground/70 mt-1">
                          Start a conversation!
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-1 pb-4">
                        {recentChats.map((chat) => (
                          <Link
                            key={chat.id}
                            href={`/chat/${chat.avatarId}`}
                            onClick={toggleSidebar}
                            className="block group"
                          >
                            <motion.div
                              whileHover={{ scale: 1.02 }}
                              className={cn(
                                "flex items-center gap-3 p-3 rounded-xl transition-all cursor-pointer",
                                "hover:bg-secondary/50",
                                pathname === `/chat/${chat.avatarId}` && "bg-secondary/80"
                              )}
                            >
                              <div
                                className={cn(
                                  "w-10 h-10 rounded-full bg-gradient-to-br flex-shrink-0",
                                  "flex items-center justify-center text-white text-sm font-bold",
                                  "ring-2 ring-primary/20",
                                  chat.avatarColor
                                )}
                              >
                                {chat.avatarName.charAt(0)}
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium truncate">
                                  {chat.avatarName}
                                </p>
                                <p className="text-xs text-muted-foreground truncate">
                                  {chat.lastMessage}
                                </p>
                                <p className="text-xs text-muted-foreground/70 mt-0.5">
                                  {formatTimestamp(chat.timestamp)}
                                </p>
                              </div>
                            </motion.div>
                          </Link>
                        ))}
                      </div>
                    )}
                  </ScrollArea>
                </div>
              </>
            )}

            {/* Footer */}
            <div className="p-4 border-t border-border/50">
              <p className="text-xs text-center text-muted-foreground">
                Gupshup AI © 2025
              </p>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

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

// Helper function to format timestamps
function formatTimestamp(date: Date | string): string {
  const now = new Date();
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  const diff = now.getTime() - dateObj.getTime();
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);

  if (minutes < 1) return 'Just now';
  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days < 7) return `${days}d ago`;
  return dateObj.toLocaleDateString();
}

