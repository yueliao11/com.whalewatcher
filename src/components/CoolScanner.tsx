import React, { useEffect, useRef, useState, useCallback } from 'react';
import {
  View,
  Animated,
  Easing,
  StyleSheet,
  Dimensions,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

const { width, height } = Dimensions.get('window');

interface CoolScannerProps {
  isScanning: boolean;
  size?: number;
  onDetect?: () => void; // 检测到新目标时的回调
}

interface Blip {
  id: number;
  x: number;
  y: number;
  intensity: number;
}

export const CoolScanner: React.FC<CoolScannerProps> = ({
  isScanning,
  size = 200,
  onDetect,
}) => {
  const rotateAnim = useRef(new Animated.Value(0)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const scanLineAnim = useRef(new Animated.Value(-size)).current;
  const glowAnim = useRef(new Animated.Value(0)).current;
  const [blips, setBlips] = useState<Blip[]>([]);
  const blipIdRef = useRef(0);
  const detectionAnim = useRef(new Animated.Value(0)).current;

  // 添加雷达亮点（目标点）
  const addBlip = useCallback(() => {
    const angle = Math.random() * Math.PI * 2;
    const distance = Math.random() * (size * 0.35); // 在雷达范围内随机位置
    const x = Math.cos(angle) * distance;
    const y = Math.sin(angle) * distance;
    
    const newBlip: Blip = {
      id: blipIdRef.current++,
      x: x + size / 2,
      y: y + size / 2,
      intensity: Math.random() * 0.5 + 0.5,
    };
    
    setBlips(prev => [...prev.slice(-4), newBlip]); // 最多保留5个亮点
    
    // 触发检测动画
    Animated.sequence([
      Animated.timing(detectionAnim, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.timing(detectionAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start();
    
    onDetect?.();
    
    // 3秒后移除亮点
    setTimeout(() => {
      setBlips(prev => prev.filter(b => b.id !== newBlip.id));
    }, 3000);
  }, [size, onDetect]);

  useEffect(() => {
    if (isScanning) {
      // Continuous rotation
      Animated.loop(
        Animated.timing(rotateAnim, {
          toValue: 1,
          duration: 3000,
          easing: Easing.linear,
          useNativeDriver: true,
        })
      ).start();

      // Pulse animation
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.1,
            duration: 1000,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 1000,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
        ])
      ).start();

      // Scan line
      Animated.loop(
        Animated.timing(scanLineAnim, {
          toValue: size,
          duration: 2000,
          easing: Easing.linear,
          useNativeDriver: true,
        })
      ).start();

      // Glow
      Animated.loop(
        Animated.sequence([
          Animated.timing(glowAnim, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: true,
          }),
          Animated.timing(glowAnim, {
            toValue: 0.3,
            duration: 1000,
            useNativeDriver: true,
          }),
        ])
      ).start();

      // 定期添加雷达亮点（模拟检测到新目标）
      const blipInterval = setInterval(() => {
        if (Math.random() > 0.3) { // 70% 概率生成亮点
          addBlip();
        }
      }, 2000);

      return () => clearInterval(blipInterval);
    } else {
      rotateAnim.setValue(0);
      pulseAnim.setValue(1);
      scanLineAnim.setValue(-size);
      glowAnim.setValue(0);
      setBlips([]);
    }
  }, [isScanning, size, addBlip]);

  const rotateInterpolate = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  const glowOpacity = glowAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.3, 0.8],
  });

  const detectionScale = detectionAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.2],
  });

  return (
    <View style={[styles.container, { width: size, height: size }]}>
      {/* Outer Glow */}
      <Animated.View
        style={[
          styles.glow,
          {
            width: size * 1.3,
            height: size * 1.3,
            borderRadius: size * 0.65,
            opacity: glowOpacity,
            transform: [{ scale: detectionScale }],
          },
        ]}
      >
        <LinearGradient
          colors={['transparent', 'rgba(0, 242, 255, 0.3)', 'transparent']}
          style={StyleSheet.absoluteFill}
        />
      </Animated.View>

      {/* Rotating Ring */}
      <Animated.View
        style={[
          styles.ring,
          {
            width: size,
            height: size,
            borderRadius: size / 2,
            transform: [{ rotate: rotateInterpolate }],
          },
        ]}
      >
        <View style={styles.ringSegment} />
        <View style={[styles.ringSegment, styles.ringSegment2]} />
        <View style={[styles.ringSegment, styles.ringSegment3]} />
        <View style={[styles.ringSegment, styles.ringSegment4]} />
      </Animated.View>

      {/* Pulse Circle */}
      <Animated.View
        style={[
          styles.pulse,
          {
            width: size * 0.8,
            height: size * 0.8,
            borderRadius: size * 0.4,
            transform: [{ scale: pulseAnim }],
          },
        ]}
      >
        <LinearGradient
          colors={['rgba(0, 242, 255, 0.1)', 'transparent']}
          style={StyleSheet.absoluteFill}
          start={{ x: 0.5, y: 0 }}
          end={{ x: 0.5, y: 1 }}
        />
      </Animated.View>

      {/* Inner Circle */}
      <View
        style={[
          styles.inner,
          {
            width: size * 0.6,
            height: size * 0.6,
            borderRadius: size * 0.3,
          },
        ]}
      >
        <LinearGradient
          colors={['#0f172a', '#1e293b']}
          style={StyleSheet.absoluteFill}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        />
      </View>

      {/* Radar Blips (亮点) */}
      {blips.map((blip) => (
        <RadarBlip 
          key={blip.id} 
          x={blip.x} 
          y={blip.y} 
          intensity={blip.intensity}
          size={size}
        />
      ))}

      {/* Scan Line */}
      {isScanning && (
        <Animated.View
          style={[
            styles.scanLine,
            {
              width: size,
              transform: [{ translateY: scanLineAnim }],
            },
          ]}
        >
          <LinearGradient
            colors={['transparent', '#00f2ff', 'transparent']}
            style={StyleSheet.absoluteFill}
            start={{ x: 0, y: 0.5 }}
            end={{ x: 1, y: 0.5 }}
          />
        </Animated.View>
      )}

      {/* Center Dot */}
      <View style={styles.centerDot}>
        <Animated.View
          style={[
            styles.centerDotInner,
            {
              opacity: glowAnim,
              transform: [{ scale: detectionScale }],
            },
          ]}
        />
      </View>

      {/* Radar Sweep */}
      {isScanning && (
        <Animated.View
          style={[
            styles.sweep,
            {
              width: size * 0.6,
              height: size * 0.6,
              borderRadius: size * 0.3,
              transform: [{ rotate: rotateInterpolate }],
            },
          ]}
        >
          <LinearGradient
            colors={['rgba(0, 242, 255, 0.5)', 'transparent']}
            style={StyleSheet.absoluteFill}
            start={{ x: 0.5, y: 0 }}
            end={{ x: 0.5, y: 0.5 }}
          />
        </Animated.View>
      )}

      {/* Detection Ripple Effect */}
      {isScanning && (
        <Animated.View
          style={[
            styles.detectionRing,
            {
              width: size * 0.5,
              height: size * 0.5,
              borderRadius: size * 0.25,
              opacity: detectionAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [0, 0.8],
              }),
              transform: [{
                scale: detectionAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0.8, 1.5],
                }),
              }],
            },
          ]}
        />
      )}
    </View>
  );
};

// 雷达亮点组件
const RadarBlip: React.FC<{ x: number; y: number; intensity: number; size: number }> = ({
  x,
  y,
  intensity,
  size,
}) => {
  const pulseAnim = useRef(new Animated.Value(0)).current;
  const glowAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // 亮点脉冲动画
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 600,
          easing: Easing.out(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 0.3,
          duration: 600,
          easing: Easing.in(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    ).start();

    // 发光动画
    Animated.loop(
      Animated.sequence([
        Animated.timing(glowAnim, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        }),
        Animated.timing(glowAnim, {
          toValue: 0.5,
          duration: 400,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  const scale = pulseAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.8, 1.5],
  });

  const opacity = pulseAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.3, 1],
  });

  return (
    <Animated.View
      style={[
        styles.blip,
        {
          left: x - 6,
          top: y - 6,
          opacity,
          transform: [{ scale }],
        },
      ]}
    >
      <Animated.View
        style={[
          styles.blipInner,
          {
            backgroundColor: intensity > 0.7 ? '#39ff14' : '#00f2ff',
            shadowColor: intensity > 0.7 ? '#39ff14' : '#00f2ff',
            opacity: glowAnim,
          },
        ]}
      />
      {/* 光晕效果 */}
      <Animated.View
        style={[
          styles.blipGlow,
          {
            backgroundColor: intensity > 0.7 ? '#39ff14' : '#00f2ff',
            opacity: glowAnim.interpolate({
              inputRange: [0.5, 1],
              outputRange: [0.1, 0.4],
            }),
          },
        ]}
      />
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  glow: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
  },
  ring: {
    position: 'absolute',
    borderWidth: 2,
    borderColor: 'rgba(0, 242, 255, 0.3)',
    borderStyle: 'dashed',
  },
  ringSegment: {
    position: 'absolute',
    width: '25%',
    height: 3,
    backgroundColor: '#00f2ff',
    top: 0,
    left: '37.5%',
    shadowColor: '#00f2ff',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 5,
    elevation: 5,
  },
  ringSegment2: {
    top: '37.5%',
    left: 'auto',
    right: 0,
    width: 3,
    height: '25%',
  },
  ringSegment3: {
    top: 'auto',
    bottom: 0,
    left: '37.5%',
  },
  ringSegment4: {
    top: '37.5%',
    left: 0,
    width: 3,
    height: '25%',
  },
  pulse: {
    position: 'absolute',
    borderWidth: 1,
    borderColor: 'rgba(0, 242, 255, 0.2)',
  },
  inner: {
    position: 'absolute',
    borderWidth: 2,
    borderColor: 'rgba(0, 242, 255, 0.5)',
    overflow: 'hidden',
  },
  scanLine: {
    position: 'absolute',
    height: 2,
    shadowColor: '#00f2ff',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 5,
    elevation: 5,
  },
  centerDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#00f2ff',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#00f2ff',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 10,
    elevation: 10,
  },
  centerDotInner: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#ffffff',
  },
  sweep: {
    position: 'absolute',
    overflow: 'hidden',
  },
  blip: {
    position: 'absolute',
    width: 12,
    height: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  blipInner: {
    width: 8,
    height: 8,
    borderRadius: 4,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 8,
  },
  blipGlow: {
    position: 'absolute',
    width: 20,
    height: 20,
    borderRadius: 10,
  },
  detectionRing: {
    position: 'absolute',
    borderWidth: 2,
    borderColor: '#39ff14',
    backgroundColor: 'transparent',
  },
});
