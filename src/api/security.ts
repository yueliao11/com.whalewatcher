import { RiskInfo, ChipStructure } from '../types';

export const securityCollector = {
  checkRisk: async (address: string): Promise<RiskInfo & { chipStructure?: ChipStructure }> => {
    // GoPlus Solana Chain ID = 1399811149
    const url = `https://api.gopluslabs.io/api/v1/token_security/1399811149?contract_addresses=${address}`;
    
    try {
      const response = await fetch(url);
      if (!response.ok) return {};
      const json = await response.json();
      const result = json?.result?.[address];

      if (!result) return {};

      const riskInfo: RiskInfo = {
        honeypot: false,
        flags: [],
        holders: result.holder_count ? parseInt(result.holder_count) : 0
      };

      if (result.is_open_source === '0') riskInfo.flags?.push('NOT_OPEN_SOURCE');
      if (result.is_mintable === '1') riskInfo.flags?.push('MINTABLE');
      if (result.freeze_authority === '1') riskInfo.flags?.push('FREEZE_AUTH');
      
      const chipStructure: ChipStructure = {
          topHolders: (result.holders || []).slice(0, 10).map((h: any) => ({
              address: h.address,
              balance: h.balance,
              percentage: parseFloat(h.percent) * 100
          })),
          top10Percentage: 0,
          isLpLocked: result.lp_holder_count && parseInt(result.lp_holder_count) > 0
      };

      chipStructure.top10Percentage = chipStructure.topHolders.reduce((acc, curr) => acc + curr.percentage, 0);
      
      return { ...riskInfo, chipStructure };
    } catch (e) {
       return { checkFailed: true };
    }
  }
};
