import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  Animated,
  Easing,
  Dimensions,
  StyleSheet,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

const { width, height } = Dimensions.get('window');

interface CoolSplashScreenProps {
  onComplete: () => void;
  duration?: number;
}

export const CoolSplashScreen: React.FC<CoolSplashScreenProps> = ({
  onComplete,
  duration = 4000,
}) => {
  // Animation values
  const rotateAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.3)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const scanLineAnim = useRef(new Animated.Value(-100)).current;
  const glowAnim = useRef(new Animated.Value(0)).current;
  const textSlideAnim = useRef(new Animated.Value(-50)).current;
  const progressAnim = useRef(new Animated.Value(0)).current;
  
  const [loadingText, setLoadingText] = useState('INITIALIZING');

  useEffect(() => {
    // Loading text sequence
    const textSequence = [
      { text: 'INITIALIZING', delay: 0 },
      { text: 'CONNECTING TO SOLANA', delay: 800 },
      { text: 'LOADING NEURAL NET', delay: 1600 },
      { text: 'SCANNING WHALES', delay: 2400 },
      { text: 'READY', delay: 3200 },
    ];

    textSequence.forEach(({ text, delay }) => {
      setTimeout(() => setLoadingText(text), delay);
    });

    // Complex animation sequence
    const animations = Animated.parallel([
      // Main logo rotation with scale
      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 800,
          easing: Easing.out(Easing.back(1.7)),
          useNativeDriver: true,
        }),
        Animated.timing(rotateAnim, {
          toValue: 1,
          duration: 2000,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ]),

      // Fade in
      Animated.timing(opacityAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),

      // Continuous pulse
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.2,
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
        ]),
        { iterations: 2 }
      ),

      // Scan line animation
      Animated.loop(
        Animated.timing(scanLineAnim, {
          toValue: height,
          duration: 2000,
          easing: Easing.linear,
          useNativeDriver: true,
        }),
        { iterations: 2 }
      ),

      // Glow effect
      Animated.loop(
        Animated.sequence([
          Animated.timing(glowAnim, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: true,
          }),
          Animated.timing(glowAnim, {
            toValue: 0,
            duration: 1000,
            useNativeDriver: true,
          }),
        ]),
        { iterations: 2 }
      ),

      // Text slide in
      Animated.timing(textSlideAnim, {
        toValue: 0,
        duration: 800,
        delay: 400,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),

      // Progress bar
      Animated.timing(progressAnim, {
        toValue: 100,
        duration: duration - 500,
        easing: Easing.inOut(Easing.ease),
        useNativeDriver: false,
      }),
    ]);

    animations.start();

    // Complete callback
    const timer = setTimeout(onComplete, duration);

    return () => {
      clearTimeout(timer);
      animations.stop();
    };
  }, []);

  const rotateInterpolate = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  const glowOpacity = glowAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.3, 0.8],
  });

  return (
    <View style={styles.container}>
      {/* Animated Background Gradient */}
      <LinearGradient
        colors={['#0a0e1a', '#0f172a', '#1e293b']}
        style={StyleSheet.absoluteFill}
      />

      {/* Animated Grid Lines */}
      <View style={styles.gridContainer}>
        {[...Array(10)].map((_, i) => (
          <Animated.View
            key={`h-${i}`}
            style={[
              styles.gridLine,
              styles.gridLineHorizontal,
              {
                top: `${i * 10}%`,
                opacity: opacityAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0, 0.1],
                }),
              },
            ]}
          />
        ))}
        {[...Array(10)].map((_, i) => (
          <Animated.View
            key={`v-${i}`}
            style={[
              styles.gridLine,
              styles.gridLineVertical,
              {
                left: `${i * 10}%`,
                opacity: opacityAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0, 0.1],
                }),
              },
            ]}
          />
        ))}
      </View>

      {/* Scan Line Effect */}
      <Animated.View
        style={[
          styles.scanLine,
          {
            transform: [{ translateY: scanLineAnim }],
          },
        ]}
      />

      {/* Glow Effect Behind Logo */}
      <Animated.View
        style={[
          styles.glowContainer,
          {
            opacity: glowOpacity,
            transform: [{ scale: pulseAnim }],
          },
        ]}
      >
        <LinearGradient
          colors={['transparent', '#00f2ff', 'transparent']}
          style={styles.glowGradient}
        />
      </Animated.View>

      {/* Main Content Container */}
      <Animated.View
        style={[
          styles.content,
          {
            opacity: opacityAnim,
            transform: [
              { scale: scaleAnim },
              { rotate: rotateInterpolate },
            ],
          },
        ]}
      >
        {/* Outer Ring */}
        <View style={styles.outerRing}>
          <Animated.View
            style={[
              styles.ring,
              {
                transform: [{ scale: pulseAnim }],
              },
            ]}
          >
            <LinearGradient
              colors={['#00f2ff', 'transparent']}
              style={styles.ringGradient}
            />
          </Animated.View>
        </View>

        {/* Inner Logo Container */}
        <View style={styles.logoContainer}>
          <Text style={styles.logoText}>W</Text>
          <View style={styles.radarDot} />
        </View>
      </Animated.View>

      {/* App Name */}
      <Animated.View
        style={[
          styles.textContainer,
          {
            opacity: opacityAnim,
            transform: [{ translateY: textSlideAnim }],
          },
        ]}
      >
        <Text style={styles.title}>WHALE WATCHER</Text>
        <Text style={styles.subtitle}>PRO</Text>
      </Animated.View>

      {/* Loading Text */}
      <Animated.Text
        style={[
          styles.loadingText,
          {
            opacity: opacityAnim,
          },
        ]}
      >
        {loadingText}
        <Text style={styles.loadingDots}>...</Text>
      </Animated.Text>

      {/* Progress Bar */}
      <View style={styles.progressContainer}>
        <Animated.View
          style={[
            styles.progressBar,
            {
              width: progressAnim.interpolate({
                inputRange: [0, 100],
                outputRange: ['0%', '100%'],
              }),
            },
          ]}
        />
        <View style={styles.progressGlow} />
      </View>

      {/* Version Text */}
      <Text style={styles.versionText}>v2.0.0 | SOLANA MOBILE</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0a0e1a',
  },
  gridContainer: {
    ...StyleSheet.absoluteFillObject,
    overflow: 'hidden',
  },
  gridLine: {
    position: 'absolute',
    backgroundColor: '#00f2ff',
  },
  gridLineHorizontal: {
    width: '100%',
    height: 1,
  },
  gridLineVertical: {
    width: 1,
    height: '100%',
  },
  scanLine: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: 'rgba(0, 242, 255, 0.6)',
    shadowColor: '#00f2ff',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 10,
    elevation: 10,
  },
  glowContainer: {
    position: 'absolute',
    width: 300,
    height: 300,
    borderRadius: 150,
    justifyContent: 'center',
    alignItems: 'center',
  },
  glowGradient: {
    width: '100%',
    height: '100%',
    borderRadius: 150,
  },
  content: {
    width: 180,
    height: 180,
    justifyContent: 'center',
    alignItems: 'center',
  },
  outerRing: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: 90,
    justifyContent: 'center',
    alignItems: 'center',
  },
  ring: {
    width: 180,
    height: 180,
    borderRadius: 90,
    borderWidth: 3,
    borderColor: 'rgba(0, 242, 255, 0.3)',
  },
  ringGradient: {
    width: '100%',
    height: '100%',
    borderRadius: 90,
  },
  logoContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(0, 242, 255, 0.1)',
    borderWidth: 2,
    borderColor: '#00f2ff',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#00f2ff',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 20,
  },
  logoText: {
    fontSize: 60,
    fontWeight: '900',
    color: '#00f2ff',
    fontStyle: 'italic',
  },
  radarDot: {
    position: 'absolute',
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#00f2ff',
    top: 15,
    right: 15,
    shadowColor: '#00f2ff',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 5,
    elevation: 10,
  },
  textContainer: {
    marginTop: 40,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '900',
    color: '#ffffff',
    letterSpacing: 4,
    textShadowColor: '#00f2ff',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
  },
  subtitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#00f2ff',
    letterSpacing: 8,
    marginTop: 4,
  },
  loadingText: {
    marginTop: 60,
    fontSize: 12,
    fontWeight: '700',
    color: '#64748b',
    letterSpacing: 3,
  },
  loadingDots: {
    color: '#00f2ff',
  },
  progressContainer: {
    position: 'absolute',
    bottom: 120,
    width: 200,
    height: 4,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#00f2ff',
    borderRadius: 2,
    shadowColor: '#00f2ff',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 4,
  },
  progressGlow: {
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 0,
    width: 20,
    backgroundColor: 'rgba(0, 242, 255, 0.5)',
    shadowColor: '#00f2ff',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 10,
  },
  versionText: {
    position: 'absolute',
    bottom: 60,
    fontSize: 10,
    fontWeight: '600',
    color: '#334155',
    letterSpacing: 2,
  },
});
