import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Linking, Share } from 'react-native';
import { Opportunity } from '../types';
import { useAppStore } from '../store';
import { AlertTriangle, CheckCircle, ExternalLink, Eye, Share2, TrendingUp, ChevronDown, ChevronUp, BrainCircuit, Activity, RefreshCw, Globe, Zap } from 'lucide-react-native';
import { AlphaScoreBar } from './AlphaScoreBar';
import { formatDistanceToNow } from 'date-fns';

interface Props {
  opportunity: Opportunity;
}

export const OpportunityCard: React.FC<Props> = ({ opportunity }) => {
  const [expanded, setExpanded] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const { toggleStatus, runAIAnalysis } = useAppStore();
  const data = opportunity.immediateData;
  const risk = data?.risk;
  const perf = opportunity.performance;
  
  const isSafe = !risk?.checkFailed && !risk?.honeypot;
  const isWatching = opportunity.status === 'WATCHING';

  const handleManualAnalyze = async () => {
      setAnalyzing(true);
      await runAIAnalysis(opportunity.id);
      setAnalyzing(false);
  };

  const handleBuy = () => {
    if (data?.address) {
      const url = `https://jup.ag/swap/SOL-${data.address}`;
      Linking.openURL(url);
    }
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message: `Found Alpha on Whale Watcher: $${opportunity.symbol} - Score ${opportunity.alphaScore}/10`,
      });
    } catch (error) {}
  };

  const getPnlColor = (val?: number) => {
    if (val === undefined) return 'text-muted-foreground';
    return val >= 0 ? 'text-green-500' : 'text-red-500';
  };

  return (
    <View className={`bg-card rounded-[32px] p-6 mb-5 border ${expanded ? 'border-primary/40' : 'border-secondary/60'} shadow-2xl shadow-black/40`}>
      {/* Header Badge Row */}
      <View className="flex-row justify-between items-center mb-5">
        <View className="flex-row items-center gap-2">
            <View className={`flex-row items-center px-2.5 py-1.5 rounded-xl border ${isSafe ? 'bg-emerald-500/5 border-emerald-500/20' : 'bg-red-500/5 border-red-500/20'}`}>
                <View className={`w-1.5 h-1.5 rounded-full mr-2 ${isSafe ? 'bg-emerald-500' : 'bg-red-500'}`} />
                <Text className={`text-[8px] font-black tracking-widest ${isSafe ? 'text-emerald-500' : 'text-red-500'}`}>
                    {isSafe ? 'VERIFIED' : 'THREAT'}
                </Text>
            </View>
            {opportunity.isWinner && (
                <View className="bg-yellow-500/10 border border-yellow-500/20 px-2.5 py-1.5 rounded-xl">
                    <Text className="text-[8px] font-black text-yellow-500 tracking-widest">ALPHA TARGET 🏆</Text>
                </View>
            )}
        </View>
        <Text className="text-[9px] text-muted-foreground/60 font-black uppercase tracking-tighter">
            {formatDistanceToNow(opportunity.timestamp)} ago
        </Text>
      </View>

      {/* Main Signal Display */}
      <TouchableOpacity onPress={() => setExpanded(!expanded)} activeOpacity={0.8}>
          <View className="flex-row justify-between items-start mb-4">
            <View className="flex-1">
                <Text className="text-3xl font-black text-foreground tracking-tighter italic uppercase">{opportunity.symbol}</Text>
                <Text className="text-[10px] text-muted-foreground/80 mt-1 leading-4 font-medium" numberOfLines={expanded ? 0 : 2}>
                    {opportunity.rawEvent.title}
                </Text>
            </View>
            {perf && (
                <View className="items-end bg-secondary/30 p-3 rounded-2xl border border-secondary/50">
                    <Text className={`text-xl font-black font-mono tracking-tighter ${getPnlColor(perf.currentPnl)}`}>
                        {perf.currentPnl !== undefined && perf.currentPnl > 0 ? '+' : ''}{(perf.currentPnl ?? 0).toFixed(1)}%
                    </Text>
                    <Text className="text-[7px] text-muted-foreground/50 font-black uppercase tracking-widest mt-1">REAL-TIME PNL</Text>
                </View>
            )}
          </View>
      </TouchableOpacity>

      <AlphaScoreBar score={opportunity.alphaScore || 0} opportunity={opportunity} />

      {/* Tactical Data Grid */}
      <View className="flex-row flex-wrap gap-2 mt-4 mb-6">
        <View className="bg-secondary/20 px-4 py-2 rounded-2xl border border-secondary/40">
            <Text className="text-[7px] font-black text-muted-foreground/60 uppercase tracking-widest mb-0.5">Liquidity</Text>
            <Text className="text-[12px] font-black text-foreground font-mono italic">${((data?.liquidity ?? 0) / 1000).toFixed(1)}K</Text>
        </View>
        {perf?.maxGain !== undefined && (
            <View className="bg-emerald-500/5 px-4 py-2 rounded-2xl border border-emerald-500/10">
                <Text className="text-[7px] font-black text-emerald-500/40 uppercase tracking-widest mb-0.5">Peak Yield</Text>
                <Text className="text-[12px] font-black text-emerald-500 font-mono italic">+{(perf.maxGain ?? 0).toFixed(1)}%</Text>
            </View>
        )}
        <View className="bg-secondary/20 px-4 py-2 rounded-2xl border border-secondary/40">
            <Text className="text-[7px] font-black text-muted-foreground/60 uppercase tracking-widest mb-0.5">Holders</Text>
            <Text className="text-[12px] font-black text-foreground font-mono italic">
                {typeof data?.holders === 'number' ? data.holders : (data?.holders as any)?.total || '---'}
            </Text>
        </View>
      </View>

      {/* Deep Intelligence Section */}
      {expanded && (
          <View className="pt-6 mt-2 border-t border-secondary/40">
              {opportunity.aiAnalysis ? (
                  <View className="bg-primary/5 p-5 rounded-3xl border border-primary/10 mb-5 relative overflow-hidden">
                      <View className="absolute -top-4 -right-4 opacity-5">
                          <BrainCircuit size={80} color="#00f2ff" />
                      </View>
                      <View className="flex-row items-center mb-3">
                          <Activity size={12} color="#00f2ff" />
                          <Text className="text-[9px] font-black text-primary ml-2 uppercase tracking-widest">Intelligence Briefing</Text>
                      </View>
                      <Text className="text-xs text-foreground/90 leading-5 font-medium italic">
                          "{opportunity.aiAnalysis.whyItMatters}"
                      </Text>
                      
                      {opportunity.immediateData?.techAnalysisSummary && (
                          <View className="mt-4 pt-4 border-t border-primary/10">
                              <Text className="text-[8px] font-black text-primary/40 uppercase tracking-widest mb-2">Technical Projection</Text>
                              <View className="bg-black/20 p-3 rounded-xl border border-primary/5">
                                <Text className="text-[11px] font-bold text-foreground/80 leading-4">
                                    {opportunity.immediateData.techAnalysisSummary}
                                </Text>
                              </View>
                          </View>
                      )}
                  </View>
              ) : (
                  <TouchableOpacity 
                    onPress={handleManualAnalyze}
                    disabled={analyzing}
                    className="bg-secondary/20 p-6 rounded-[24px] mb-5 border border-secondary/40 border-dashed items-center flex-row justify-center active:scale-95 transition-all"
                  >
                      <RefreshCw size={16} color={analyzing ? "#00f2ff" : "#94a3b8"} />
                      <Text className="text-[9px] text-muted-foreground font-black ml-3 uppercase tracking-widest">
                          {analyzing ? 'Decoding Intel...' : 'Request AI Briefing'}
                      </Text>
                  </TouchableOpacity>
              )}

              {data?.address && (
                  <View className="flex-row items-center bg-black/20 rounded-2xl p-4 mb-6 border border-secondary/20">
                      <View className="bg-secondary/40 p-2 rounded-lg mr-3">
                        <Globe size={12} color="#94a3b8" />
                      </View>
                      <Text className="text-[10px] font-mono text-muted-foreground/60 flex-1 tracking-tighter" numberOfLines={1}>
                          {data.address}
                      </Text>
                      <TouchableOpacity onPress={() => Linking.openURL(`https://solscan.io/token/${data.address}`)} className="p-2">
                          <ExternalLink size={14} color="#00f2ff" />
                      </TouchableOpacity>
                  </View>
              )}
          </View>
      )}

      {/* Action Commands */}
      <View className="flex-row gap-3">
        <TouchableOpacity 
            onPress={handleBuy}
            className="flex-1 bg-primary h-14 rounded-[20px] items-center justify-center shadow-2xl shadow-primary/40 active:scale-95"
        >
            <View className="flex-row items-center">
                <Zap size={16} color="#0a0e1a" fill="#0a0e1a" />
                <Text className="text-[#0a0e1a] font-black uppercase tracking-widest text-[11px] ml-3 italic">Execute Trade</Text>
            </View>
        </TouchableOpacity>
        
        <TouchableOpacity 
            onPress={() => toggleStatus(opportunity.id)}
            className={`h-14 w-14 rounded-[20px] items-center justify-center border ${isWatching ? 'bg-primary/10 border-primary/40' : 'bg-secondary/40 border-secondary/60'}`}
        >
            <Eye size={22} color={isWatching ? '#00f2ff' : '#475569'} />
        </TouchableOpacity>
      </View>
    </View>
  );
};
