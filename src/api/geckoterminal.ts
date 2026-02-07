import { OpportunityEvent, OHLCV } from '../types';

// Demo data for offline/demo mode
const DEMO_TOKENS = [
  { symbol: 'BONK', name: 'BONK/USDC', change24h: 45.2, liquidity: 2500000, price: 0.00001234 },
  { symbol: 'PEPE', name: 'PEPE/USDC', change24h: 128.5, liquidity: 890000, price: 0.00000156 },
  { symbol: 'FLOKI', name: 'FLOKI/USDC', change24h: 67.8, liquidity: 1200000, price: 0.000089 },
  { symbol: 'DOGE', name: 'DOGE/SOL', change24h: 23.4, liquidity: 5600000, price: 0.085 },
  { symbol: 'SHIB', name: 'SHIB/USDC', change24h: 15.6, liquidity: 3200000, price: 0.000018 },
  { symbol: 'MEME', name: 'MEME/SOL', change24h: 234.1, liquidity: 450000, price: 0.0045 },
  { symbol: 'WOJAK', name: 'WOJAK/USDC', change24h: 89.3, liquidity: 780000, price: 0.00023 },
  { symbol: 'AIDOGE', name: 'AIDOGE/SOL', change24h: 156.7, liquidity: 340000, price: 0.00000045 },
];

const getDemoOpportunities = (): OpportunityEvent[] => {
  const now = Date.now();
  return DEMO_TOKENS.map((token, index) => ({
    id: `demo-trend-${index}-${now}`,
    type: 'TRENDING_POOL_SIGNAL',
    title: `Solana Trending: ${token.name}`,
    timestamp: now - index * 60000,
    url: `https://www.geckoterminal.com/solana/pools/demo${index}`,
    data: {
      chain: 'solana',
      address: `demo-address-${index}`,
      symbol: token.symbol,
      change24h: token.change24h,
      liquidity: token.liquidity,
      source: 'GeckoTerminal',
      price: token.price,
      volume24h: token.liquidity * 0.3,
      holders: Math.floor(Math.random() * 5000) + 500,
    }
  }));
};

export const geckoterminalCollector = {
  fetchTrending: async (): Promise<OpportunityEvent[]> => {
    const url = `https://api.geckoterminal.com/api/v2/networks/solana/trending_pools?include=base_token,dex`;
    
    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = await response.json();
      
      if (!data || !data.data || !Array.isArray(data.data)) return [];

      const events: OpportunityEvent[] = [];
      
      for (const item of data.data.slice(0, 5)) {
        const attrs = item.attributes;
        const poolName = attrs.name;
        const address = attrs.address;
        const priceChange24h = parseFloat(attrs.price_change_percentage?.h24 || '0');
        const reserveUsd = parseFloat(attrs.reserve_in_usd || '0');
        
        events.push({
          id: `gt-trend-${address}-${Date.now()}`,
          type: 'TRENDING_POOL_SIGNAL',
          title: `Solana Trending: ${poolName}`,
          timestamp: Date.now(),
          url: `https://www.geckoterminal.com/solana/pools/${address}`,
          data: {
            chain: 'solana',
            address, 
            symbol: poolName.split('/')[0].trim(),
            change24h: priceChange24h,
            liquidity: reserveUsd,
            source: 'GeckoTerminal'
          }
        });
      }
      return events;
    } catch (e: any) {
      console.warn('GT Fetch Error', e);
      // Return demo data for offline/demo mode
      return getDemoOpportunities();
    }
  },

  getTokenData: async (chain: string, address: string): Promise<{ price: number, liquidity?: number } | null> => {
    const url = `https://api.geckoterminal.com/api/v2/networks/${chain}/pools/${address}`;
    try {
      const response = await fetch(url);
      if (!response.ok) return null;
      const data = await response.json();
      const attrs = data?.data?.attributes;
      return attrs ? {
        price: parseFloat(attrs.base_token_price_usd || '0'),
        liquidity: parseFloat(attrs.reserve_in_usd || '0')
      } : null;
    } catch (e) {
      // Return demo data
      const demoToken = DEMO_TOKENS.find(t => address.includes(t.symbol.toLowerCase())) || DEMO_TOKENS[0];
      return {
        price: demoToken.price,
        liquidity: demoToken.liquidity
      };
    }
  },

  getOHLCV: async (chain: string, poolAddress: string): Promise<OHLCV[]> => {
    const url = `https://api.geckoterminal.com/api/v2/networks/${chain}/pools/${poolAddress}/ohlcv/hour?limit=10`;
    try {
      const res = await fetch(url);
      if (!res.ok) return [];
      const json = await res.json();
      const raw = json?.data?.attributes?.ohlcv_list;
      if (!raw || !Array.isArray(raw)) return [];
      return raw.map((item: any) => ({
          t: item[0], o: item[1], h: item[2], l: item[3], c: item[4], v: item[5]
      })).reverse();
    } catch (e) {
      // Generate demo OHLCV data
      const now = Date.now();
      const basePrice = 0.00001;
      const data: OHLCV[] = [];
      for (let i = 9; i >= 0; i--) {
        const time = now - i * 3600000;
        const volatility = 0.1;
        const open = basePrice * (1 + (Math.random() - 0.5) * volatility);
        const close = basePrice * (1 + (Math.random() - 0.5) * volatility);
        const high = Math.max(open, close) * (1 + Math.random() * 0.05);
        const low = Math.min(open, close) * (1 - Math.random() * 0.05);
        const volume = Math.random() * 100000;
        data.push({ t: time, o: open, h: high, l: low, c: close, v: volume });
      }
      return data;
    }
  }
};
