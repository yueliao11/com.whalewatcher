/**
 * Text-to-Speech Service
 * Voice alerts for Whale Watcher Pro
 */

import { WhaleAlert } from '../types/whale';
import { generateVoiceMessage } from '../api/whaleMonitor';

class TTSService {
  private isInitialized: boolean = false;
  private isSpeaking: boolean = false;
  private queue: string[] = [];
  private enabled: boolean = true;
  private language: string = 'en-US';
  private rate: number = 1.0;
  private pitch: number = 1.0;

  async initialize(): Promise<boolean> {
    // In production: initialize react-native-tts
    console.log('[TTSService] Initialized (mock)');
    this.isInitialized = true;
    return true;
  }

  // Speak a message
  async speak(message: string, priority: boolean = false): Promise<void> {
    if (!this.enabled) return;
    if (!this.isInitialized) {
      await this.initialize();
    }

    if (priority) {
      // Priority messages interrupt current speech
      this.queue = [message, ...this.queue];
      this.isSpeaking = false;
    } else {
      this.queue.push(message);
    }

    this.processQueue();
  }

  // Speak a whale alert
  async speakAlert(alert: WhaleAlert): Promise<void> {
    const message = generateVoiceMessage(alert);
    const isPriority = alert.severity === 'CRITICAL' || alert.severity === 'HIGH';
    await this.speak(message, isPriority);
  }

  // Process speech queue
  private async processQueue(): Promise<void> {
    if (this.isSpeaking || this.queue.length === 0) return;

    this.isSpeaking = true;
    const message = this.queue.shift()!;

    console.log('[TTSService] Speaking:', message);

    // Mock TTS - in production use react-native-tts
    // Speech duration estimation: ~150ms per character
    const duration = message.length * 150;
    
    await new Promise(resolve => setTimeout(resolve, duration));

    this.isSpeaking = false;
    this.processQueue();
  }

  // Stop speaking
  stop(): void {
    this.queue = [];
    this.isSpeaking = false;
    console.log('[TTSService] Stopped');
  }

  // Enable/disable TTS
  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
    if (!enabled) {
      this.stop();
    }
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  // Set language
  setLanguage(lang: string): void {
    this.language = lang;
  }

  // Set speech rate
  setRate(rate: number): void {
    this.rate = Math.max(0.5, Math.min(2.0, rate));
  }

  // Set pitch
  setPitch(pitch: number): void {
    this.pitch = Math.max(0.5, Math.min(2.0, pitch));
  }

  // Get status
  getStatus() {
    return {
      isInitialized: this.isInitialized,
      isSpeaking: this.isSpeaking,
      queueLength: this.queue.length,
      enabled: this.enabled,
    };
  }
}

export const ttsService = new TTSService();
