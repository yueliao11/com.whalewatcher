import React, { useEffect, useState } from 'react';
import { View, Text, Animated, Easing } from 'react-native';
import { Radar } from 'lucide-react-native';
import LinearGradient from 'react-native-linear-gradient';

export const SplashScreen = () => {
  const [rotateAnim] = useState(new Animated.Value(0));
  const [fadeAnim] = useState(new Animated.Value(0));

  useEffect(() => {
    // Continuous rotation for radar
    Animated.loop(
      Animated.timing(rotateAnim, {
        toValue: 1,
        duration: 3000,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    ).start();

    // Fade in text
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1000,
      delay: 500,
      useNativeDriver: true,
    }).start();
  }, []);

  const rotation = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <View className="flex-1 bg-[#0a0e1a] items-center justify-center">
      <View className="relative items-center justify-center">
          {/* Animated Glow Rings */}
          <View className="absolute w-64 h-64 rounded-full border border-primary/10" />
          <View className="absolute w-48 h-48 rounded-full border border-primary/20" />
          
          <Animated.View style={{ transform: [{ rotate: rotation }] }}>
              <View className="w-32 h-32 items-center justify-center">
                  <Radar size={48} color="#00f2ff" />
                  <View className="absolute top-0 left-1/2 w-0.5 h-16 bg-primary/40" />
              </View>
          </Animated.View>
      </View>

      <Animated.View style={{ opacity: fadeAnim }} className="mt-12 items-center">
          <Text className="text-3xl font-black text-foreground tracking-widest italic uppercase">WHALE</Text>
          <Text className="text-[10px] font-black text-primary/60 uppercase tracking-widest mt-2">Alpha Hunter Terminal</Text>
          
          <View className="mt-16 w-48 h-1 bg-secondary rounded-full overflow-hidden">
              <View className="h-full bg-primary w-1/3" />
          </View>
          <Text className="text-[8px] font-bold text-muted-foreground/30 uppercase tracking-widest mt-4">Initializing Wide-Area Sensors...</Text>
      </Animated.View>
    </View>
  );
};
