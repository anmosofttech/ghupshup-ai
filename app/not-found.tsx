import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Home, MessageCircle } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="text-center space-y-6 max-w-md">
        <div className="space-y-2">
          <h1 className="text-8xl font-bold bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
            404
          </h1>
          <h2 className="text-3xl font-bold">Page not found</h2>
          <p className="text-muted-foreground">
            Oops! The page you&apos;re looking for doesn&apos;t exist.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/">
            <Button>
              <Home className="w-4 h-4 mr-2" />
              Go home
            </Button>
          </Link>
          <Link href="/">
            <Button variant="outline">
              <MessageCircle className="w-4 h-4 mr-2" />
              Chat with avatars
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

