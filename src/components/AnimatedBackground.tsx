/**
 * Animated Background Component
 * Cyberpunk animated background effects
 */

import React, { useEffect, useRef } from 'react';
import { View, Animated, Dimensions, StyleSheet } from 'react-native';

const { width, height } = Dimensions.get('window');

// Floating particle component
const Particle = ({ delay, size, x, duration }: { delay: number; size: number; x: number; duration: number }) => {
  const translateY = useRef(new Animated.Value(height)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(translateY, {
          toValue: -50,
          duration,
          useNativeDriver: true,
        }),
      ])
    );

    const fadeAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 1000,
          delay,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0,
          duration: 1000,
          delay: duration - 2000,
          useNativeDriver: true,
        }),
      ])
    );

    animation.start();
    fadeAnimation.start();

    return () => {
      animation.stop();
      fadeAnimation.stop();
    };
  }, []);

  return (
    <Animated.View
      style={{
        position: 'absolute',
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: '#00f2ff',
        left: x,
        transform: [{ translateY }],
        opacity,
        shadowColor: '#00f2ff',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.8,
        shadowRadius: 4,
      }}
    />
  );
};

// Grid lines component
const GridLines = () => {
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      {/* Horizontal lines */}
      {[...Array(8)].map((_, i) => (
        <View
          key={`h-${i}`}
          style={{
            position: 'absolute',
            top: (height / 8) * i,
            left: 0,
            right: 0,
            height: 1,
            backgroundColor: 'rgba(0, 242, 255, 0.05)',
          }}
        />
      ))}
      {/* Vertical lines */}
      {[...Array(6)].map((_, i) => (
        <View
          key={`v-${i}`}
          style={{
            position: 'absolute',
            left: (width / 6) * i,
            top: 0,
            bottom: 0,
            width: 1,
            backgroundColor: 'rgba(0, 242, 255, 0.05)',
          }}
        />
      ))}
    </View>
  );
};

// Pulsing ring component
const PulsingRing = () => {
  const scale = useRef(new Animated.Value(1)).current;
  const opacity = useRef(new Animated.Value(0.5)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.parallel([
        Animated.timing(scale, {
          toValue: 2,
          duration: 3000,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0,
          duration: 3000,
          useNativeDriver: true,
        }),
      ])
    );

    animation.start();

    return () => animation.stop();
  }, []);

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      {[...Array(3)].map((_, i) => (
        <Animated.View
          key={i}
          style={{
            position: 'absolute',
            width: 200,
            height: 200,
            borderRadius: 100,
            borderWidth: 1,
            borderColor: 'rgba(0, 242, 255, 0.2)',
            left: width / 2 - 100,
            top: height / 2 - 100,
            transform: [{ scale: Animated.multiply(scale, 0.5 + i * 0.3) }],
            opacity: Animated.multiply(opacity, 1 - i * 0.2),
          }}
        />
      ))}
    </View>
  );
};

// Main animated background
export const AnimatedBackground = () => {
  // Generate random particles
  const particles = React.useMemo(() => {
    return [...Array(20)].map((_, i) => ({
      id: i,
      delay: Math.random() * 5000,
      size: Math.random() * 4 + 2,
      x: Math.random() * width,
      duration: Math.random() * 5000 + 5000,
    }));
  }, []);

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      {/* Base gradient effect */}
      <View
        style={[StyleSheet.absoluteFill, { backgroundColor: '#0a0e1a' }]}
      />
      
      {/* Grid lines */}
      <GridLines />
      
      {/* Pulsing rings */}
      <PulsingRing />
      
      {/* Particles */}
      {particles.map((p) => (
        <Particle key={p.id} {...p} />
      ))}
      
      {/* Bottom gradient overlay */}
      <View
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 200,
          backgroundColor: 'transparent',
        }}
      />
    </View>
  );
};

export default AnimatedBackground;
