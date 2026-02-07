import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CoolButton } from '../components/CoolButton';
import { CoolScanner } from '../components/CoolScanner';
import { CoolSplashScreen } from '../components/CoolSplashScreen';
import { useCoolNotifications } from '../components/CoolNotification';
import { ParticleEffect, HologramEffect, NeonText, EnergyRing } from '../components/ParticleEffect';
import { Radar, Zap, AlertTriangle, CheckCircle, Info } from 'lucide-react-native';

export const DemoScreen: React.FC = () => {
  const [isScanning, setIsScanning] = useState(false);
  const [showSplash, setShowSplash] = useState(false);
  const { success, warning, error, info, whale } = useCoolNotifications();

  const handleScan = () => {
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
      whale('WHALE DETECTED!', 'Large buy order detected on BONK/USDC');
    }, 3000);
  };

  if (showSplash) {
    return (
      <CoolSplashScreen
        onComplete={() => setShowSplash(false)}
        duration={4000}
      />
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      {/* Background Particle Effect */}
      <ParticleEffect count={20} color="#00f2ff" active={true} />

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <NeonText size={28}>FX DEMO</NeonText>
          <Text style={styles.subtitle}>Cool Effects Showcase</Text>
        </View>

        {/* Scanner Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Scanner Animation</Text>
          <View style={styles.scannerContainer}>
            <CoolScanner isScanning={isScanning} size={150} />
            <CoolButton
              title={isScanning ? 'SCANNING...' : 'START SCAN'}
              onPress={handleScan}
              variant="glow"
              icon={<Radar size={18} color="#0a0e1a" />}
            />
          </View>
        </View>

        {/* Button Variants Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Button Effects</Text>
          <View style={styles.buttonGrid}>
            <CoolButton
              title="PRIMARY"
              onPress={() => info('Primary', 'Primary button clicked')}
              variant="primary"
              size="small"
            />
            <CoolButton
              title="SECONDARY"
              onPress={() => info('Secondary', 'Secondary button clicked')}
              variant="secondary"
              size="small"
            />
            <CoolButton
              title="DANGER"
              onPress={() => error('Danger', 'Danger button clicked')}
              variant="danger"
              size="small"
            />
            <CoolButton
              title="GLOW"
              onPress={() => whale('Glow', 'Glow button clicked')}
              variant="glow"
              size="small"
            />
          </View>
        </View>

        {/* Notification Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Notification Effects</Text>
          <View style={styles.notificationGrid}>
            <CoolButton
              title="SUCCESS"
              onPress={() => success('SUCCESS', 'Operation completed successfully!')}
              variant="primary"
              size="small"
              icon={<CheckCircle size={16} color="#0a0e1a" />}
            />
            <CoolButton
              title="WARNING"
              onPress={() => warning('WARNING', 'High volatility detected!')}
              variant="secondary"
              size="small"
              icon={<AlertTriangle size={16} color="#ffffff" />}
            />
            <CoolButton
              title="ERROR"
              onPress={() => error('ERROR', 'Connection failed!')}
              variant="danger"
              size="small"
              icon={<Zap size={16} color="#ffffff" />}
            />
            <CoolButton
              title="INFO"
              onPress={() => info('INFO', 'New update available')}
              variant="secondary"
              size="small"
              icon={<Info size={16} color="#ffffff" />}
            />
          </View>
        </View>

        {/* Energy Ring Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Energy Ring</Text>
          <View style={styles.energyContainer}>
            <EnergyRing size={80} color="#00f2ff" active={true} />
            <Text style={styles.energyText}>PULSE FX</Text>
          </View>
        </View>

        {/* Hologram Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Hologram Effect</Text>
          <HologramEffect active={true}>
            <View style={styles.hologramBox}>
              <NeonText size={20}>HOLOGRAM</NeonText>
              <Text style={styles.hologramSub}>Scanning data...</Text>
            </View>
          </HologramEffect>
        </View>

        {/* Replay Splash */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Splash Screen</Text>
          <CoolButton
            title="REPLAY SPLASH"
            onPress={() => setShowSplash(true)}
            variant="glow"
            size="large"
          />
        </View>

        <View style={styles.spacer} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0e1a',
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
    marginTop: 20,
  },
  subtitle: {
    color: '#64748b',
    fontSize: 14,
    marginTop: 8,
    letterSpacing: 2,
  },
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '900',
    marginBottom: 15,
    letterSpacing: 1,
  },
  scannerContainer: {
    alignItems: 'center',
    gap: 20,
  },
  buttonGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  notificationGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  energyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 120,
  },
  energyText: {
    color: '#00f2ff',
    fontSize: 12,
    fontWeight: '700',
    marginTop: 10,
    letterSpacing: 2,
  },
  hologramBox: {
    backgroundColor: 'rgba(15, 23, 42, 0.8)',
    borderWidth: 1,
    borderColor: 'rgba(0, 242, 255, 0.3)',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
  },
  hologramSub: {
    color: '#64748b',
    fontSize: 12,
    marginTop: 5,
  },
  spacer: {
    height: 50,
  },
});
