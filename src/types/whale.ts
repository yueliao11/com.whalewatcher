/**
 * Whale Watcher Pro - Type Definitions
 */

export type AlertType = 'PRICE_SPIKE' | 'WHALE_BUY' | 'WHALE_SELL' | 'NEW_POOL' | 'LIQUIDITY_CHANGE' | 'HOLDER_CHANGE';

export type AlertSeverity = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

export interface WhaleAlert {
  id: string;
  timestamp: number;
  type: AlertType;
  severity: AlertSeverity;
  tokenSymbol: string;
  tokenAddress: string;
  message: string;
  value?: number;
  percentageChange?: number;
  txSignature?: string;
  details: {
    priceChange?: number;
    volumeUsd?: number;
    whaleAddress?: string;
    transactionHash?: string;
    holderCount?: number;
    liquidityUsd?: number;
  };
  isRead: boolean;
  isNotified: boolean;
}

export interface AlertRule {
  id: string;
  enabled: boolean;
  type: AlertType;
  name: string;
  description: string;
  conditions: {
    minPriceChangePercent?: number;
    minVolumeUsd?: number;
    minHolderChange?: number;
    targetTokens?: string[];
    excludeTokens?: string[];
  };
  notification: {
    push: boolean;
    sound: boolean;
    voice: boolean;
    vibration: boolean;
  };
}

export interface WhaleActivity {
  address: string;
  label?: string;
  totalVolume24h: number;
  buyVolume24h: number;
  sellVolume24h: number;
  lastActivity: number;
  isTracked: boolean;
}

export interface WhaleWatcherSettings {
  isMonitoring: boolean;
  alertRules: AlertRule[];
  trackedWhales: string[];
  notificationHistory: WhaleAlert[];
  maxHistoryItems: number;
  voiceEnabled: boolean;
  voiceLanguage: string;
}

export const DEFAULT_ALERT_RULES: AlertRule[] = [
  {
    id: 'rule_price_spike',
    enabled: true,
    type: 'PRICE_SPIKE',
    name: 'Price Spike Alert',
    description: 'Alert when token price increases by more than 30% in 1 hour',
    conditions: {
      minPriceChangePercent: 30,
    },
    notification: {
      push: true,
      sound: true,
      voice: true,
      vibration: true,
    },
  },
  {
    id: 'rule_whale_buy',
    enabled: true,
    type: 'WHALE_BUY',
    name: 'Whale Buy Alert',
    description: 'Alert when a tracked whale buys more than $10,000',
    conditions: {
      minVolumeUsd: 10000,
    },
    notification: {
      push: true,
      sound: true,
      voice: true,
      vibration: true,
    },
  },
  {
    id: 'rule_new_pool',
    enabled: true,
    type: 'NEW_POOL',
    name: 'New Pool Detection',
    description: 'Alert when a new trending pool is created',
    conditions: {},
    notification: {
      push: true,
      sound: false,
      voice: false,
      vibration: true,
    },
  },
];

export const DEFAULT_WHALE_WATCHER_SETTINGS: WhaleWatcherSettings = {
  isMonitoring: false,
  alertRules: DEFAULT_ALERT_RULES,
  trackedWhales: [],
  notificationHistory: [],
  maxHistoryItems: 100,
  voiceEnabled: true,
  voiceLanguage: 'en-US',
};

// Mock whale addresses for demo
export const KNOWN_WHALE_ADDRESSES = [
  { address: '5QW9b9K1v5x8y2z3...', label: 'Smart Money #1' },
  { address: '7XmN2pQr8Lw4s5t6...', label: 'Institution A' },
  { address: '3JkH7fGh9Ks1w2e3...', label: 'Whale Trader' },
  { address: '9AbC4dEf5Gh6Ij7...', label: 'Market Maker' },
];
