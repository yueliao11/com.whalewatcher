import React from 'react';
import { View, Text } from 'react-native';
import { Opportunity } from '../types';
import { Zap, Droplets, Activity, Users } from 'lucide-react-native';
import LinearGradient from 'react-native-linear-gradient';

interface Props {
  score: number;
  opportunity: Opportunity;
}

export const AlphaScoreBar: React.FC<Props> = ({ score, opportunity }) => {
  const details = opportunity.alphaDetails || {
      liquidityScore: 0,
      activityScore: 0,
      holderScore: 0
  };

  const breakdown = [
    { label: 'Liq', val: details.liquidityScore, max: 4, icon: Droplets, color: '#3b82f6' },
    { label: 'Act', val: details.activityScore, max: 4, icon: Activity, color: '#f97316' },
    { label: 'Hold', val: details.holderScore, max: 2, icon: Users, color: '#a855f7' }
  ];

  return (
    <View className="mt-4 mb-2">
      <View className="flex-row justify-between items-end mb-2">
        <View className="flex-row items-center">
            <Zap size={12} color="#00f2ff" fill="#00f2ff" />
            <Text className="text-[10px] font-black text-muted-foreground uppercase tracking-widest ml-1.5">
                ALPHA POTENTIAL
            </Text>
        </View>
        <Text className="text-xl font-bold text-foreground">
            {(score ?? 0).toFixed(1)}<Text className="text-xs text-muted-foreground font-normal">/10</Text>
        </Text>
      </View>

      <View className="h-1.5 w-full bg-secondary rounded-full overflow-hidden border border-secondary relative">
        <LinearGradient
            colors={['#00f2ff', '#3b82f6']}
            start={{x: 0, y: 0}}
            end={{x: 1, y: 0}}
            style={{ width: `${((score || 0) / 10) * 100}%`, height: '100%', borderRadius: 4 }}
        />
      </View>
      
      <View className="flex-row justify-between mt-2">
         {breakdown.map((item, idx) => (
             <View key={idx} className="flex-row items-center">
                <item.icon size={10} color={item.color} />
                <Text className="text-[9px] text-muted-foreground ml-1 font-bold">{item.label} +{(item.val ?? 0).toFixed(1)}</Text>
             </View>
         ))}
      </View>
    </View>
  );
};
