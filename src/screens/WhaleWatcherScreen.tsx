/**
 * Whale Watcher Pro - Main Screen
 * Real-time whale monitoring and alerts
 */

import React, { useEffect, useState, useCallback, useRef } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  ScrollView,
  Animated,
  Dimensions,
  Switch,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useWhaleStore, useMonitoringStatus, useAlerts, useAlertRules } from '../store/whaleStore';
import { WhaleAlert, AlertSeverity, AlertType } from '../types/whale';
import { CoolButton } from '../components/CoolButton';
import { CoolScanner } from '../components/CoolScanner';
import { useCoolNotifications } from '../components/CoolNotification';
import { ParticleEffect } from '../components/ParticleEffect';
import {
  Radar,
  Bell,
  BellOff,
  Volume2,
  VolumeX,
  Settings,
  Trash2,
  Check,
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  Waves,
  Activity,
  ChevronRight,
  Zap,
} from 'lucide-react-native';
import { formatDistanceToNow } from 'date-fns';

const { width } = Dimensions.get('window');

// Animated radar component
const RadarAnimation = ({ isActive }: { isActive: boolean }) => {
  const [rotation] = useState(new Animated.Value(0));
  const [pulseAnim] = useState(new Animated.Value(1));

  useEffect(() => {
    if (isActive) {
      // Rotation animation
      Animated.loop(
        Animated.timing(rotation, {
          toValue: 1,
          duration: 3000,
          useNativeDriver: true,
        })
      ).start();

      // Pulse animation
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.5,
            duration: 1000,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: true,
          }),
        ])
      ).start();
    }
  }, [isActive]);

  const rotate = rotation.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <View className="items-center justify-center">
      <View className="w-48 h-48 rounded-full border-2 border-primary/20 items-center justify-center">
        {/* Outer ring */}
        <Animated.View
          style={{
            transform: [{ scale: pulseAnim }],
            opacity: pulseAnim.interpolate({
              inputRange: [1, 1.5],
              outputRange: [0.5, 0],
            }),
          }}
          className="absolute w-48 h-48 rounded-full border-2 border-primary"
        />
        
        {/* Middle ring */}
        <View className="w-32 h-32 rounded-full border border-primary/30 items-center justify-center">
          {/* Inner ring */}
          <View className="w-16 h-16 rounded-full bg-primary/10 items-center justify-center">
            {isActive ? (
              <Radar size={24} color="#00f2ff" />
            ) : (
              <Radar size={24} color="#64748b" />
            )}
          </View>
        </View>

        {/* Rotating scanner */}
        {isActive && (
          <Animated.View
            style={{
              transform: [{ rotate }],
            }}
            className="absolute w-24 h-1 bg-gradient-to-r from-transparent via-primary to-transparent"
          />
        )}
      </View>
      
      <Text className={`mt-4 font-black uppercase tracking-widest text-xs ${
        isActive ? 'text-primary' : 'text-muted-foreground'
      }`}>
        {isActive ? 'RADAR ACTIVE' : 'RADAR STANDBY'}
      </Text>
    </View>
  );
};

// Alert severity badge
const SeverityBadge = ({ severity }: { severity: AlertSeverity }) => {
  const colors = {
    LOW: 'bg-blue-500/20 border-blue-500/30 text-blue-400',
    MEDIUM: 'bg-yellow-500/20 border-yellow-500/30 text-yellow-400',
    HIGH: 'bg-orange-500/20 border-orange-500/30 text-orange-400',
    CRITICAL: 'bg-red-500/20 border-red-500/30 text-red-400',
  };

  return (
    <View className={`px-2 py-1 rounded-lg border ${colors[severity]}`}>
      <Text className="text-[8px] font-black uppercase tracking-wider">
        {severity}
      </Text>
    </View>
  );
};

// Alert type icon
const AlertTypeIcon = ({ type }: { type: AlertType }) => {
  const icons = {
    PRICE_SPIKE: <TrendingUp size={16} color="#22c55e" />,
    WHALE_BUY: <Waves size={16} color="#00f2ff" />,
    WHALE_SELL: <TrendingDown size={16} color="#ef4444" />,
    NEW_POOL: <Zap size={16} color="#f59e0b" />,
    LIQUIDITY_CHANGE: <Activity size={16} color="#8b5cf6" />,
    HOLDER_CHANGE: <Activity size={16} color="#ec4899" />,
  };

  return icons[type] || <Activity size={16} color="#64748b" />;
};

// Animated Alert card component with flip/slide entrance
const AlertCard = ({ 
  alert, 
  onPress, 
  onDismiss,
  index,
}: { 
  alert: WhaleAlert; 
  onPress: () => void;
  onDismiss: () => void;
  index: number;
}) => {
  // 入场动画值
  const slideAnim = useRef(new Animated.Value(-100)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.9)).current;
  const rotateAnim = useRef(new Animated.Value(-5)).current;

  useEffect(() => {
    // 延迟入场，创建瀑布效果
    const delay = index * 100;
    
    Animated.parallel([
      // 从上方滑入
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 500,
        delay,
        useNativeDriver: true,
      }),
      // 淡入
      Animated.timing(opacityAnim, {
        toValue: 1,
        duration: 400,
        delay,
        useNativeDriver: true,
      }),
      // 缩放弹跳
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 8,
        tension: 40,
        delay,
        useNativeDriver: true,
      }),
      // 旋转归位
      Animated.timing(rotateAnim, {
        toValue: 0,
        duration: 500,
        delay,
        useNativeDriver: true,
      }),
    ]).start();
  }, [index]);

  // 新消息闪烁效果
  const [isNew, setIsNew] = useState(true);
  const glowAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (isNew && !alert.isRead) {
      // 新消息发光动画
      Animated.loop(
        Animated.sequence([
          Animated.timing(glowAnim, {
            toValue: 1,
            duration: 600,
            useNativeDriver: true,
          }),
          Animated.timing(glowAnim, {
            toValue: 0,
            duration: 600,
            useNativeDriver: true,
          }),
        ]),
        { iterations: 3 }
      ).start();

      // 3秒后停止闪烁
      const timer = setTimeout(() => {
        setIsNew(false);
        glowAnim.setValue(0);
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [isNew, alert.isRead]);

  const glowOpacity = glowAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 0.5],
  });

  return (
    <Animated.View
      style={{
        transform: [
          { translateY: slideAnim },
          { scale: scaleAnim },
          { rotate: rotateAnim.interpolate({
            inputRange: [-5, 0],
            outputRange: ['-5deg', '0deg'],
          })},
        ],
        opacity: opacityAnim,
      }}
    >
      {/* 新消息发光背景 */}
      {isNew && !alert.isRead && (
        <Animated.View
          style={{
            position: 'absolute',
            inset: -4,
            borderRadius: 20,
            backgroundColor: '#39ff14',
            opacity: glowOpacity,
          }}
        />
      )}
      
      <TouchableOpacity
        onPress={onPress}
        activeOpacity={0.9}
        className={`mx-4 mb-3 p-4 rounded-2xl border ${
          alert.isRead 
            ? 'bg-card/50 border-secondary/30' 
            : 'bg-card border-primary/30'
        }`}
      >
        <View className="flex-row items-start justify-between">
          <View className="flex-row items-center flex-1">
            <View className={`w-10 h-10 rounded-xl items-center justify-center ${
              alert.isRead ? 'bg-secondary/30' : 'bg-primary/10'
            }`}>
              <AlertTypeIcon type={alert.type} />
            </View>
            
            <View className="ml-3 flex-1">
              <View className="flex-row items-center gap-2">
                <Text className="text-foreground font-black text-base">
                  {alert.tokenSymbol}
                </Text>
                <SeverityBadge severity={alert.severity} />
              </View>
              <Text 
                className="text-xs mt-1"
                style={{ color: '#39ff14' }}
                numberOfLines={2}
              >
                {alert.message}
              </Text>
            </View>
          </View>

          <View className="items-end">
            <Text className="text-[10px]" style={{ color: '#39ff14', opacity: 0.8 }}>
              {formatDistanceToNow(alert.timestamp, { addSuffix: true })}
            </Text>
            {!alert.isRead && (
              <View className="w-2 h-2 rounded-full bg-primary mt-2" />
            )}
          </View>
        </View>

        {/* Quick actions */}
        <View className="flex-row justify-end mt-3 pt-3 border-t border-secondary/20">
          <TouchableOpacity
            onPress={onDismiss}
            className="p-2 rounded-lg bg-secondary/30"
          >
            <Trash2 size={14} color="#64748b" />
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
};

// Main screen component
export const WhaleWatcherScreen = ({ navigation }: any) => {
  const handleAlertPress = (alert: WhaleAlert) => {
    navigation.navigate('AlertDetail', { alert });
  };
  const { isMonitoring, start, stop } = useMonitoringStatus();
  const { alerts, unreadCount, markAllAsRead, dismiss } = useAlerts();
  const { rules, toggle } = useAlertRules();
  const { toggleVoice, settings } = useWhaleStore();
  const [activeTab, setActiveTab] = useState<'radar' | 'alerts' | 'rules'>('radar');
  
  // Refs for animations and list
  const flatListRef = useRef<FlatList>(null);
  const scrollViewRef = useRef<ScrollView>(null);
  const previousAlertsLength = useRef(alerts.length);
  const [newDetection, setNewDetection] = useState(false);

  // Start monitoring on mount
  useEffect(() => {
    if (!isMonitoring) {
      start();
    }
    return () => {
      // Don't stop on unmount - keep monitoring in background
    };
  }, []);

  // 检测新 alert 并滚动到顶部
  useEffect(() => {
    if (alerts.length > previousAlertsLength.current) {
      // 有新 alert
      setNewDetection(true);
      
      // 如果在 alerts tab，滚动到顶部
      if (activeTab === 'alerts' && flatListRef.current) {
        flatListRef.current.scrollToOffset({ offset: 0, animated: true });
      }
      
      // 如果在 radar tab，滚动 Recent Activity 到可见
      if (activeTab === 'radar' && scrollViewRef.current) {
        // 延迟一下等待动画
        setTimeout(() => {
          scrollViewRef.current?.scrollToEnd({ animated: true });
        }, 500);
      }
      
      // 重置检测状态
      setTimeout(() => setNewDetection(false), 2000);
    }
    previousAlertsLength.current = alerts.length;
  }, [alerts.length, activeTab]);

  const handleToggleMonitoring = () => {
    if (isMonitoring) {
      stop();
    } else {
      start();
    }
  };

  const handleRadarDetect = () => {
    // 雷达检测到信号时的回调
    setNewDetection(true);
    setTimeout(() => setNewDetection(false), 1000);
  };

  const getUnreadAlerts = () => alerts.filter(a => !a.isRead);
  const getCriticalAlerts = () => alerts.filter(a => a.severity === 'CRITICAL');

  return (
    <View className="flex-1 bg-background">
      <SafeAreaView className="flex-1" edges={['top', 'left', 'right']}>
        {/* Header */}
        <View className="px-6 py-4 flex-row justify-between items-center">
          <View>
            <Text className="text-2xl font-black text-foreground tracking-tighter italic">
              WHALE WATCHER
            </Text>
            <View className="flex-row items-center mt-1">
              <View className={`w-2 h-2 rounded-full mr-2 ${
                isMonitoring ? 'bg-green-500 animate-pulse' : 'bg-red-500'
              }`} />
              <Text className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">
                {isMonitoring ? 'LIVE MONITORING' : 'STANDBY'}
              </Text>
            </View>
          </View>

          <View className="flex-row items-center gap-2">
            {unreadCount > 0 && (
              <View className="bg-primary/20 px-3 py-1 rounded-full">
                <Text className="text-primary text-xs font-black">
                  {unreadCount}
                </Text>
              </View>
            )}
            <TouchableOpacity
              onPress={() => navigation.navigate('Settings')}
              className="w-10 h-10 bg-secondary rounded-xl items-center justify-center"
            >
              <Settings size={20} color="#94a3b8" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Stats Row */}
        <View className="flex-row px-4 mb-4">
          <View className="flex-1 bg-card/50 rounded-2xl p-4 mx-2 border border-secondary/30">
            <Text className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">
              Total Alerts
            </Text>
            <Text className="text-2xl font-black text-foreground mt-1">
              {alerts.length}
            </Text>
          </View>
          <View className="flex-1 bg-card/50 rounded-2xl p-4 mx-2 border border-secondary/30">
            <Text className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">
              Unread
            </Text>
            <Text className="text-2xl font-black text-primary mt-1">
              {unreadCount}
            </Text>
          </View>
          <View className="flex-1 bg-card/50 rounded-2xl p-4 mx-2 border border-secondary/30">
            <Text className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">
              Critical
            </Text>
            <Text className="text-2xl font-black text-red-500 mt-1">
              {getCriticalAlerts().length}
            </Text>
          </View>
        </View>

        {/* Tab Navigation */}
        <View className="flex-row px-6 mb-4">
          {[
            { id: 'radar', label: 'RADAR', icon: Radar },
            { id: 'alerts', label: 'ALERTS', icon: Bell },
            { id: 'rules', label: 'RULES', icon: Settings },
          ].map((tab) => (
            <TouchableOpacity
              key={tab.id}
              onPress={() => setActiveTab(tab.id as any)}
              className={`flex-1 flex-row items-center justify-center py-3 mx-1 rounded-xl ${
                activeTab === tab.id
                  ? 'bg-primary/20 border border-primary/30'
                  : 'bg-secondary/30'
              }`}
            >
              <tab.icon
                size={14}
                color={activeTab === tab.id ? '#00f2ff' : '#64748b'}
              />
              <Text
                className={`ml-2 text-[10px] font-black uppercase tracking-widest ${
                  activeTab === tab.id ? 'text-primary' : 'text-muted-foreground'
                }`}
              >
                {tab.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Tab Content */}
        {activeTab === 'radar' && (
          <ScrollView 
            ref={scrollViewRef}
            className="flex-1"
            showsVerticalScrollIndicator={false}
          >
            <View className="items-center py-8">
              <CoolScanner 
                isScanning={isMonitoring} 
                size={200} 
                onDetect={handleRadarDetect}
              />
            </View>

            {/* Control Panel */}
            <View className="mx-6 p-6 bg-card rounded-3xl border border-secondary/30">
              <Text className="text-foreground font-black uppercase tracking-widest text-sm mb-4">
                Control Center
              </Text>

              {/* Monitoring Toggle */}
              <View className="flex-row items-center justify-between py-3 border-b border-secondary/20">
                <View className="flex-row items-center">
                  <View className={`w-10 h-10 rounded-xl items-center justify-center ${
                    isMonitoring ? 'bg-green-500/20' : 'bg-secondary/30'
                  }`}>
                    {isMonitoring ? (
                      <Activity size={20} color="#22c55e" />
                    ) : (
                      <Activity size={20} color="#64748b" />
                    )}
                  </View>
                  <View className="ml-3">
                    <Text className="text-foreground font-bold">Monitoring</Text>
                    <Text className="text-muted-foreground text-xs">
                      {isMonitoring ? 'Active - scanning every 30s' : 'Paused'}
                    </Text>
                  </View>
                </View>
                <Switch
                  value={isMonitoring}
                  onValueChange={handleToggleMonitoring}
                  trackColor={{ false: '#334155', true: '#00f2ff50' }}
                  thumbColor={isMonitoring ? '#00f2ff' : '#64748b'}
                />
              </View>

              {/* Voice Toggle */}
              <View className="flex-row items-center justify-between py-3 border-b border-secondary/20">
                <View className="flex-row items-center">
                  <View className="w-10 h-10 rounded-xl bg-secondary/30 items-center justify-center">
                    {settings.voiceEnabled ? (
                      <Volume2 size={20} color="#00f2ff" />
                    ) : (
                      <VolumeX size={20} color="#64748b" />
                    )}
                  </View>
                  <View className="ml-3">
                    <Text className="text-foreground font-bold">Voice Alerts</Text>
                    <Text className="text-muted-foreground text-xs">
                      {settings.voiceEnabled ? 'Enabled' : 'Muted'}
                    </Text>
                  </View>
                </View>
                <Switch
                  value={settings.voiceEnabled}
                  onValueChange={toggleVoice}
                  trackColor={{ false: '#334155', true: '#00f2ff50' }}
                  thumbColor={settings.voiceEnabled ? '#00f2ff' : '#64748b'}
                />
              </View>

              {/* Active Rules */}
              <View className="py-3">
                <Text className="text-muted-foreground text-xs mb-2">
                  Active Rules ({rules.filter(r => r.enabled).length}/{rules.length})
                </Text>
                <View className="flex-row flex-wrap gap-2">
                  {rules.filter(r => r.enabled).map((rule) => (
                    <View
                      key={rule.id}
                      className="bg-primary/10 px-3 py-1.5 rounded-lg border border-primary/20"
                    >
                      <Text className="text-primary text-[10px] font-bold">
                        {rule.name}
                      </Text>
                    </View>
                  ))}
                </View>
              </View>
            </View>

            {/* Recent Activity */}
            {alerts.length > 0 && (
              <View className="mx-6 mt-6">
                <View className="flex-row justify-between items-center mb-3">
                  <Text className="text-foreground font-black uppercase tracking-widest text-sm">
                    Recent Activity
                  </Text>
                  <TouchableOpacity onPress={markAllAsRead}>
                    <Text className="text-primary text-xs font-bold">Mark all read</Text>
                  </TouchableOpacity>
                </View>
                
                {alerts.slice(0, 3).map((alert, index) => (
                  <AlertCard
                    key={alert.id}
                    alert={alert}
                    index={index}
                    onPress={() => handleAlertPress(alert)}
                    onDismiss={() => dismiss(alert.id)}
                  />
                ))}
              </View>
            )}
          </ScrollView>
        )}

        {activeTab === 'alerts' && (
          <View className="flex-1">
            {alerts.length === 0 ? (
              <View className="flex-1 items-center justify-center px-10">
                <Bell size={48} color="#1e293b" />
                <Text className="text-muted-foreground font-black text-center uppercase tracking-widest mt-6 text-xs">
                  No Alerts Yet
                </Text>
                <Text className="text-muted-foreground/50 text-xs text-center mt-2">
                  When whale activity is detected, it will appear here
                </Text>
              </View>
            ) : (
              <FlatList
                ref={flatListRef}
                data={alerts}
                keyExtractor={(item) => item.id}
                renderItem={({ item, index }) => (
                  <AlertCard
                    alert={item}
                    index={index}
                    onPress={() => handleAlertPress(item)}
                    onDismiss={() => dismiss(item.id)}
                  />
                )}
                contentContainerStyle={{ paddingBottom: 100 }}
                showsVerticalScrollIndicator={false}
              />
            )}
          </View>
        )}

        {activeTab === 'rules' && (
          <ScrollView className="flex-1 px-4">
            <Text className="text-muted-foreground text-xs uppercase tracking-widest mb-3 px-2">
              Alert Rules
            </Text>
            
            {rules.map((rule) => (
              <View
                key={rule.id}
                className={`mb-3 p-4 rounded-2xl border ${
                  rule.enabled
                    ? 'bg-card border-primary/30'
                    : 'bg-card/50 border-secondary/30'
                }`}
              >
                <View className="flex-row items-center justify-between">
                  <View className="flex-1">
                    <Text className={`font-bold ${
                      rule.enabled ? 'text-foreground' : 'text-muted-foreground'
                    }`}>
                      {rule.name}
                    </Text>
                    <Text className="text-muted-foreground text-xs mt-1">
                      {rule.description}
                    </Text>
                  </View>
                  <Switch
                    value={rule.enabled}
                    onValueChange={() => toggle(rule.id)}
                    trackColor={{ false: '#334155', true: '#00f2ff50' }}
                    thumbColor={rule.enabled ? '#00f2ff' : '#64748b'}
                  />
                </View>
                
                {rule.enabled && (
                  <View className="flex-row mt-3 pt-3 border-t border-secondary/20 gap-3">
                    {rule.notification.push && (
                      <View className="flex-row items-center">
                        <Bell size={12} color="#00f2ff" />
                        <Text className="text-primary text-[10px] ml-1">Push</Text>
                      </View>
                    )}
                    {rule.notification.voice && (
                      <View className="flex-row items-center">
                        <Volume2 size={12} color="#00f2ff" />
                        <Text className="text-primary text-[10px] ml-1">Voice</Text>
                      </View>
                    )}
                    {rule.notification.vibration && (
                      <View className="flex-row items-center">
                        <Activity size={12} color="#00f2ff" />
                        <Text className="text-primary text-[10px] ml-1">Vibrate</Text>
                      </View>
                    )}
                  </View>
                )}
              </View>
            ))}
          </ScrollView>
        )}
      </SafeAreaView>
    </View>
  );
};

export default WhaleWatcherScreen;
