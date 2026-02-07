/**
 * Whale Monitor Service
 * Real-time monitoring of whale activities on Solana
 */

import { WhaleAlert, AlertType, AlertSeverity, WhaleActivity, AlertRule } from '../types/whale';
import { geckoterminalCollector } from './geckoterminal';

// Mock WebSocket for demo - in production, use Helius WebSocket
class WhaleMonitorService {
  private isRunning: boolean = false;
  private intervalId: NodeJS.Timeout | null = null;
  private alertCallbacks: ((alert: WhaleAlert) => void)[] = [];
  private mockWhaleActivities: Map<string, WhaleActivity> = new Map();
  private lastCheckTimestamp: number = 0;

  // Start monitoring
  startMonitoring(rules: AlertRule[], trackedWhales: string[]) {
    if (this.isRunning) return;
    
    this.isRunning = true;
    console.log('[WhaleMonitor] Started monitoring');
    
    // Check every 30 seconds
    this.intervalId = setInterval(() => {
      this.checkForAlerts(rules, trackedWhales);
    }, 30000);
    
    // Immediate first check
    this.checkForAlerts(rules, trackedWhales);
  }

  // Stop monitoring
  stopMonitoring() {
    if (!this.isRunning) return;
    
    this.isRunning = false;
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    console.log('[WhaleMonitor] Stopped monitoring');
  }

  // Register alert callback
  onAlert(callback: (alert: WhaleAlert) => void) {
    this.alertCallbacks.push(callback);
    return () => {
      this.alertCallbacks = this.alertCallbacks.filter(cb => cb !== callback);
    };
  }

  // Check for new alerts based on rules
  private async checkForAlerts(rules: AlertRule[], trackedWhales: string[]) {
    try {
      // Fetch latest trending pools
      const events = await geckoterminalCollector.fetchTrending();
      const now = Date.now();
      
      for (const event of events) {
        const data = event.data;
        
        // Check each enabled rule
        for (const rule of rules) {
          if (!rule.enabled) continue;
          
          const alert = this.evaluateRule(rule, data, event, now);
          if (alert) {
            this.emitAlert(alert);
          }
        }
      }
      
      // Simulate whale activity detection
      this.simulateWhaleActivity(trackedWhales, now);
      
      this.lastCheckTimestamp = now;
    } catch (error) {
      console.error('[WhaleMonitor] Check failed:', error);
    }
  }

  // Evaluate a single rule
  private evaluateRule(
    rule: AlertRule, 
    data: any, 
    event: any, 
    timestamp: number
  ): WhaleAlert | null {
    const symbol = data.symbol || 'UNKNOWN';
    const address = data.address || '';
    
    switch (rule.type) {
      case 'PRICE_SPIKE':
        const change24h = Math.abs(data.change24h || 0);
        if (change24h >= (rule.conditions.minPriceChangePercent || 30)) {
          return {
            id: `alert-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
            timestamp,
            type: 'PRICE_SPIKE',
            severity: change24h > 100 ? 'CRITICAL' : change24h > 50 ? 'HIGH' : 'MEDIUM',
            tokenSymbol: symbol,
            tokenAddress: address,
            message: `${symbol} is pumping! +${change24h.toFixed(1)}% in 24h`,
            details: {
              priceChange: change24h,
              liquidityUsd: data.liquidity,
            },
            isRead: false,
            isNotified: false,
          };
        }
        break;
        
      case 'NEW_POOL':
        // Check if this is a new pool (less than 1 hour old)
        const poolAge = Date.now() - (event.timestamp || Date.now());
        if (poolAge < 3600000 && (data.liquidity || 0) > 50000) {
          return {
            id: `alert-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
            timestamp,
            type: 'NEW_POOL',
            severity: 'MEDIUM',
            tokenSymbol: symbol,
            tokenAddress: address,
            message: `New trending pool detected: ${symbol}`,
            details: {
              liquidityUsd: data.liquidity,
            },
            isRead: false,
            isNotified: false,
          };
        }
        break;
        
      case 'LIQUIDITY_CHANGE':
        const liquidity = data.liquidity || 0;
        if (liquidity > 1000000) {
          return {
            id: `alert-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
            timestamp,
            type: 'LIQUIDITY_CHANGE',
            severity: 'HIGH',
            tokenSymbol: symbol,
            tokenAddress: address,
            message: `High liquidity alert: ${symbol} has $${(liquidity/1000000).toFixed(2)}M liquidity`,
            details: {
              liquidityUsd: liquidity,
            },
            isRead: false,
            isNotified: false,
          };
        }
        break;
    }
    
    return null;
  }

  // Simulate whale activity for demo
  private simulateWhaleActivity(trackedWhales: string[], timestamp: number) {
    // 10% chance to generate a whale activity
    if (Math.random() > 0.9) {
      const whaleAddr = trackedWhales[Math.floor(Math.random() * trackedWhales.length)] || 
                        '5QW9b9K1v5x8y2z3...';
      const isBuy = Math.random() > 0.3;
      const volume = Math.floor(Math.random() * 50000) + 10000;
      
      const alert: WhaleAlert = {
        id: `alert-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        timestamp,
        type: isBuy ? 'WHALE_BUY' : 'WHALE_SELL',
        severity: volume > 50000 ? 'CRITICAL' : 'HIGH',
        tokenSymbol: ['BONK', 'WIF', 'POPCAT', 'MYRO'][Math.floor(Math.random() * 4)],
        tokenAddress: 'mock-address',
        message: `🐋 ${isBuy ? 'Buy' : 'Sell'} Alert! Whale ${whaleAddr.slice(0, 8)}... ${isBuy ? 'bought' : 'sold'} $${volume.toLocaleString()}`,
        details: {
          volumeUsd: volume,
          whaleAddress: whaleAddr,
        },
        isRead: false,
        isNotified: false,
      };
      
      this.emitAlert(alert);
    }
  }

  // Emit alert to all callbacks
  private emitAlert(alert: WhaleAlert) {
    console.log('[WhaleMonitor] New alert:', alert.message);
    this.alertCallbacks.forEach(callback => {
      try {
        callback(alert);
      } catch (error) {
        console.error('[WhaleMonitor] Callback error:', error);
      }
    });
  }

  // Get monitoring status
  getStatus() {
    return {
      isRunning: this.isRunning,
      lastCheck: this.lastCheckTimestamp,
    };
  }
}

// Singleton instance
export const whaleMonitor = new WhaleMonitorService();

// Generate voice message for alert
export function generateVoiceMessage(alert: WhaleAlert): string {
  switch (alert.type) {
    case 'PRICE_SPIKE':
      return `Alert! ${alert.tokenSymbol} is pumping ${alert.details.priceChange?.toFixed(0)} percent!`;
    case 'WHALE_BUY':
      return `Whale alert! Large buyer detected in ${alert.tokenSymbol}`;
    case 'WHALE_SELL':
      return `Warning! Whale selling detected in ${alert.tokenSymbol}`;
    case 'NEW_POOL':
      return `New opportunity! ${alert.tokenSymbol} pool detected`;
    default:
      return `Alert for ${alert.tokenSymbol}: ${alert.message}`;
  }
}
