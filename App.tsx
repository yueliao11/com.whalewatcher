import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { DiscoveryScreen } from './src/screens/DiscoveryScreen';
import { SettingsScreen } from './src/screens/SettingsScreen';
import { WhaleWatcherScreen } from './src/screens/WhaleWatcherScreen';
import { AlertDetailScreen } from './src/screens/AlertDetailScreen';
import { StatusBar, View, Text, Platform } from 'react-native';
import { CoolSplashScreen } from './src/components/CoolSplashScreen';
import { useCoolNotifications } from './src/components/CoolNotification';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import { notificationService } from './src/services/notifications';
import { ttsService } from './src/services/tts';
import { useWhaleStore } from './src/store/whaleStore';
import { Radar, Search, Settings, Bell } from 'lucide-react-native';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Tab badge component
function TabBadge({ count }: { count: number }) {
  if (count === 0) return null;
  return (
    <View className="absolute -top-1 -right-1 bg-primary rounded-full min-w-[16px] h-4 items-center justify-center px-1">
      <Text className="text-[10px] font-black text-background">
        {count > 99 ? '99+' : count}
      </Text>
    </View>
  );
}

// Bottom tab navigator
function MainTabs() {
  const unreadCount = useWhaleStore(state => state.unreadCount);
  const insets = useSafeAreaInsets();
  
  // Calculate safe height for tab bar
  const tabBarHeight = Platform.OS === 'ios' ? 49 : 56;
  const totalHeight = tabBarHeight + insets.bottom;

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#0f172a',
          borderTopColor: '#1e293b',
          borderTopWidth: 1,
          paddingBottom: insets.bottom > 0 ? insets.bottom : 8,
          paddingTop: 8,
          height: totalHeight,
        },
        tabBarActiveTintColor: '#00f2ff',
        tabBarInactiveTintColor: '#64748b',
        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: '900',
          textTransform: 'uppercase',
          letterSpacing: 0.5,
        },
      }}
    >
      <Tab.Screen
        name="WhaleWatcher"
        component={WhaleWatcherScreen}
        options={{
          tabBarLabel: 'RADAR',
          tabBarIcon: ({ color, size }) => (
            <View>
              <Radar size={size} color={color} />
              <TabBadge count={unreadCount} />
            </View>
          ),
        }}
      />
      <Tab.Screen
        name="Discovery"
        component={DiscoveryScreen}
        options={{
          tabBarLabel: 'ALPHA',
          tabBarIcon: ({ color, size }) => (
            <Search size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          tabBarLabel: 'SETTINGS',
          tabBarIcon: ({ color, size }) => (
            <Settings size={size} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [isReady, setIsReady] = useState(false);
  const { NotificationContainer, show } = useCoolNotifications();

  useEffect(() => {
    // Initialize services
    const initServices = async () => {
      await notificationService.initialize();
      await ttsService.initialize();
      setIsReady(true);
    };
    
    initServices();
  }, []);

  const handleSplashComplete = () => {
    setShowSplash(false);
    // Show welcome notification
    setTimeout(() => {
      show('whale', 'WHALE WATCHER PRO', 'System initialized. Ready to hunt alpha.');
    }, 500);
  };

  if (showSplash || !isReady) {
    return (
      <SafeAreaProvider>
        <StatusBar hidden />
        <CoolSplashScreen 
          onComplete={handleSplashComplete} 
          duration={4000}
        />
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <StatusBar barStyle="light-content" backgroundColor="#0a0e1a" />
        <Stack.Navigator 
          screenOptions={{ 
              headerShown: false,
              animation: 'slide_from_right'
          }}
        >
          <Stack.Screen name="Main" component={MainTabs} />
          <Stack.Screen 
            name="AlertDetail" 
            component={AlertDetailScreen}
            options={{
              animation: 'slide_from_bottom'
            }}
          />
        </Stack.Navigator>
        <NotificationContainer />
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
