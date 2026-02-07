import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  Animated,
  Easing,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { AlertTriangle, CheckCircle, Info, X, Zap } from 'lucide-react-native';

const { width } = Dimensions.get('window');

export type NotificationType = 'success' | 'warning' | 'error' | 'info' | 'whale';

interface CoolNotificationProps {
  type: NotificationType;
  title: string;
  message: string;
  onClose?: () => void;
  duration?: number;
}

export const CoolNotification: React.FC<CoolNotificationProps> = ({
  type,
  title,
  message,
  onClose,
  duration = 5000,
}) => {
  const slideAnim = useRef(new Animated.Value(-200)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;
  const progressAnim = useRef(new Animated.Value(100)).current;
  const glowAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Entry animation
    Animated.parallel([
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 500,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 500,
        easing: Easing.out(Easing.back(1.7)),
        useNativeDriver: true,
      }),
      Animated.timing(glowAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();

    // Progress bar
    Animated.timing(progressAnim, {
      toValue: 0,
      duration: duration,
      easing: Easing.linear,
      useNativeDriver: false,
    }).start();

    // Auto close
    if (onClose) {
      const timer = setTimeout(onClose, duration);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleClose = () => {
    Animated.parallel([
      Animated.timing(slideAnim, {
        toValue: -200,
        duration: 300,
        easing: Easing.in(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start(() => onClose?.());
  };

  const getTypeConfig = () => {
    switch (type) {
      case 'success':
        return {
          colors: ['#22c55e', '#16a34a'] as string[],
          icon: <CheckCircle size={24} color="#ffffff" />,
          glowColor: 'rgba(34, 197, 94, 0.5)',
        };
      case 'warning':
        return {
          colors: ['#f59e0b', '#d97706'] as string[],
          icon: <AlertTriangle size={24} color="#ffffff" />,
          glowColor: 'rgba(245, 158, 11, 0.5)',
        };
      case 'error':
        return {
          colors: ['#ef4444', '#dc2626'] as string[],
          icon: <X size={24} color="#ffffff" />,
          glowColor: 'rgba(239, 68, 68, 0.5)',
        };
      case 'whale':
        return {
          colors: ['#00f2ff', '#0099cc'] as string[],
          icon: <Zap size={24} color="#0a0e1a" />,
          glowColor: 'rgba(0, 242, 255, 0.5)',
        };
      default:
        return {
          colors: ['#3b82f6', '#2563eb'] as string[],
          icon: <Info size={24} color="#ffffff" />,
          glowColor: 'rgba(59, 130, 246, 0.5)',
        };
    }
  };

  const config = getTypeConfig();
  const glowOpacity = glowAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 0.8],
  });

  return (
    <Animated.View
      style={[
        styles.container,
        {
          opacity: fadeAnim,
          transform: [
            { translateY: slideAnim },
            { scale: scaleAnim },
          ],
        },
      ]}
    >
      {/* Glow Effect */}
      <Animated.View
        style={[
          styles.glow,
          {
            backgroundColor: config.glowColor,
            opacity: glowOpacity,
          },
        ]}
      />

      {/* Main Content */}
      <LinearGradient
        colors={['#1e293b', '#0f172a']}
        style={styles.content}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        {/* Left Border */}
        <LinearGradient
          colors={config.colors}
          style={styles.leftBorder}
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
        />

        {/* Icon Container */}
        <View style={[styles.iconContainer, { backgroundColor: config.colors[0] }]}>
          {config.icon}
        </View>

        {/* Text Content */}
        <View style={styles.textContainer}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.message}>{message}</Text>
        </View>

        {/* Close Button */}
        <TouchableOpacity onPress={handleClose} style={styles.closeButton}>
          <X size={18} color="#64748b" />
        </TouchableOpacity>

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
                backgroundColor: config.colors[0],
              },
            ]}
          />
        </View>
      </LinearGradient>
    </Animated.View>
  );
};

// Notification Manager for multiple notifications
interface NotificationItem {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
}

export const useCoolNotifications = () => {
  const [notifications, setNotifications] = React.useState<NotificationItem[]>([]);

  const show = (type: NotificationType, title: string, message: string) => {
    const id = Date.now().toString();
    setNotifications(prev => [...prev, { id, type, title, message }]);
  };

  const hide = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const NotificationContainer = () => (
    <View style={styles.containerStack}>
      {notifications.map((notification, index) => (
        <View
          key={notification.id}
          style={[
            styles.notificationWrapper,
            { top: index * 90 },
          ]}
        >
          <CoolNotification
            type={notification.type}
            title={notification.title}
            message={notification.message}
            onClose={() => hide(notification.id)}
          />
        </View>
      ))}
    </View>
  );

  return {
    show,
    hide,
    NotificationContainer,
    success: (title: string, message: string) => show('success', title, message),
    warning: (title: string, message: string) => show('warning', title, message),
    error: (title: string, message: string) => show('error', title, message),
    info: (title: string, message: string) => show('info', title, message),
    whale: (title: string, message: string) => show('whale', title, message),
  };
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 60,
    left: 16,
    right: 16,
    zIndex: 1000,
  },
  containerStack: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
  },
  notificationWrapper: {
    position: 'absolute',
    left: 16,
    right: 16,
  },
  glow: {
    position: 'absolute',
    top: -4,
    left: -4,
    right: -4,
    bottom: -4,
    borderRadius: 16,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 10,
  },
  content: {
    borderRadius: 12,
    overflow: 'hidden',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    position: 'relative',
  },
  leftBorder: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 4,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  textContainer: {
    flex: 1,
    marginLeft: 12,
    marginRight: 8,
  },
  title: {
    fontSize: 14,
    fontWeight: '900',
    color: '#ffffff',
    marginBottom: 2,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  message: {
    fontSize: 12,
    color: '#94a3b8',
    lineHeight: 16,
  },
  closeButton: {
    padding: 4,
  },
  progressContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 3,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  progressBar: {
    height: '100%',
  },
});
