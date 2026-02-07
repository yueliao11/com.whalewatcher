import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAppStore } from '../store';
import { ChevronLeft, Save, Zap, BrainCircuit, Key, Sliders } from 'lucide-react-native';
import { AIProvider } from '../types';
import LinearGradient from 'react-native-linear-gradient';

export const SettingsScreen = ({ navigation }: any) => {
  const { settings, updateSettings } = useAppStore();
  const [localSettings, setLocalSettings] = useState(settings);

  const handleSave = () => {
    updateSettings(localSettings);
    navigation.goBack();
  };

  const providers: AIProvider[] = ['OPENAI', 'OPENROUTE', 'DEEPSEEK', 'NVIDIA', 'CUSTOM'];

  const SectionHeader = ({ icon: Icon, title, sub }: { icon: any, title: string, sub?: string }) => (
      <View className="flex-row items-center mb-4 ml-1">
          <View className="w-10 h-10 bg-primary/10 rounded-2xl items-center justify-center border border-primary/20">
            <Icon size={18} color="#00f2ff" />
          </View>
          <View className="ml-4">
            <Text className="text-foreground font-black uppercase text-[11px] tracking-widest">{title}</Text>
            {sub && <Text className="text-muted-foreground/50 text-[8px] font-bold uppercase tracking-widest mt-0.5">{sub}</Text>}
          </View>
      </View>
  );

  return (
    <View className="flex-1 bg-background">
      <SafeAreaView className="flex-1" edges={['top', 'left', 'right']}>
        {/* Header */}
        <View className="px-6 py-6 flex-row items-center justify-between border-b border-secondary/30">
            <TouchableOpacity onPress={() => navigation.goBack()} className="w-10 h-10 bg-secondary/50 rounded-xl items-center justify-center border border-secondary">
                <ChevronLeft size={20} color="#94a3b8" />
            </TouchableOpacity>
            <Text className="text-lg font-black text-foreground tracking-tighter italic uppercase">Control Center</Text>
            <View className="w-10" />
        </View>

        <ScrollView className="p-6" contentContainerStyle={{ paddingBottom: 120 }} showsVerticalScrollIndicator={false}>
            <View className="space-y-10">
                
                {/* AI Intelligence Module */}
                <View>
                    <SectionHeader icon={BrainCircuit} title="Intelligence Engine" sub="Neural network configuration" />
                    
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} className="flex-row mb-4">
                        {providers.map(p => (
                            <TouchableOpacity 
                                key={p}
                                onPress={() => setLocalSettings({...localSettings, ai: {...localSettings.ai, provider: p}})}
                                className={`mr-3 px-5 py-2.5 rounded-2xl border ${localSettings.ai.provider === p ? 'bg-primary border-primary shadow-sm shadow-primary/20' : 'bg-secondary/30 border-secondary/60'}`}
                            >
                                <Text className={`text-[9px] font-black tracking-widest ${localSettings.ai.provider === p ? 'text-background' : 'text-muted-foreground'}`}>{p}</Text>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                    
                    <View className="bg-card/40 p-6 rounded-[32px] border border-secondary/60 space-y-5">
                        <View>
                            <Text className="text-[8px] font-black text-muted-foreground uppercase mb-2 ml-1 tracking-widest">Access Token</Text>
                            <TextInput 
                                className="bg-black/20 text-foreground p-4 rounded-2xl border border-secondary/40 font-mono text-[11px] italic"
                                placeholder="ENTER API KEY"
                                placeholderTextColor="#334155"
                                value={localSettings.ai.apiKey}
                                onChangeText={t => setLocalSettings({...localSettings, ai: {...localSettings.ai, apiKey: t}})}
                                secureTextEntry
                            />
                        </View>
                        <View>
                            <Text className="text-[8px] font-black text-muted-foreground uppercase mb-2 ml-1 tracking-widest">Endpoint URL</Text>
                            <TextInput 
                                className="bg-black/20 text-foreground p-4 rounded-2xl border border-secondary/40 font-mono text-[11px] italic"
                                value={localSettings.ai.baseUrl}
                                onChangeText={t => setLocalSettings({...localSettings, ai: {...localSettings.ai, baseUrl: t}})}
                            />
                        </View>
                        <View>
                            <Text className="text-[8px] font-black text-muted-foreground uppercase mb-2 ml-1 tracking-widest">Model Identifier</Text>
                            <TextInput 
                                className="bg-black/20 text-foreground p-4 rounded-2xl border border-secondary/40 font-mono text-[11px] italic"
                                value={localSettings.ai.model}
                                onChangeText={t => setLocalSettings({...localSettings, ai: {...localSettings.ai, model: t}})}
                            />
                        </View>
                    </View>
                </View>

                {/* Tactical Constraints */}
                <View>
                    <SectionHeader icon={Zap} title="Momentum Logic" sub="Signal detection parameters" />
                    <View className="bg-card/40 p-6 rounded-[32px] border border-secondary/60 space-y-5">
                        <View className="flex-row gap-4">
                            <View className="flex-1">
                                <Text className="text-[8px] font-black text-muted-foreground uppercase mb-2 ml-1 tracking-widest">MIN 1H %</Text>
                                <TextInput 
                                    className="bg-black/20 text-foreground p-4 rounded-2xl border border-secondary/40 font-mono text-[11px] italic text-center"
                                    keyboardType="numeric"
                                    value={localSettings.momentum.minChange1h.toString()}
                                    onChangeText={t => setLocalSettings({...localSettings, momentum: {...localSettings.momentum, minChange1h: parseInt(t) || 0}})}
                                />
                            </View>
                            <View className="flex-1">
                                <Text className="text-[8px] font-black text-muted-foreground uppercase mb-2 ml-1 tracking-widest">MIN 24H %</Text>
                                <TextInput 
                                    className="bg-black/20 text-foreground p-4 rounded-2xl border border-secondary/40 font-mono text-[11px] italic text-center"
                                    keyboardType="numeric"
                                    value={localSettings.momentum.minChange24h.toString()}
                                    onChangeText={t => setLocalSettings({...localSettings, momentum: {...localSettings.momentum, minChange24h: parseInt(t) || 0}})}
                                />
                            </View>
                        </View>
                        <View>
                            <Text className="text-[8px] font-black text-muted-foreground uppercase mb-2 ml-1 tracking-widest">Min Liquidity threshold (USD)</Text>
                            <TextInput 
                                className="bg-black/20 text-foreground p-4 rounded-2xl border border-secondary/40 font-mono text-[11px] italic"
                                keyboardType="numeric"
                                value={localSettings.momentum.minLiquidityUsd.toString()}
                                onChangeText={t => setLocalSettings({...localSettings, momentum: {...localSettings.momentum, minLiquidityUsd: parseInt(t) || 0}})}
                            />
                        </View>
                    </View>
                </View>

                {/* Data Acquisition Keys */}
                <View>
                    <SectionHeader icon={Key} title="External Uplinks" sub="API Data Integrations" />
                    <View className="bg-card/40 p-6 rounded-[32px] border border-secondary/60 space-y-5">
                        <View>
                            <Text className="text-[8px] font-black text-muted-foreground uppercase mb-2 ml-1 tracking-widest">Bitquery V2 Uplink</Text>
                            <TextInput 
                                className="bg-black/20 text-foreground p-4 rounded-2xl border border-secondary/40 font-mono text-[11px] italic"
                                placeholder="UPLINK TOKEN"
                                value={localSettings.apiKeys.bitquery}
                                onChangeText={t => setLocalSettings({...localSettings, apiKeys: {...localSettings.apiKeys, bitquery: t}})}
                                secureTextEntry
                            />
                        </View>
                    </View>
                </View>

                {/* Global Overrides */}
                <View>
                    <SectionHeader icon={Sliders} title="Core Filters" sub="Global signal overrides" />
                    <View className="bg-card/40 p-6 rounded-[32px] border border-secondary/60 space-y-5">
                        <View>
                            <Text className="text-[8px] font-black text-muted-foreground uppercase mb-2 ml-1 tracking-widest">Min Alpha Score: {localSettings.filters.minScore}</Text>
                            <TextInput 
                                className="bg-black/20 text-foreground p-4 rounded-2xl border border-secondary/40 font-mono text-[11px] italic"
                                keyboardType="numeric"
                                value={localSettings.filters.minScore.toString()}
                                onChangeText={t => setLocalSettings({...localSettings, filters: {...localSettings.filters, minScore: parseInt(t) || 0}})}
                            />
                        </View>
                    </View>
                </View>

            </View>
        </ScrollView>

        {/* Command Footer */}
        <View className="absolute bottom-0 left-0 right-0 p-6 bg-background/80">
            <TouchableOpacity 
                onPress={handleSave}
                activeOpacity={0.9}
                className="h-16 rounded-[24px] overflow-hidden"
            >
                <LinearGradient
                    colors={['#00f2ff', '#3b82f6']}
                    start={{x: 0, y: 0}}
                    end={{x: 1, y: 0}}
                    style={{ flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}
                >
                    <Save size={20} color="#0a0e1a" />
                    <Text className="text-[#0a0e1a] font-black uppercase tracking-widest text-[12px] ml-3 italic">Deploy Changes</Text>
                </LinearGradient>
            </TouchableOpacity>
        </View>
      </SafeAreaView>
    </View>
  );
};
