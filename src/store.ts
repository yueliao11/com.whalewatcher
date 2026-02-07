import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { MMKV } from 'react-native-mmkv';
import { Opportunity, UserSettings, DEFAULT_SETTINGS } from './types';
import { geckoterminalCollector } from './api/geckoterminal';
import { securityCollector } from './api/security';
import { rulesEngine } from './utils/rules';
import { alphaHunter } from './utils/alpha_hunter';
import { aiService } from './utils/ai';
import { defillamaCollector } from './api/defillama';

const storage = new MMKV();

const mmkvStorage = {
  setItem: (name: string, value: string) => storage.set(name, value),
  getItem: (name: string) => storage.getString(name) ?? null,
  removeItem: (name: string) => storage.delete(name),
};

interface AppState {
  settings: UserSettings;
  opportunities: Opportunity[];
  isScanning: boolean;
  globalStats: { tvl: number, change1d: number } | null;
  
  updateSettings: (s: UserSettings) => void;
  runScan: () => Promise<void>;
  checkPerformance: () => Promise<void>;
  runAIAnalysis: (id: string) => Promise<void>;
  markAsRead: (id: string) => void;
  toggleStatus: (id: string) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      settings: DEFAULT_SETTINGS,
      opportunities: [],
      isScanning: false,
      globalStats: null,

      updateSettings: (s) => set({ settings: s }),

      runScan: async () => {
        if (get().isScanning) return;
        set({ isScanning: true });
        
        try {
          // Parallel fetch trending and global stats
          const [events, stats] = await Promise.all([
              geckoterminalCollector.fetchTrending(),
              defillamaCollector.fetchGlobalStats()
          ]);

          if (stats) set({ globalStats: stats });

          const currentOpps = [...get().opportunities];
          const now = Date.now();
          const settings = get().settings;
          const { momentum } = settings;
          
          for (const event of events) {
            // Apply Momentum Filters from Settings
            const liq = event.data.liquidity || 0;
            const chg24h = Math.abs(event.data.change24h || 0);
            
            if (liq < momentum.minLiquidityUsd) continue;
            if (chg24h < momentum.minChange24h) continue;

            const exists = currentOpps.find(o => o.dedupKey === event.id || o.symbol === event.data.symbol);
            if (exists) continue;

            if (event.data.address) {
                const risk = await securityCollector.checkRisk(event.data.address);
                event.data.risk = risk;
                event.data.holders = risk.holders;
                event.data.chipStructure = risk.chipStructure;
            }

            const candidate = rulesEngine.evaluate(event);
            
            const tempOpp: Opportunity = {
                 ...candidate,
                 dedupKey: event.id,
                 timestamp: now,
                 lastUpdated: now,
                 type: event.type,
                 symbol: event.data.symbol,
                 score: candidate.baseScore,
                 status: 'NEW',
                 rawEvent: event,
                 immediateData: event.data,
                 isRead: false,
                 updateCount: 1,
                 history: [{
                    timestamp: now,
                    priceUsd: event.data.price || 0,
                    label: 'initial'
                 }]
            };
            
            const { score, details } = alphaHunter.scoreCandidate(tempOpp, currentOpps);
            tempOpp.alphaScore = score;
            tempOpp.alphaDetails = details;
            
            if (candidate.baseScore >= settings.filters.minScore) {
                currentOpps.unshift(tempOpp);
                
                // Auto trigger AI if score is high
                if (candidate.baseScore >= 70 && settings.ai.apiKey) {
                    // We can't await here or it will block the scan loop
                    // But we can update the list later
                    get().runAIAnalysis(tempOpp.id);
                }
            }
          }

          set({ opportunities: currentOpps });
          await get().checkPerformance();
        } catch (e) {
          console.error('Scan failed', e);
        } finally {
          set({ isScanning: false });
        }
      },

      runAIAnalysis: async (id: string) => {
          const opp = get().opportunities.find(o => o.id === id);
          const settings = get().settings;
          if (!opp || !settings.ai.apiKey || opp.aiAnalysis) return;

          const analysis = await aiService.analyze({
              id: opp.id, dedupKey: opp.dedupKey, eventId: opp.id, baseScore: opp.score, event: opp.rawEvent
          }, settings.ai);

          if (analysis) {
              set(state => ({
                  opportunities: state.opportunities.map(o => o.id === id ? { ...o, aiAnalysis: analysis } : o)
              }));
          }
      },

      checkPerformance: async () => {
        const opps = [...get().opportunities];
        const now = Date.now();
        let hasChanges = false;

        for (let i = 0; i < opps.length; i++) {
          const opp = opps[i];
          if (opp.status === 'IGNORED' || opp.status === 'CLOSED') continue;
          
          // Only check if created in last 24h and last updated > 5m ago
          if (now - opp.timestamp > 24 * 60 * 60 * 1000) continue;
          if (opp.lastUpdated && now - opp.lastUpdated < 5 * 60 * 1000) continue;

          const chain = opp.immediateData?.chain || 'solana';
          const address = opp.immediateData?.address;
          if (!address) continue;

          const latest = await geckoterminalCollector.getTokenData(chain, address);
          if (latest) {
            hasChanges = true;
            const initialPrice = opp.history?.[0]?.priceUsd || opp.immediateData?.price || latest.price;
            const currentPnl = initialPrice > 0 ? ((latest.price - initialPrice) / initialPrice) * 100 : 0;
            
            const newHistory = [...(opp.history || [])];
            // Simple checkpoint logic for mobile
            const minutesSince = (now - opp.timestamp) / 60000;
            const labels: any[] = ['10m', '20m', '30m'];
            for (const label of labels) {
              const min = parseInt(label);
              if (minutesSince >= min && !newHistory.find(h => h.label === label)) {
                newHistory.push({ timestamp: now, priceUsd: latest.price, label });
              }
            }

            const maxPrice = Math.max(...newHistory.map(h => h.priceUsd), latest.price);
            const maxGain = initialPrice > 0 ? ((maxPrice - initialPrice) / initialPrice) * 100 : 0;

            opps[i] = {
              ...opp,
              lastUpdated: now,
              history: newHistory,
              immediateData: {
                ...opp.immediateData!,
                price: latest.price,
                liquidity: latest.liquidity || opp.immediateData?.liquidity
              },
              performance: {
                maxGain,
                maxLoss: opp.performance?.maxLoss || 0,
                currentPnl,
                isRugged: currentPnl < -90 || !!opp.immediateData?.risk?.honeypot
              },
              isWinner: maxGain > 50
            };
          }
        }

        if (hasChanges) set({ opportunities: opps });
      },

      markAsRead: (id) => set(state => ({
        opportunities: state.opportunities.map(o => o.id === id ? { ...o, isRead: true } : o)
      })),

      toggleStatus: (id) => set(state => ({
        opportunities: state.opportunities.map(o => {
            if (o.id !== id) return o;
            const next = o.status === 'WATCHING' ? 'NEW' : 'WATCHING';
            return { ...o, status: next };
        })
      }))
    }),
    {
      name: 'whalewatcher-storage',
      storage: createJSONStorage(() => mmkvStorage),
    }
  )
);
