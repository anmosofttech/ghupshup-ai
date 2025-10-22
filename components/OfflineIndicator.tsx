/**
 * Offline indicator component
 * Shows when user is offline and messages are queued
 */

'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { WifiOff, CloudOff, RefreshCw } from 'lucide-react';
import { useOfflineSync } from '@/hooks/useOfflineSync';
import { Badge } from '@/components/ui/badge';

export const OfflineIndicator = () => {
  const { isOnline, queueSize, isSyncing } = useOfflineSync();

  return (
    <AnimatePresence>
      {!isOnline && (
        <motion.div
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -100, opacity: 0 }}
          className="fixed top-20 left-1/2 -translate-x-1/2 z-50"
        >
          <Badge
            variant="secondary"
            className="flex items-center gap-2 px-4 py-2 bg-orange-500/90 text-white shadow-lg backdrop-blur-sm"
          >
            <WifiOff className="w-4 h-4" />
            <span className="text-sm font-medium">
              You&apos;re offline
              {queueSize > 0 && ` • ${queueSize} message${queueSize > 1 ? 's' : ''} queued`}
            </span>
          </Badge>
        </motion.div>
      )}
      
      {isSyncing && (
        <motion.div
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -100, opacity: 0 }}
          className="fixed top-20 left-1/2 -translate-x-1/2 z-50"
        >
          <Badge
            variant="secondary"
            className="flex items-center gap-2 px-4 py-2 bg-blue-500/90 text-white shadow-lg backdrop-blur-sm"
          >
            <RefreshCw className="w-4 h-4 animate-spin" />
            <span className="text-sm font-medium">Syncing messages...</span>
          </Badge>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

