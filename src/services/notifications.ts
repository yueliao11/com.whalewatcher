/**
 * Notification Service
 * Push notifications and local notifications for Whale Watcher Pro
 */

import { WhaleAlert, AlertRule } from '../types/whale';
import { Platform } from 'react-native';

// Since we can't add new packages easily, we'll create a mock notification service
// In production, use @react-native-firebase/messaging and @notifee/react-native

interface NotificationConfig {
  title: string;
  body: string;
  data?: any;
  importance?: 'high' | 'default' | 'low';
}

class NotificationService {
  private isInitialized: boolean = false;
  private notificationHistory: WhaleAlert[] = [];
  private listeners: ((alert: WhaleAlert) => void)[] = [];

  async initialize(): Promise<boolean> {
    // In production: request permissions and setup FCM
    console.log('[NotificationService] Initialized (mock)');
    this.isInitialized = true;
    return true;
  }

  // Show local notification
  async showNotification(config: NotificationConfig): Promise<void> {
    if (!this.isInitialized) {
      await this.initialize();
    }

    console.log('[NotificationService] Showing notification:', config.title);
    
    // Mock notification - in production this would use native APIs
    // For demo purposes, we'll just log and alert listeners
    const mockAlert: WhaleAlert = {
      id: `notif-${Date.now()}`,
      timestamp: Date.now(),
      type: 'PRICE_SPIKE',
      severity: 'HIGH',
      tokenSymbol: config.data?.symbol || 'TOKEN',
      tokenAddress: config.data?.address || '',
      message: config.body,
      details: config.data || {},
      isRead: false,
      isNotified: true,
    };

    this.listeners.forEach(listener => {
      try {
        listener(mockAlert);
      } catch (e) {
        console.error('[NotificationService] Listener error:', e);
      }
    });
  }

  // Schedule notification for later
  async scheduleNotification(
    config: NotificationConfig, 
    delayMs: number
  ): Promise<void> {
    setTimeout(() => {
      this.showNotification(config);
    }, delayMs);
  }

  // Send whale alert notification
  async sendWhaleAlert(alert: WhaleAlert): Promise<void> {
    const config: NotificationConfig = {
      title: `🐋 ${alert.type.replace(/_/g, ' ')}`,
      body: alert.message,
      data: alert.details,
      importance: alert.severity === 'CRITICAL' ? 'high' : 'default',
    };

    await this.showNotification(config);
    
    // Add to history
    this.notificationHistory.unshift(alert);
    
    // Keep only last 50
    if (this.notificationHistory.length > 50) {
      this.notificationHistory = this.notificationHistory.slice(0, 50);
    }
  }

  // Add listener
  onNotification(listener: (alert: WhaleAlert) => void): () => void {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  // Get notification history
  getHistory(): WhaleAlert[] {
    return [...this.notificationHistory];
  }

  // Clear history
  clearHistory(): void {
    this.notificationHistory = [];
  }

  // Check if notifications are enabled
  async areNotificationsEnabled(): Promise<boolean> {
    // In production: check actual permission status
    return this.isInitialized;
  }

  // Request notification permissions
  async requestPermissions(): Promise<boolean> {
    // In production: request actual permissions
    console.log('[NotificationService] Permissions requested (mock)');
    return true;
  }
}

export const notificationService = new NotificationService();
