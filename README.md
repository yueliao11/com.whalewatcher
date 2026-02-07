# Whale Watcher Mobile (React Native MVP)

This is Whale Watcher - a real-time Solana whale monitoring and meme coin alpha discovery app, built for the Solana Mobile Hackathon.

## Core Features
- **Real-time Alpha Stream:** Fetches trending pools from Solana via GeckoTerminal.
- **Security Audit:** Integrated GoPlus Security API to detect Honeypots and Mintable tokens.
- **Alpha Scoring:** Ported "Alpha Potential" scoring engine (0-10) from the desktop version.
- **Fast Execution:** One-tap "BUY" action that deep-links to the Jupiter Exchange.
- **Cyberpunk UI:** Dark theme with neon accents, optimized for mobile ergonomics.

## Tech Stack
- **Framework:** React Native + TypeScript
- **Styling:** Tailwind CSS (via NativeWind)
- **State:** Zustand (Store) + MMKV (High-speed local persistence)
- **Icons:** Lucide React Native
- **Navigation:** React Navigation (Stack)

## Getting Started

### 1. Install Dependencies
```bash
cd mobile
npm install
```

### 2. Run on Android
```bash
npm run android
```

### 3. Run on iOS (macOS only)
```bash
cd ios && pod install && cd ..
npm run ios
```

## Implementation Strategy (Hackathon MVP)
- **Code Reuse:** Shared ~70% of the logic (Rules, Scoring, API) with the Chrome Extension.
- **Storage:** Replaced IndexedDB with MMKV for ultra-fast mobile performance.
- **Navigation:** Implemented a clean Stack navigation between the Discovery stream and Settings.
- **Trading:** Used Deep-linking to Jupiter for guaranteed compatibility across all mobile wallets (Phantom, Solflare, etc.).
