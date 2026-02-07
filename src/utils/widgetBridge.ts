/**
 * Widget Bridge
 * Communication between React Native and native widgets
 */

import { NativeModules, Platform } from 'react-native';

interface WidgetData {
  alertCount: number;
  latestAlert: string;
  isMonitoring: boolean;
}

class WidgetBridge {
  private static instance: WidgetBridge;

  static getInstance(): WidgetBridge {
    if (!WidgetBridge.instance) {
      WidgetBridge.instance = new WidgetBridge();
    }
    return WidgetBridge.instance;
  }

  // Update widget data
  async updateWidget(data: WidgetData): Promise<void> {
    if (Platform.OS === 'ios') {
      // iOS: Save to shared UserDefaults
      // In production, use react-native-defaults or similar
      try {
        // Mock implementation - in production use native module
        console.log('[WidgetBridge] iOS Widget updated:', data);
      } catch (error) {
        console.error('[WidgetBridge] iOS update failed:', error);
      }
    } else if (Platform.OS === 'android') {
      // Android: Update via SharedPreferences
      try {
        // Mock implementation - in production use native module
        console.log('[WidgetBridge] Android Widget updated:', data);
      } catch (error) {
        console.error('[WidgetBridge] Android update failed:', error);
      }
    }
  }

  // Request widget reload
  async reloadWidget(): Promise<void> {
    console.log('[WidgetBridge] Widget reload requested');
  }
}

export const widgetBridge = WidgetBridge.getInstance();
