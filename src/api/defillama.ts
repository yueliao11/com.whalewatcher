export const defillamaCollector = {
    fetchGlobalStats: async () => {
        try {
            const res = await fetch('https://api.llama.fi/v2/chains');
            if (!res.ok) return null;
            const data = await res.json();
            const solana = data.find((c: any) => c.name === 'Solana');
            return solana ? { tvl: solana.tvl, change1d: solana.change_1d } : null;
        } catch (e) {
            // Return demo data for offline mode
            return {
                tvl: 6330000000, // $6.33B
                change1d: 2.45,  // +2.45%
            };
        }
    }
};
