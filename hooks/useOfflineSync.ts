/**
 * Hook for handling offline/online sync
 * Automatically syncs messages when connection is restored
 */

import { useEffect, useState } from 'react';
import { messageQueue } from '@/lib/storage/messageQueue';
import { indexedDBService } from '@/lib/storage/indexedDB';

export const useOfflineSync = () => {
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );
  const [queueSize, setQueueSize] = useState(0);
  const [isSyncing, setIsSyncing] = useState(false);

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      setIsSyncing(true);
      
      // Process queued messages
      messageQueue.processQueue().finally(() => {
        setIsSyncing(false);
        setQueueSize(messageQueue.getQueueSize());
      });
    };

    const handleOffline = () => {
      setIsOnline(false);
      setQueueSize(messageQueue.getQueueSize());
    };

    // Set up event listeners
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Initial queue size
    setQueueSize(messageQueue.getQueueSize());

    // Set up sync callback
    messageQueue.onSync(() => {
      setQueueSize(messageQueue.getQueueSize());
    });

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return {
    isOnline,
    queueSize,
    isSyncing,
    messageQueue,
    indexedDB: indexedDBService,
  };
};

