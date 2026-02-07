/**
 * Whale Watcher Pro - Store
 * Zustand store for whale monitoring state
 */

import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { MMKV } from 'react-native-mmkv';
import { 
  WhaleAlert, 
  AlertRule, 
  WhaleActivity, 
  WhaleWatcherSettings,
  DEFAULT_WHALE_WATCHER_SETTINGS,
  KNOWN_WHALE_ADDRESSES 
} from '../types/whale';
import { whaleMonitor, generateVoiceMessage } from '../api/whaleMonitor';
import { notificationService } from '../services/notifications';
import { ttsService } from '../services/tts';

const storage = new MMKV();

const mmkvStorage = {
  setItem: (name: string, value: string) => storage.set(name, value),
  getItem: (name: string) => storage.getString(name) ?? null,
  removeItem: (name: string) => storage.delete(name),
};

interface WhaleStoreState {
  // State
  settings: WhaleWatcherSettings;
  alerts: WhaleAlert[];
  activities: WhaleActivity[];
  unreadCount: number;
  isMonitoring: boolean;
  
  // Actions
  startMonitoring: () => void;
  stopMonitoring: () => void;
  addAlert: (alert: WhaleAlert) => void;
  addDemoAlerts: () => void;
  markAlertAsRead: (id: string) => void;
  markAllAsRead: () => void;
  clearAlerts: () => void;
  updateRule: (ruleId: string, updates: Partial<AlertRule>) => void;
  toggleRule: (ruleId: string) => void;
  addTrackedWhale: (address: string) => void;
  removeTrackedWhale: (address: string) => void;
  toggleVoice: () => void;
  dismissAlert: (id: string) => void;
}

export const useWhaleStore = create<WhaleStoreState>()(
  persist(
    (set, get) => ({
      settings: DEFAULT_WHALE_WATCHER_SETTINGS,
      alerts: [],
      activities: [],
      unreadCount: 0,
      isMonitoring: false,

      startMonitoring: () => {
        const { settings } = get();
        
        whaleMonitor.startMonitoring(
          settings.alertRules,
          settings.trackedWhales
        );
        
        // Subscribe to alerts
        whaleMonitor.onAlert((alert) => {
          get().addAlert(alert);
        });
        
        // Add demo alerts if no alerts exist (for demo mode)
        if (get().alerts.length === 0) {
          setTimeout(() => {
            get().addDemoAlerts();
          }, 1000);
        }
        
        set({ isMonitoring: true });
        console.log('[WhaleStore] Monitoring started');
      },

      addDemoAlerts: () => {
        const demoAlerts: WhaleAlert[] = [
          {
            id: 'demo-1',
            type: 'WHALE_BUY',
            severity: 'high',
            title: 'Whale Buy Detected',
            message: '0x7a2f...8e9b bought 2.5M BONK ($31,250)',
            timestamp: Date.now() - 300000,
            token: {
              symbol: 'BONK',
              address: 'DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263',
              price: 0.00001234,
            },
            txHash: 'demo-tx-1',
            whaleAddress: '0x7a2f...8e9b',
            amount: { token: 2500000, usd: 31250 },
            isRead: false,
          },
          {
            id: 'demo-2',
            type: 'PRICE_SPIKE',
            severity: 'medium',
            title: 'Price Spike Alert',
            message: 'PEPE is up 128% in 24h',
            timestamp: Date.now() - 900000,
            token: {
              symbol: 'PEPE',
              address: '6GCVwNNab3E2Pj6L5i7qB8K8z9a3x1v2w4y5z6a7b8c9',
              price: 0.00000156,
              change24h: 128.5,
            },
            isRead: false,
          },
          {
            id: 'demo-3',
            type: 'LIQUIDITY_DROP',
            severity: 'critical',
            title: 'Liquidity Drop Warning',
            message: 'WOJAK liquidity dropped 45%',
            timestamp: Date.now() - 1800000,
            token: {
              symbol: 'WOJAK',
              address: '8d9e7f6a5b4c3d2e1f0a9b8c7d6e5f4a3b2c1d0e',
              price: 0.00023,
            },
            isRead: true,
          },
          {
            id: 'demo-4',
            type: 'WHALE_SELL',
            severity: 'high',
            title: 'Whale Sell Detected',
            message: '0x3b8c...2d1e sold 1.2M DOGE ($102,000)',
            timestamp: Date.now() - 3600000,
            token: {
              symbol: 'DOGE',
              address: 'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v',
              price: 0.085,
            },
            txHash: 'demo-tx-2',
            whaleAddress: '0x3b8c...2d1e',
            amount: { token: 1200000, usd: 102000 },
            isRead: false,
          },
        ];
        
        demoAlerts.forEach((alert, index) => {
          setTimeout(() => {
            set(state => ({
              alerts: [alert, ...state.alerts].slice(0, 50),
              unreadCount: state.unreadCount + (alert.isRead ? 0 : 1),
            }));
          }, index * 200);
        });
        
        console.log('[WhaleStore] Demo alerts added');
      },

      stopMonitoring: () => {
        whaleMonitor.stopMonitoring();
        set({ isMonitoring: false });
        console.log('[WhaleStore] Monitoring stopped');
      },

      addAlert: (alert: WhaleAlert) => {
        const { settings } = get();
        
        // Check if alert should trigger notification
        const rule = settings.alertRules.find(r => r.type === alert.type);
        if (rule?.notification.push) {
          notificationService.sendWhaleAlert(alert);
        }
        
        // Voice alert
        if (rule?.notification.voice && settings.voiceEnabled) {
          ttsService.speakAlert(alert);
        }
        
        set(state => ({
          alerts: [alert, ...state.alerts].slice(0, settings.maxHistoryItems),
          unreadCount: state.unreadCount + 1,
        }));
      },

      markAlertAsRead: (id: string) => {
        set(state => ({
          alerts: state.alerts.map(a => 
            a.id === id ? { ...a, isRead: true } : a
          ),
          unreadCount: Math.max(0, state.unreadCount - 1),
        }));
      },

      markAllAsRead: () => {
        set(state => ({
          alerts: state.alerts.map(a => ({ ...a, isRead: true })),
          unreadCount: 0,
        }));
      },

      clearAlerts: () => {
        set({ alerts: [], unreadCount: 0 });
      },

      updateRule: (ruleId: string, updates: Partial<AlertRule>) => {
        set(state => ({
          settings: {
            ...state.settings,
            alertRules: state.settings.alertRules.map(r =>
              r.id === ruleId ? { ...r, ...updates } : r
            ),
          },
        }));
      },

      toggleRule: (ruleId: string) => {
        set(state => ({
          settings: {
            ...state.settings,
            alertRules: state.settings.alertRules.map(r =>
              r.id === ruleId ? { ...r, enabled: !r.enabled } : r
            ),
          },
        }));
      },

      addTrackedWhale: (address: string) => {
        set(state => ({
          settings: {
            ...state.settings,
            trackedWhales: [...state.settings.trackedWhales, address],
          },
        }));
      },

      removeTrackedWhale: (address: string) => {
        set(state => ({
          settings: {
            ...state.settings,
            trackedWhales: state.settings.trackedWhales.filter(w => w !== address),
          },
        }));
      },

      toggleVoice: () => {
        set(state => ({
          settings: {
            ...state.settings,
            voiceEnabled: !state.settings.voiceEnabled,
          },
        }));
      },

      dismissAlert: (id: string) => {
        set(state => ({
          alerts: state.alerts.filter(a => a.id !== id),
          unreadCount: Math.max(0, state.unreadCount - 1),
        }));
      },
    }),
    {
      name: 'whale-watcher-storage',
      storage: createJSONStorage(() => mmkvStorage),
    }
  )
);

// Hook for monitoring status
export function useMonitoringStatus() {
  return useWhaleStore(state => ({
    isMonitoring: state.isMonitoring,
    start: state.startMonitoring,
    stop: state.stopMonitoring,
  }));
}

// Hook for alerts
export function useAlerts() {
  return useWhaleStore(state => ({
    alerts: state.alerts,
    unreadCount: state.unreadCount,
    markAsRead: state.markAlertAsRead,
    markAllAsRead: state.markAllAsRead,
    clear: state.clearAlerts,
    dismiss: state.dismissAlert,
  }));
}

// Hook for rules
export function useAlertRules() {
  return useWhaleStore(state => ({
    rules: state.settings.alertRules,
    update: state.updateRule,
    toggle: state.toggleRule,
  }));
}
