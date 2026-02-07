import React, { useEffect, useRef, useMemo } from 'react';
import {
  View,
  Animated,
  Easing,
  StyleSheet,
  Dimensions,
} from 'react-native';

const { width, height } = Dimensions.get('window');

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
}

interface ParticleEffectProps {
  count?: number;
  color?: string;
  active?: boolean;
}

export const ParticleEffect: React.FC<ParticleEffectProps> = ({
  count = 30,
  color = '#00f2ff',
  active = true,
}) => {
  const particles = useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 4 + 2,
      duration: Math.random() * 3000 + 2000,
      delay: Math.random() * 2000,
    }));
  }, [count]);

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      {particles.map(particle => (
        <ParticleItem
          key={particle.id}
          particle={particle}
          color={color}
          active={active}
        />
      ))}
    </View>
  );
};

const ParticleItem: React.FC<{
  particle: Particle;
  color: string;
  active: boolean;
}> = ({ particle, color, active }) => {
  const anim = useRef(new Animated.Value(0)).current;
  const floatAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!active) return;

    // Fade and scale animation
    Animated.loop(
      Animated.sequence([
        Animated.timing(anim, {
          toValue: 1,
          duration: particle.duration / 2,
          delay: particle.delay,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(anim, {
          toValue: 0,
          duration: particle.duration / 2,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    ).start();

    // Floating animation
    Animated.loop(
      Animated.timing(floatAnim, {
        toValue: 1,
        duration: particle.duration,
        delay: particle.delay,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    ).start();
  }, [active]);

  const translateY = floatAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -100],
  });

  const translateX = floatAnim.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [0, Math.random() * 50 - 25, 0],
  });

  return (
    <Animated.View
      style={[
        styles.particle,
        {
          left: particle.x,
          top: particle.y,
          width: particle.size,
          height: particle.size,
          backgroundColor: color,
          opacity: anim.interpolate({
            inputRange: [0, 0.5, 1],
            outputRange: [0, 0.6, 0],
          }),
          transform: [
            { translateY },
            { translateX },
            {
              scale: anim.interpolate({
                inputRange: [0, 0.5, 1],
                outputRange: [0.5, 1, 0.5],
              }),
            },
          ],
        },
      ]}
    />
  );
};

// Hologram Effect
export const HologramEffect: React.FC<{
  children: React.ReactNode;
  active?: boolean;
}> = ({ children, active = true }) => {
  const scanAnim = useRef(new Animated.Value(-100)).current;
  const glitchAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!active) return;

    // Scan line animation
    Animated.loop(
      Animated.timing(scanAnim, {
        toValue: 100,
        duration: 2000,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    ).start();

    // Glitch effect
    const glitchInterval = setInterval(() => {
      Animated.sequence([
        Animated.timing(glitchAnim, {
          toValue: 1,
          duration: 50,
          useNativeDriver: true,
        }),
        Animated.timing(glitchAnim, {
          toValue: 0,
          duration: 50,
          useNativeDriver: true,
        }),
      ]).start();
    }, 5000);

    return () => clearInterval(glitchInterval);
  }, [active]);

  const translateX = glitchAnim.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [0, 5, 0],
  });

  return (
    <View style={styles.hologramContainer}>
      {/* Main Content */}
      <Animated.View
        style={{
          transform: [{ translateX }],
        }}
      >
        {children}
      </Animated.View>

      {/* Scan Line */}
      {active && (
        <Animated.View
          style={[
            styles.scanLine,
            {
              transform: [
                {
                  translateY: scanAnim.interpolate({
                    inputRange: [0, 100],
                    outputRange: ['0%', '100%'],
                  }),
                },
              ],
            },
          ]}
        />
      )}

      {/* Grid Overlay */}
      <View style={styles.gridOverlay} pointerEvents="none" />
    </View>
  );
};

// Neon Glow Text
export const NeonText: React.FC<{
  children: string;
  color?: string;
  size?: number;
}> = ({ children, color = '#00f2ff', size = 24 }) => {
  const glowAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(glowAnim, {
          toValue: 1,
          duration: 1500,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: false,
        }),
        Animated.timing(glowAnim, {
          toValue: 0.5,
          duration: 1500,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: false,
        }),
      ])
    ).start();
  }, []);

  const shadowOpacity = glowAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.5, 1],
  });

  const shadowRadius = glowAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [5, 20],
  });

  return (
    <Animated.Text
      style={[
        styles.neonText,
        {
          color,
          fontSize: size,
          textShadowColor: color,
          textShadowOffset: { width: 0, height: 0 },
          textShadowRadius: shadowRadius,
          shadowOpacity,
        },
      ]}
    >
      {children}
    </Animated.Text>
  );
};

// Energy Ring Animation
export const EnergyRing: React.FC<{
  size?: number;
  color?: string;
  active?: boolean;
}> = ({ size = 100, color = '#00f2ff', active = true }) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const opacityAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (!active) return;

    Animated.loop(
      Animated.parallel([
        Animated.timing(scaleAnim, {
          toValue: 2,
          duration: 2000,
          easing: Easing.out(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(opacityAnim, {
          toValue: 0,
          duration: 2000,
          easing: Easing.out(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, [active]);

  return (
    <View style={[styles.energyRingContainer, { width: size, height: size }]}>
      <Animated.View
        style={[
          styles.energyRing,
          {
            width: size,
            height: size,
            borderRadius: size / 2,
            borderColor: color,
            transform: [{ scale: scaleAnim }],
            opacity: opacityAnim,
          },
        ]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  particle: {
    position: 'absolute',
    borderRadius: 50,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 4,
    elevation: 4,
  },
  hologramContainer: {
    position: 'relative',
    overflow: 'hidden',
  },
  scanLine: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: 'rgba(0, 242, 255, 0.5)',
    shadowColor: '#00f2ff',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 4,
  },
  gridOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: 'rgba(0, 242, 255, 0.1)',
    opacity: 0.3,
  },
  neonText: {
    fontWeight: '900',
    letterSpacing: 2,
  },
  energyRingContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  energyRing: {
    borderWidth: 2,
    position: 'absolute',
  },
});
