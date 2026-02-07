/**
 * Alert Detail Screen
 * Shows detailed information about a whale alert with actions
 */

import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Linking,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { WhaleAlert, AlertSeverity } from '../types/whale';
import {
  ArrowLeft,
  ExternalLink,
  Share2,
  Bell,
  TrendingUp,
  TrendingDown,
  Waves,
  Zap,
  Activity,
  DollarSign,
  Users,
  Clock,
} from 'lucide-react-native';
import { format } from 'date-fns';

interface AlertDetailScreenProps {
  route: {
    params: {
      alert: WhaleAlert;
    };
  };
  navigation: any;
}

const SeverityColors: Record<AlertSeverity, { bg: string; text: string; border: string }> = {
  LOW: { bg: 'bg-blue-500/20', text: 'text-blue-400', border: 'border-blue-500/30' },
  MEDIUM: { bg: 'bg-yellow-500/20', text: 'text-yellow-400', border: 'border-yellow-500/30' },
  HIGH: { bg: 'bg-orange-500/20', text: 'text-orange-400', border: 'border-orange-500/30' },
  CRITICAL: { bg: 'bg-red-500/20', text: 'text-red-400', border: 'border-red-500/30' },
};

const AlertTypeInfo = {
  PRICE_SPIKE: { icon: TrendingUp, color: '#22c55e', label: 'Price Spike' },
  WHALE_BUY: { icon: Waves, color: '#00f2ff', label: 'Whale Buy' },
  WHALE_SELL: { icon: TrendingDown, color: '#ef4444', label: 'Whale Sell' },
  NEW_POOL: { icon: Zap, color: '#f59e0b', label: 'New Pool' },
  LIQUIDITY_CHANGE: { icon: DollarSign, color: '#8b5cf6', label: 'Liquidity Change' },
  HOLDER_CHANGE: { icon: Users, color: '#ec4899', label: 'Holder Change' },
};

export const AlertDetailScreen = ({ route, navigation }: any) => {
  const { alert } = route.params;
  const colors = SeverityColors[alert.severity as AlertSeverity];
  const typeInfo = AlertTypeInfo[alert.type as keyof typeof AlertTypeInfo];
  const TypeIcon = typeInfo.icon;

  const handleOpenJupiter = () => {
    const url = `https://jup.ag/swap/SOL-${alert.tokenAddress}`;
    Linking.openURL(url);
  };

  const handleShare = () => {
    const message = `🚨 ${alert.tokenSymbol} Alert: ${alert.message}`;
    Linking.openURL(`https://twitter.com/intent/tweet?text=${encodeURIComponent(message)}`);
  };

  return (
    <View className="flex-1 bg-background">
      <SafeAreaView className="flex-1">
        {/* Header */}
        <View className="flex-row items-center justify-between px-4 py-3">
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            className="w-10 h-10 bg-secondary rounded-xl items-center justify-center"
          >
            <ArrowLeft size={20} color="#94a3b8" />
          </TouchableOpacity>

          <View className="flex-row gap-2">
            <TouchableOpacity
              onPress={handleShare}
              className="w-10 h-10 bg-secondary rounded-xl items-center justify-center"
            >
              <Share2 size={18} color="#94a3b8" />
            </TouchableOpacity>
          </View>
        </View>

        <ScrollView className="flex-1">
          {/* Alert Hero */}
          <View className="mx-4 mb-6">
            <View className={`p-6 rounded-3xl border ${colors.bg} ${colors.border}`}>
              <View className="flex-row items-center justify-between mb-4">
                <View className={`px-3 py-1.5 rounded-xl border ${colors.bg} ${colors.border}`}>
                  <Text className={`text-[10px] font-black uppercase tracking-wider ${colors.text}`}>
                    {alert.severity} ALERT
                  </Text>
                </View>
                <View className="flex-row items-center">
                  <Clock size={12} color="#64748b" />
                  <Text className="text-muted-foreground text-xs ml-1">
                    {format(alert.timestamp, 'MMM d, HH:mm')}
                  </Text>
                </View>
              </View>

              <View className="flex-row items-center mb-4">
                <View 
                  className="w-16 h-16 rounded-2xl items-center justify-center"
                  style={{ backgroundColor: `${typeInfo.color}20` }}
                >
                  <TypeIcon size={32} color={typeInfo.color} />
                </View>
                <View className="ml-4">
                  <Text className="text-3xl font-black text-foreground">
                    {alert.tokenSymbol}
                  </Text>
                  <Text className="text-muted-foreground text-sm">
                    {typeInfo.label}
                  </Text>
                </View>
              </View>

              <Text className="text-foreground text-lg leading-relaxed">
                {alert.message}
              </Text>
            </View>
          </View>

          {/* Stats Grid */}
          <View className="mx-4 mb-6">
            <Text className="text-muted-foreground text-xs uppercase tracking-widest mb-3">
              Alert Details
            </Text>
            <View className="flex-row flex-wrap">
              {alert.value && (
                <View className="w-1/2 p-2">
                  <View className="bg-card rounded-2xl p-4 border border-secondary/30">
                    <Text className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">
                      Value
                    </Text>
                    <Text className="text-xl font-black text-foreground mt-1">
                      ${alert.value.toLocaleString()}
                    </Text>
                  </View>
                </View>
              )}
              {alert.percentageChange && (
                <View className="w-1/2 p-2">
                  <View className="bg-card rounded-2xl p-4 border border-secondary/30">
                    <Text className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">
                      Change
                    </Text>
                    <Text className={`text-xl font-black mt-1 ${
                      alert.percentageChange > 0 ? 'text-green-500' : 'text-red-500'
                    }`}>
                      {alert.percentageChange > 0 ? '+' : ''}{alert.percentageChange}%
                    </Text>
                  </View>
                </View>
              )}
            </View>
          </View>

          {/* Token Info */}
          {alert.tokenAddress && (
            <View className="mx-4 mb-6">
              <Text className="text-muted-foreground text-xs uppercase tracking-widest mb-3">
                Token Info
              </Text>
              <View className="bg-card rounded-2xl p-4 border border-secondary/30">
                <View className="mb-3">
                  <Text className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-1">
                    Contract Address
                  </Text>
                  <Text className="text-foreground font-mono text-xs break-all">
                    {alert.tokenAddress}
                  </Text>
                </View>
                {alert.txSignature && (
                  <View>
                    <Text className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-1">
                      Transaction
                    </Text>
                    <Text className="text-foreground font-mono text-xs break-all">
                      {alert.txSignature}
                    </Text>
                  </View>
                )}
              </View>
            </View>
          )}

          {/* Action Buttons */}
          <View className="mx-4 mb-8">
            <Text className="text-muted-foreground text-xs uppercase tracking-widest mb-3">
              Quick Actions
            </Text>
            <TouchableOpacity
              onPress={handleOpenJupiter}
              className="bg-primary rounded-2xl p-4 flex-row items-center justify-center mb-3"
            >
              <Text className="text-black font-black text-base mr-2">
                Buy on Jupiter
              </Text>
              <ExternalLink size={18} color="#000" />
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => navigation.navigate('Discovery')}
              className="bg-card rounded-2xl p-4 flex-row items-center justify-center border border-secondary/30"
            >
              <Bell size={18} color="#94a3b8" />
              <Text className="text-foreground font-bold text-base ml-2">
                View in Discovery
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
};

export default AlertDetailScreen;
