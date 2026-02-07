/**
 * Scanner Effect Component
 * Animated scanning line for radar effect
 */

import React, { useEffect, useRef } from 'react';
import { View, Animated, Dimensions, StyleSheet } from 'react-native';

const { width, height } = Dimensions.get('window');

interface ScannerEffectProps {
  isActive: boolean;
  color?: string;
}

export const ScannerEffect: React.FC<ScannerEffectProps> = ({ 
  isActive, 
  color = '#00f2ff' 
}) => {
  const translateY = useRef(new Animated.Value(0)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!isActive) {
      opacity.setValue(0);
      return;
    }

    // Fade in
    Animated.timing(opacity, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start();

    // Scanning animation
    const scanAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(translateY, {
          toValue: height,
          duration: 3000,
          useNativeDriver: true,
        }),
        Animated.timing(translateY, {
          toValue: 0,
          duration: 0,
          useNativeDriver: true,
        }),
      ])
    );

    scanAnimation.start();

    return () => {
      scanAnimation.stop();
      Animated.timing(opacity, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start();
    };
  }, [isActive]);

  if (!isActive) return null;

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      {/* Scanning line */}
      <Animated.View
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          height: 2,
          backgroundColor: color,
          shadowColor: color,
          shadowOffset: { width: 0, height: 0 },
          shadowOpacity: 0.8,
          shadowRadius: 8,
          elevation: 8,
          transform: [{ translateY }],
          opacity,
        }}
      />
      
      {/* Glow effect below line */}
      <Animated.View
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          height: 100,
          backgroundColor: color,
          opacity: Animated.multiply(opacity, 0.1),
          transform: [{ translateY }],
        }}
      />
    </View>
  );
};

// Circular scanner for radar
export const CircularScanner: React.FC<{ isActive: boolean; size?: number }> = ({ 
  isActive, 
  size = 200 
}) => {
  const rotation = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!isActive) return;

    const animation = Animated.loop(
      Animated.timing(rotation, {
        toValue: 1,
        duration: 3000,
        useNativeDriver: true,
      })
    );

    animation.start();

    return () => animation.stop();
  }, [isActive]);

  const rotate = rotation.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        borderWidth: 2,
        borderColor: 'rgba(0, 242, 255, 0.3)',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      {/* Rotating scanner line */}
      <Animated.View
        style={{
          position: 'absolute',
          width: size / 2,
          height: 2,
          backgroundColor: '#00f2ff',
          left: size / 2,
          top: size / 2 - 1,
          transform: [
            { rotate },
            { translateX: -size / 4 },
          ],
          shadowColor: '#00f2ff',
          shadowOffset: { width: 0, height: 0 },
          shadowOpacity: 0.8,
          shadowRadius: 4,
        }}
      />
      
      {/* Center dot */}
      <View
        style={{
          width: 8,
          height: 8,
          borderRadius: 4,
          backgroundColor: '#00f2ff',
          shadowColor: '#00f2ff',
          shadowOffset: { width: 0, height: 0 },
          shadowOpacity: 1,
          shadowRadius: 8,
        }}
      />
    </View>
  );
};

// Glitch text effect
export const GlitchText: React.FC<{ text: string; style?: any }> = ({ text, style }) => {
  const offsetX = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const glitchAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(offsetX, {
          toValue: 2,
          duration: 50,
          useNativeDriver: true,
        }),
        Animated.timing(offsetX, {
          toValue: -2,
          duration: 50,
          useNativeDriver: true,
        }),
        Animated.timing(offsetX, {
          toValue: 0,
          duration: 50,
          useNativeDriver: true,
        }),
        Animated.delay(Math.random() * 3000 + 2000),
      ])
    );

    glitchAnimation.start();

    return () => glitchAnimation.stop();
  }, []);

  return (
    <View>
      {/* Main text */}
      <Animated.Text
        style={[
          style,
          {
            transform: [{ translateX: offsetX }],
          },
        ]}
      >
        {text}
      </Animated.Text>
      
      {/* Glitch layers */}
      <Animated.Text
        style={[
          style,
          {
            position: 'absolute',
            color: '#ff00ff',
            opacity: 0.5,
            transform: [{ translateX: Animated.multiply(offsetX, -1) }],
          },
        ]}
      >
        {text}
      </Animated.Text>
    </View>
  );
};

export default ScannerEffect;
