import React, { useRef, useState } from 'react';
import {
  TouchableOpacity,
  Text,
  Animated,
  Easing,
  StyleSheet,
  View,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

interface CoolButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'danger' | 'glow';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  icon?: React.ReactNode;
}

export const CoolButton: React.FC<CoolButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  icon,
}) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const glowAnim = useRef(new Animated.Value(0)).current;
  const rippleAnim = useRef(new Animated.Value(0)).current;
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([]);

  const handlePressIn = () => {
    Animated.parallel([
      Animated.spring(scaleAnim, {
        toValue: 0.95,
        useNativeDriver: true,
        friction: 5,
      }),
      Animated.timing(glowAnim, {
        toValue: 1,
        duration: 150,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const handlePressOut = () => {
    Animated.parallel([
      Animated.spring(scaleAnim, {
        toValue: 1,
        useNativeDriver: true,
        friction: 5,
      }),
      Animated.timing(glowAnim, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const handlePress = (event: any) => {
    // Create ripple effect
    const { locationX, locationY } = event.nativeEvent;
    const newRipple = { id: Date.now(), x: locationX, y: locationY };
    setRipples(prev => [...prev, newRipple]);

    // Animate ripple
    rippleAnim.setValue(0);
    Animated.timing(rippleAnim, {
      toValue: 1,
      duration: 600,
      easing: Easing.out(Easing.ease),
      useNativeDriver: true,
    }).start(() => {
      setRipples(prev => prev.filter(r => r.id !== newRipple.id));
    });

    onPress();
  };

  const getVariantStyles = () => {
    switch (variant) {
      case 'primary':
        return {
          colors: ['#00f2ff', '#0099cc'] as string[],
          textColor: '#0a0e1a',
          shadowColor: '#00f2ff',
        };
      case 'secondary':
        return {
          colors: ['#1e293b', '#0f172a'] as string[],
          textColor: '#ffffff',
          shadowColor: '#334155',
        };
      case 'danger':
        return {
          colors: ['#ef4444', '#b91c1c'] as string[],
          textColor: '#ffffff',
          shadowColor: '#ef4444',
        };
      case 'glow':
        return {
          colors: ['#00f2ff', '#00f2ff'] as string[],
          textColor: '#0a0e1a',
          shadowColor: '#00f2ff',
        };
      default:
        return {
          colors: ['#00f2ff', '#0099cc'] as string[],
          textColor: '#0a0e1a',
          shadowColor: '#00f2ff',
        };
    }
  };

  const getSizeStyles = () => {
    switch (size) {
      case 'small':
        return { paddingVertical: 8, paddingHorizontal: 16, fontSize: 12 };
      case 'large':
        return { paddingVertical: 16, paddingHorizontal: 32, fontSize: 16 };
      default:
        return { paddingVertical: 12, paddingHorizontal: 24, fontSize: 14 };
    }
  };

  const variantStyles = getVariantStyles();
  const sizeStyles = getSizeStyles();

  const glowOpacity = glowAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.3, 0.8],
  });

  const glowScale = glowAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.2],
  });

  return (
    <Animated.View
      style={[
        styles.container,
        {
          transform: [{ scale: scaleAnim }],
        },
      ]}
    >
      {/* Glow Effect */}
      {variant === 'glow' && (
        <Animated.View
          style={[
            styles.glow,
            {
              opacity: glowOpacity,
              transform: [{ scale: glowScale }],
              shadowColor: variantStyles.shadowColor,
            },
          ]}
        >
          <LinearGradient
            colors={variantStyles.colors}
            style={StyleSheet.absoluteFill}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          />
        </Animated.View>
      )}

      {/* Ripple Effects */}
      {ripples.map(ripple => (
        <Animated.View
          key={ripple.id}
          style={[
            styles.ripple,
            {
              left: ripple.x - 50,
              top: ripple.y - 50,
              opacity: rippleAnim.interpolate({
                inputRange: [0, 0.5, 1],
                outputRange: [0.5, 0.3, 0],
              }),
              transform: [
                {
                  scale: rippleAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0.5, 3],
                  }),
                },
              ],
            },
          ]}
        />
      ))}

      <TouchableOpacity
        onPress={handlePress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        disabled={disabled}
        activeOpacity={0.9}
        style={[
          styles.button,
          {
            paddingVertical: sizeStyles.paddingVertical,
            paddingHorizontal: sizeStyles.paddingHorizontal,
            opacity: disabled ? 0.5 : 1,
          },
        ]}
      >
        <LinearGradient
          colors={variantStyles.colors}
          style={StyleSheet.absoluteFill}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        />
        
        {/* Shine Effect */}
        <Animated.View
          style={[
            styles.shine,
            {
              transform: [
                {
                  translateX: rippleAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [-100, 300],
                  }),
                },
              ],
            },
          ]}
        />

        <View style={styles.content}>
          {icon && <View style={styles.icon}>{icon}</View>}
          <Text
            style={[
              styles.text,
              {
                color: variantStyles.textColor,
                fontSize: sizeStyles.fontSize,
              },
            ]}
          >
            {title}
          </Text>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
  },
  glow: {
    position: 'absolute',
    top: -4,
    left: -4,
    right: -4,
    bottom: -4,
    borderRadius: 12,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 12,
    elevation: 10,
  },
  ripple: {
    position: 'absolute',
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    zIndex: 1,
  },
  button: {
    borderRadius: 12,
    overflow: 'hidden',
    position: 'relative',
  },
  shine: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: 50,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    transform: [{ skewX: '-20deg' }],
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },
  icon: {
    marginRight: 8,
  },
  text: {
    fontWeight: '900',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
});
