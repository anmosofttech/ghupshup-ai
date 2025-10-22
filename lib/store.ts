import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Message, Conversation } from '@/types';

interface ChatState {
  currentConversation: Conversation | null;
  messages: Message[];
  isTyping: boolean;
  setCurrentConversation: (conversation: Conversation | null) => void;
  addMessage: (message: Message) => void;
  setMessages: (messages: Message[]) => void;
  setIsTyping: (isTyping: boolean) => void;
  clearChat: () => void;
  getMessagesByAvatar: (avatarId: string) => Message[];
}

export const useChatStore = create<ChatState>((set, get) => ({
  currentConversation: null,
  messages: [],
  isTyping: false,
  setCurrentConversation: (conversation) => set({ currentConversation: conversation }),
  addMessage: (message) => set((state) => ({ messages: [...state.messages, message] })),
  setMessages: (messages) => set({ messages }),
  setIsTyping: (isTyping) => set({ isTyping }),
  clearChat: () => set({ messages: [], currentConversation: null, isTyping: false }),
  getMessagesByAvatar: (avatarId: string) => {
    return get().messages.filter((msg) => msg.avatarId === avatarId);
  },
}));

// Sidebar Store
interface RecentChat {
  id: string;
  avatarId: string;
  avatarName: string;
  lastMessage: string;
  timestamp: Date;
  avatarColor: string;
  userId?: string; // User ID if logged in
  deviceId?: string; // Device ID if not logged in
}

interface SidebarState {
  isOpen: boolean;
  recentChats: RecentChat[];
  isLoggedIn: boolean;
  currentUserId: string | null;
  toggleSidebar: () => void;
  setSidebarOpen: (isOpen: boolean) => void;
  setAuthState: (isLoggedIn: boolean, userId: string | null) => void;
  addRecentChat: (chat: Omit<RecentChat, 'id' | 'timestamp'>, isLoggedIn?: boolean) => void;
  removeRecentChat: (id: string) => void;
  updateRecentChat: (avatarId: string, lastMessage: string, isLoggedIn?: boolean) => void;
  clearRecentChats: () => void;
}

export const useSidebarStore = create<SidebarState>()(
  persist(
    (set, get) => ({
      isOpen: false,
      recentChats: [],
      isLoggedIn: false,
      currentUserId: null,
      toggleSidebar: () => set((state) => ({ isOpen: !state.isOpen })),
      setSidebarOpen: (isOpen) => set({ isOpen }),
      setAuthState: (isLoggedIn, userId) => {
        set({ isLoggedIn, currentUserId: userId });
        
        // Clear recent chats when logging out
        if (!isLoggedIn) {
          set({ recentChats: [] });
        }
      },
      addRecentChat: (chat, isLoggedIn = false) =>
        set((state) => {
          // Only store if user is logged in
          if (!isLoggedIn) {
            return state;
          }

          // Check if chat already exists
          const existingIndex = state.recentChats.findIndex(
            (c) => c.avatarId === chat.avatarId
          );

          if (existingIndex !== -1) {
            // Move to top and update
            const updatedChats = [...state.recentChats];
            updatedChats[existingIndex] = {
              ...updatedChats[existingIndex],
              lastMessage: chat.lastMessage,
              timestamp: new Date(),
            };
            // Move to top
            const [updatedChat] = updatedChats.splice(existingIndex, 1);
            return { recentChats: [updatedChat, ...updatedChats] };
          }

          // Add new chat at the top
          const newChat: RecentChat = {
            ...chat,
            id: `${chat.avatarId}-${Date.now()}`,
            timestamp: new Date(),
          };

          // Keep only last 20 chats
          const updatedChats = [newChat, ...state.recentChats].slice(0, 20);
          return { recentChats: updatedChats };
        }),
      removeRecentChat: (id) =>
        set((state) => ({
          recentChats: state.recentChats.filter((chat) => chat.id !== id),
        })),
      updateRecentChat: (avatarId, lastMessage, isLoggedIn = false) =>
        set((state) => {
          // Only update if user is logged in
          if (!isLoggedIn) {
            return state;
          }

          const existingIndex = state.recentChats.findIndex(
            (c) => c.avatarId === avatarId
          );

          if (existingIndex !== -1) {
            const updatedChats = [...state.recentChats];
            updatedChats[existingIndex] = {
              ...updatedChats[existingIndex],
              lastMessage,
              timestamp: new Date(),
            };
            // Move to top
            const [updatedChat] = updatedChats.splice(existingIndex, 1);
            return { recentChats: [updatedChat, ...updatedChats] };
          }

          return state;
        }),
      clearRecentChats: () => set({ recentChats: [] }),
    }),
    {
      name: 'sidebar-storage',
      partialize: (state) => ({ 
        recentChats: state.recentChats,
        isLoggedIn: state.isLoggedIn,
        currentUserId: state.currentUserId,
      }),
      skipHydration: true,
    }
  )
);

