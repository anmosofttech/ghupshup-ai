/**
 * Message queue for handling offline messages
 * Queues messages when offline and syncs when back online
 */

import { Message } from '@/types';

export interface QueuedMessage {
  id: string;
  message: Message;
  avatarId: string;
  userMessage: string;
  timestamp: Date;
  retryCount: number;
  status: 'pending' | 'sending' | 'failed';
}

class MessageQueue {
  private queue: QueuedMessage[] = [];
  private isProcessing = false;
  private onlineCallback?: () => void;

  constructor() {
    if (typeof window !== 'undefined') {
      // Listen for online/offline events
      window.addEventListener('online', () => this.processQueue());
      window.addEventListener('offline', () => this.pause());
      
      // Load queue from localStorage on init
      this.loadQueue();
    }
  }

  /**
   * Add a message to the queue
   */
  add(message: Message, avatarId: string, userMessage: string): void {
    const queuedMessage: QueuedMessage = {
      id: `queued-${Date.now()}-${Math.random()}`,
      message,
      avatarId,
      userMessage,
      timestamp: new Date(),
      retryCount: 0,
      status: 'pending',
    };

    this.queue.push(queuedMessage);
    this.saveQueue();

    // Try to process if online
    if (navigator.onLine) {
      this.processQueue();
    }
  }

  /**
   * Process the message queue
   */
  async processQueue(): Promise<void> {
    if (this.isProcessing || !navigator.onLine) return;
    if (this.queue.length === 0) return;

    this.isProcessing = true;

    while (this.queue.length > 0) {
      const queuedMessage = this.queue[0];
      
      if (queuedMessage.status === 'pending') {
        queuedMessage.status = 'sending';
        this.saveQueue();

        try {
          await this.sendMessage(queuedMessage);
          // Remove from queue on success
          this.queue.shift();
          this.saveQueue();
        } catch (error) {
          console.error('Failed to send queued message:', error);
          queuedMessage.status = 'failed';
          queuedMessage.retryCount++;

          // Remove if max retries exceeded
          if (queuedMessage.retryCount >= 3) {
            this.queue.shift();
          } else {
            queuedMessage.status = 'pending';
          }
          this.saveQueue();

          // Wait before retrying
          await this.delay(2000);
        }
      }

      // Check if still online
      if (!navigator.onLine) {
        break;
      }
    }

    this.isProcessing = false;
  }

  /**
   * Send a queued message
   */
  private async sendMessage(queuedMessage: QueuedMessage): Promise<void> {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        avatarId: queuedMessage.avatarId,
        message: queuedMessage.userMessage,
        conversationHistory: [],
      }),
    });

    if (!response.ok) {
      throw new Error('Failed to send message');
    }

    // Message sent successfully
    if (this.onlineCallback) {
      this.onlineCallback();
    }
  }

  /**
   * Pause queue processing
   */
  pause(): void {
    this.isProcessing = false;
  }

  /**
   * Get queue size
   */
  getQueueSize(): number {
    return this.queue.length;
  }

  /**
   * Get pending messages
   */
  getPendingMessages(): QueuedMessage[] {
    return this.queue.filter((m) => m.status === 'pending');
  }

  /**
   * Clear the queue
   */
  clear(): void {
    this.queue = [];
    this.saveQueue();
  }

  /**
   * Set callback for when messages are sent
   */
  onSync(callback: () => void): void {
    this.onlineCallback = callback;
  }

  /**
   * Save queue to localStorage
   */
  private saveQueue(): void {
    if (typeof window === 'undefined') return;
    
    try {
      localStorage.setItem('messageQueue', JSON.stringify(this.queue));
    } catch (error) {
      console.error('Failed to save message queue:', error);
    }
  }

  /**
   * Load queue from localStorage
   */
  private loadQueue(): void {
    if (typeof window === 'undefined') return;
    
    try {
      const saved = localStorage.getItem('messageQueue');
      if (saved) {
        this.queue = JSON.parse(saved);
        // Process queue if online
        if (navigator.onLine) {
          this.processQueue();
        }
      }
    } catch (error) {
      console.error('Failed to load message queue:', error);
      this.queue = [];
    }
  }

  /**
   * Utility to delay execution
   */
  private delay(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  /**
   * Check if online
   */
  isOnline(): boolean {
    return typeof navigator !== 'undefined' && navigator.onLine;
  }
}

// Export singleton instance
export const messageQueue = new MessageQueue();

