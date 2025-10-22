/**
 * Providers Component
 * Wraps app with all context providers
 */

'use client';

import { AuthProvider } from '@/contexts/AuthContext';
import { Navbar } from "@/components/Navbar";
import { Sidebar } from "@/components/Sidebar";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <Navbar />
      <Sidebar />
      {children}
    </AuthProvider>
  );
}

