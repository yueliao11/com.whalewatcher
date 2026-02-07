export type EventType = 'FUTURES_LAUNCH' | 'SPOT_LISTING' | 'API_UPDATE' | 'SOL_MOMENTUM' | 'TAG_SEED' | 'MARGIN_UPDATE' | 'NEW_TRADING_PAIR_CONFIRMED' | 'NEW_TOKEN_CANDIDATE' | 'PRICE_SNAPSHOT' | 'TRENDING_POOL_SIGNAL' | 'RULE_OR_MAINTENANCE' | 'MEME_NEW_CREATION' | 'MEME_MOMENTUM' | 'FOUNDATION_PURCHASE';

export type AIProvider = 'OPENAI' | 'OPENROUTE' | 'DEEPSEEK' | 'CUSTOM' | 'NVIDIA';

export interface OpportunityEvent {
  id: string;
  type: EventType;
  title: string;
  url?: string;
  timestamp: number;
  data: any; // Raw data
}

export interface OpportunityCandidate {
  id: string; // Internal ID
  dedupKey: string; // Hash for semantic deduplication
  eventId: string;
  baseScore: number;
  event: OpportunityEvent;
}

export interface Playbook {
  whatHappened: string;
  whyItMatters: string;
  playbook: {
    triggers: string[];
    invalidation: string[];
    risks: string[];
  };
  watchNext: string[];
  riskFlags: string[];
}

export interface RiskInfo {
  honeypot?: boolean;
  taxInfo?: { buyTax?: number; sellTax?: number };
  flags?: string[];
  holders?: number; 
  checkFailed?: boolean; 
  mintable?: boolean;
  mutable?: boolean;
  lpLocked?: boolean;
}

export interface ChipStructure {
  topHolders: {
    address: string;
    balance: string;
    percentage: number;
    tag?: string; 
  }[];
  top10Percentage: number;
  lpPercentage?: number;
  isLpLocked?: boolean;
}

export interface OHLCV {
  t: number; 
  o: number; 
  h: number; 
  l: number; 
  c: number; 
  v: number; 
}

export interface ImmediateData {
  symbol: string;
  price?: number;
  change24h?: number;
  change1h?: number;
  change5m?: number;
  liquidity?: number;
  fdv?: number;
  marketCap?: number;
  txns24h?: number;
  holders?: number | { total: number }; 
  chipStructure?: ChipStructure; 
  ohlcv?: OHLCV[]; 
  techAnalysisSummary?: string; 
  isNewHigh?: boolean;
  chain?: string;
  address?: string;
  momentum?: {
    isPumped: boolean;
    isStillRising: boolean;
  };
  recentTrades?: any[]; 
  risk?: RiskInfo;
}

export interface PriceSnapshot {
  timestamp: number;
  priceUsd: number;
  liquidityUsd?: number;
  label: 'initial' | '10m' | '20m' | '30m' | 'custom';
}

export interface PerformanceMetrics {
  maxGain: number;      // %
  maxLoss: number;      // %
  currentPnl: number;   // %
  isRugged: boolean;
}

export interface AlphaFingerprint {
  initialLiquidity: number;
  initialTxns?: number;
  holderCount?: number;
  tokenAgeMinutes?: number;
}

export interface AlphaScoreDetails {
  liquidityScore: number;
  activityScore: number;
  holderScore: number;
  narrativeScore?: number; 
}

export interface Opportunity {
  id: string;
  dedupKey: string;
  timestamp: number;
  lastUpdated: number; 
  type: EventType;
  symbol: string;
  score: number;
  alphaScore?: number; 
  alphaDetails?: AlphaScoreDetails; 
  isWinner?: boolean;  
  fingerprint?: AlphaFingerprint; 
  status: 'NEW' | 'WATCHING' | 'ACTED' | 'CLOSED' | 'IGNORED';
  immediateData?: ImmediateData; 
  aiAnalysis?: Playbook;
  rawEvent: OpportunityEvent;
  note?: string;
  isRead: boolean;
  updateCount: number; 
  history?: PriceSnapshot[]; 
  performance?: PerformanceMetrics;
  monitorError?: string; 
}

export interface AISettings {
  provider: AIProvider;
  baseUrl: string;
  apiKey: string;
  model: string;
}

export interface MomentumSettings {
  minLiquidityUsd: number;
  minChange1h: number;
  minChange24h: number;
  minHolders?: number; 
}

export interface ApiKeySettings {
  birdeye?: string; 
  bitquery?: string; 
}

export interface UserSettings {
  ai: AISettings;
  apiKeys: ApiKeySettings;
  polling: {
    fastInterval: number;
    normalInterval: number;
  };
  momentum: MomentumSettings;
  filters: {
    minScore: number;
  };
}

export const DEFAULT_SETTINGS: UserSettings = {
  ai: {
    provider: 'OPENAI',
    baseUrl: 'https://api.openai.com/v1',
    apiKey: '',
    model: 'gpt-3.5-turbo'
  },
  apiKeys: {
    birdeye: '',
    bitquery: ''
  },
  polling: {
    fastInterval: 30,
    normalInterval: 1
  },
  momentum: {
    minLiquidityUsd: 100000, 
    minChange1h: 15,
    minChange24h: 30,
    minHolders: 100
  },
  filters: {
    minScore: 50
  }
};
