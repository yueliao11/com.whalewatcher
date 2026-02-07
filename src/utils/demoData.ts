/**
 * Demo Data Generator
 * Generate sample whale alerts for presentation
 */

import { WhaleAlert, AlertSeverity, AlertType } from '../types/whale';

const TOKEN_SYMBOLS = ['BONK', 'PEPE', 'DOGE', 'SHIB', 'FLOKI', 'MEME', 'WIF', 'POPCAT'];
const MESSAGES: Record<AlertType, string[]> = {
  PRICE_SPIKE: [
    'Price surged 75% in the last hour. High volatility detected.',
    'Breaking resistance level. 120% pump in 30 minutes.',
    'Mega pump alert: 200% gain detected on high volume.',
  ],
  WHALE_BUY: [
    'Whale purchased $85,000 worth of tokens in a single transaction.',
    'Smart money accumulating: 5 large buys in the last hour.',
    'Institutional buyer detected: $250K purchase.',
  ],
  WHALE_SELL: [
    'Large holder dumping: $150K sold in 3 transactions.',
    'Whale exit warning: 40% of supply moved to exchange.',
    'Profit taking detected: Multiple large sells.',
  ],
  NEW_POOL: [
    'New liquidity pool created on Orca. Initial liquidity: $50K.',
    'Raydium pool launched. Token just went live!',
    'Fresh pool detected. Early entry opportunity.',
  ],
  LIQUIDITY_CHANGE: [
    'Liquidity increased by 45%. Whale adding depth.',
    'Major liquidity injection: $200K added to pool.',
    'Liquidity drain warning: 30% removed in 10 minutes.',
  ],
  HOLDER_CHANGE: [
    'Holder count grew 35% overnight. Viral momentum building.',
    '500 new holders in the last hour. Community growing fast.',
    'Holder distribution improving: Less concentrated.',
  ],
};

export const generateDemoAlert = (overrides?: Partial<WhaleAlert>): WhaleAlert => {
  const types: AlertType[] = ['PRICE_SPIKE', 'WHALE_BUY', 'WHALE_SELL', 'NEW_POOL', 'LIQUIDITY_CHANGE', 'HOLDER_CHANGE'];
  const severities: AlertSeverity[] = ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'];
  
  const type = overrides?.type || types[Math.floor(Math.random() * types.length)];
  const severity = overrides?.severity || severities[Math.floor(Math.random() * severities.length)];
  const symbol = overrides?.tokenSymbol || TOKEN_SYMBOLS[Math.floor(Math.random() * TOKEN_SYMBOLS.length)];
  const messages = MESSAGES[type];
  const message = messages[Math.floor(Math.random() * messages.length)];
  
  return {
    id: `demo-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    type,
    severity,
    tokenSymbol: symbol,
    tokenAddress: `DemoToken${symbol}Address`,
    message,
    timestamp: Date.now() - Math.floor(Math.random() * 3600000), // Within last hour
    value: Math.floor(Math.random() * 500000),
    percentageChange: Math.floor(Math.random() * 200) + 50,
    txSignature: `demo-sig-${Math.random().toString(36).substr(2, 16)}`,
    details: {},
    isRead: false,
    isNotified: false,
    ...overrides,
  };
};

export const generateDemoAlerts = (count: number = 10): WhaleAlert[] => {
  return Array.from({ length: count }, (_, i) => 
    generateDemoAlert({
      timestamp: Date.now() - i * 60000, // Spaced 1 minute apart
    })
  );
};

// Pre-defined demo scenarios for presentation
export const PRESENTATION_SCENARIOS = {
  // Scenario 1: Early pump detection
  EARLY_PUMP: generateDemoAlert({
    type: 'PRICE_SPIKE',
    severity: 'CRITICAL',
    tokenSymbol: 'MOON',
    message: 'Price exploded 350% in 15 minutes! Early buyers up 5x.',
    value: 125000,
    percentageChange: 350,
  }),
  
  // Scenario 2: Whale accumulation
  WHALE_ACCUMULATION: generateDemoAlert({
    type: 'WHALE_BUY',
    severity: 'HIGH',
    tokenSymbol: 'DOGE',
    message: 'Smart money accumulating: 3 whales bought $500K total in 10 minutes.',
    value: 500000,
  }),
  
  // Scenario 3: New gem discovered
  NEW_GEM: generateDemoAlert({
    type: 'NEW_POOL',
    severity: 'MEDIUM',
    tokenSymbol: 'GEM',
    message: 'Fresh token just launched! Liquidity locked for 1 year.',
    value: 25000,
  }),
  
  // Scenario 4: Dump warning
  DUMP_WARNING: generateDemoAlert({
    type: 'WHALE_SELL',
    severity: 'CRITICAL',
    tokenSymbol: 'RUG',
    message: 'MAJOR DUMP ALERT: Top 3 holders selling everything!',
    value: 750000,
    percentageChange: -45,
  }),
};

// Initialize demo mode
export const initializeDemoMode = () => {
  console.log('🎬 Demo mode initialized');
  console.log('Available scenarios:', Object.keys(PRESENTATION_SCENARIOS));
};
