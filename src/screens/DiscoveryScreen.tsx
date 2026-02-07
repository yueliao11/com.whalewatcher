import React, { useEffect, useState, useMemo } from 'react';
import { View, Text, FlatList, TouchableOpacity, RefreshControl, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAppStore } from '../store';
import { OpportunityCard } from '../components/OpportunityCard';
import { Radar, RefreshCw, Settings as SettingsIcon, TrendingUp, Trophy, Zap, Twitter, Activity, Globe } from 'lucide-react-native';
import LinearGradient from 'react-native-linear-gradient';

type Tab = 'DISCOVERY' | 'RANKING' | 'WINNERS' | 'TWITTER';

export const DiscoveryScreen = ({ navigation }: any) => {
  const { opportunities, runScan, isScanning, globalStats } = useAppStore();
  const [activeTab, setActiveTab] = useState<Tab>('DISCOVERY');

  useEffect(() => {
    runScan();
  }, []);

  const filteredOpps = useMemo(() => {
    switch (activeTab) {
      case 'WINNERS':
        return opportunities.filter(o => o.isWinner).sort((a, b) => (b.performance?.maxGain || 0) - (a.performance?.maxGain || 0));
      case 'RANKING':
        return [...opportunities].sort((a, b) => (b.performance?.currentPnl || 0) - (a.performance?.currentPnl || 0));
      default:
        return opportunities;
    }
  }, [opportunities, activeTab]);

  const TabButton = ({ id, label, icon: Icon }: { id: Tab, label: string, icon: any }) => (
    <TouchableOpacity 
        onPress={() => setActiveTab(id)}
        className={`flex-1 flex-row items-center justify-center py-3 rounded-2xl ${activeTab === id ? 'bg-primary/10 border border-primary/20' : 'bg-transparent'}`}
    >
        <Icon size={14} color={activeTab === id ? '#00f2ff' : '#94a3b8'} />
        <Text className={`ml-2 text-[10px] font-black uppercase tracking-widest ${activeTab === id ? 'text-primary' : 'text-muted-foreground'}`}>
            {label}
        </Text>
    </TouchableOpacity>
  );

  return (
    <View className="flex-1 bg-background">
      {/* Background Gradient Mesh Effect */}
      <View className="absolute inset-0 opacity-20">
          <LinearGradient colors={['rgba(0, 242, 255, 0.2)', 'transparent']} style={{ height: 300 }} />
      </View>

      <SafeAreaView className="flex-1" edges={['top', 'left', 'right']}>
        {/* Header Section */}
        <View className="px-6 py-4 flex-row justify-between items-center">
            <View>
                <Text className="text-2xl font-black text-foreground tracking-tighter italic">WHALE</Text>
                <View className="flex-row items-center mt-0.5">
                    <View className={`w-1.5 h-1.5 rounded-full mr-2 ${isScanning ? 'bg-primary' : 'bg-emerald-500'}`} />
                    <Text className="text-[8px] font-black text-primary uppercase tracking-widest">
                        {isScanning ? 'Live Scanning...' : 'System Active'}
                    </Text>
                </View>
            </View>
            <TouchableOpacity 
                onPress={() => navigation.navigate('Settings')}
                className="w-12 h-12 bg-secondary rounded-[20px] items-center justify-center border border-secondary shadow-lg shadow-black/20"
            >
                <SettingsIcon size={20} color="#94a3b8" />
            </TouchableOpacity>
        </View>

        {/* Global Stats Widget */}
        <View className="px-6 mb-6">
            <View className="bg-secondary/40 border border-secondary rounded-[28px] p-4 flex-row items-center justify-between">
                <View className="flex-row items-center">
                    <View className="w-8 h-8 rounded-full bg-emerald-500/10 items-center justify-center mr-3">
                        <Activity size={14} color="#10b981" />
                    </View>
                    <View>
                        <Text className="text-[8px] font-bold text-muted-foreground uppercase tracking-widest">Solana TVL</Text>
                        <Text className="text-sm font-bold text-foreground font-mono">
                            ${globalStats && globalStats.tvl !== undefined ? (globalStats.tvl / 1e9).toFixed(2) : '---'}B
                        </Text>
                    </View>
                </View>
                <View className="h-8 w-[1px] bg-secondary" />
                <View className="items-end">
                    <Text className="text-[8px] font-bold text-muted-foreground uppercase tracking-widest">24H Flow</Text>
                    <Text className={`text-sm font-bold font-mono ${globalStats && globalStats.change1d !== undefined && globalStats.change1d >= 0 ? 'text-emerald-500' : 'text-red-500'}`}>
                        {globalStats && globalStats.change1d !== undefined && globalStats.change1d >= 0 ? '+' : ''}{globalStats && globalStats.change1d !== undefined ? globalStats.change1d.toFixed(2) : '0.00'}%
                    </Text>
                </View>
            </View>
        </View>

        {/* Dynamic Tabs */}
        <View className="px-6 mb-4">
            <ScrollView horizontal showsHorizontalScrollIndicator={false} className="flex-row bg-secondary/30 p-1 rounded-[24px]">
                <TabButton id="DISCOVERY" label="Alpha" icon={Zap} />
                <TabButton id="RANKING" label="Ranking" icon={TrendingUp} />
                <TabButton id="WINNERS" label="Winners" icon={Trophy} />
                <TabButton id="TWITTER" label="Social" icon={Twitter} />
            </ScrollView>
        </View>

        {/* Main Content Area */}
        {activeTab === 'TWITTER' ? (
            <View className="flex-1 items-center justify-center px-10">
                <Twitter size={48} color="#1e293b" />
                <Text className="text-muted-foreground font-black text-center uppercase tracking-widest mt-6 text-xs">Social Radar Incoming</Text>
                <Text className="text-muted-foreground/40 text-[10px] text-center mt-2 leading-4 font-medium">Integration with Twitter X scraping engine currently in optimization for mobile environments.</Text>
            </View>
        ) : (
            <FlatList
                data={filteredOpps}
                keyExtractor={(item) => item.id}
                contentContainerStyle={{ padding: 20, paddingBottom: 60 }}
                renderItem={({ item }) => <OpportunityCard opportunity={item} />}
                refreshControl={
                    <RefreshControl 
                        refreshing={isScanning} 
                        onRefresh={runScan} 
                        tintColor="#00f2ff"
                        colors={['#00f2ff']}
                    />
                }
                ListEmptyComponent={
                    <View className="flex-1 items-center justify-center pt-24">
                        <View className="bg-secondary/20 p-10 rounded-full mb-8 border border-secondary/30 border-dashed">
                            <Radar size={56} color="#1e293b" />
                        </View>
                        <Text className="text-muted-foreground font-black uppercase tracking-widest text-[10px]">
                            {isScanning ? 'Initializing Wide-Area Scan...' : 'Zero Signals in Local Sector'}
                        </Text>
                        <TouchableOpacity onPress={runScan} className="mt-6 px-6 py-2 bg-secondary rounded-full">
                            <Text className="text-primary font-bold text-[10px] uppercase tracking-widest">Re-Scan Network</Text>
                        </TouchableOpacity>
                    </View>
                }
            />
        )}
      </SafeAreaView>
    </View>
  );
};
