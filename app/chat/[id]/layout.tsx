import { Suspense } from 'react';
import { LoadingSpinner } from '@/components/LoadingSpinner';

export default function ChatLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center h-screen bg-background">
          <LoadingSpinner size="lg" text="Loading chat..." />
        </div>
      }
    >
      {children}
    </Suspense>
  );
}

