import { Opportunity, AlphaFingerprint, AlphaScoreDetails } from '../types';

const DEFAULT_PROFILE: AlphaFingerprint = {
    initialLiquidity: 15000, 
    initialTxns: 300,        
    holderCount: 150         
};

export const alphaHunter = {
  // 1. Calculate Average Winner Profile from local history
  getWinnerProfile: (opportunities: Opportunity[]): AlphaFingerprint | null => {
    const winners = opportunities.filter(o => o.isWinner && o.fingerprint);
    if (winners.length < 3) return null; 

    const total = winners.length;
    const sum = winners.reduce((acc, curr) => ({
        initialLiquidity: acc.initialLiquidity + (curr.fingerprint?.initialLiquidity || 0),
        initialTxns: acc.initialTxns + (curr.fingerprint?.initialTxns || 0),
        holderCount: acc.holderCount + (curr.fingerprint?.holderCount || 0)
    }), { initialLiquidity: 0, initialTxns: 0, holderCount: 0 });

    return {
        initialLiquidity: sum.initialLiquidity / total,
        initialTxns: (sum.initialTxns || 0) / total,
        holderCount: (sum.holderCount || 0) / total
    };
  },

  scoreCandidate: (candidate: Opportunity, history: Opportunity[]): { score: number, details: AlphaScoreDetails } => {
    if (!candidate.immediateData) return { score: 0, details: { liquidityScore: 0, activityScore: 0, holderScore: 0 } };
    
    const dynamicProfile = alphaHunter.getWinnerProfile(history);
    const profile = dynamicProfile || DEFAULT_PROFILE;

    const data = candidate.immediateData;
    const details: AlphaScoreDetails = { liquidityScore: 0, activityScore: 0, holderScore: 0 };
    
    // A. Liquidity Score (Max 4.0)
    const liq = data.liquidity || 0;
    if (liq > 0) {
        const liqRatio = liq / profile.initialLiquidity;
        if (liqRatio >= 0.8 && liqRatio <= 3.0) details.liquidityScore = 4.0;
        else if (liqRatio < 0.1) details.liquidityScore = 0.5;
        else details.liquidityScore = 2.0;
    }
    
    // B. Activity (Max 4.0)
    const txns = data.txns24h || 0;
    const activityRatio = txns / (profile.initialTxns || 100);
    if (activityRatio > 2.0) details.activityScore = 4.0;
    else if (activityRatio > 1.0) details.activityScore = 3.0;
    else details.activityScore = 1.0;

    // C. Holders (Max 2.0)
    const holders = typeof data.holders === 'number' ? data.holders : (typeof data.holders === 'object' ? data.holders.total : 0);
    const targetHolders = profile.holderCount || 100;
    if (holders > targetHolders) details.holderScore = 2.0;
    else if (holders > targetHolders * 0.5) details.holderScore = 1.0;
    else details.holderScore = 0.5;

    const score = details.liquidityScore + details.activityScore + details.holderScore;

    return {
        score: Math.min(Math.max(Number((score ?? 0).toFixed(1)), 0), 10),
        details
    };
  }
};
