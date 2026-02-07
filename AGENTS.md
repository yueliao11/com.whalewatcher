# Whale Watcher Mobile - AI Agent Guide

## Project Overview

**Whale Watcher** is a React Native mobile application for real-time Solana meme coin alpha discovery and security analysis. Built for the Solana Mobile Hackathon, it provides traders with:

- **Real-time Alpha Stream:** Fetches trending pools from Solana via GeckoTerminal API
- **Security Audit:** Integrated GoPlus Security API to detect honeypots and mintable tokens
- **Alpha Scoring:** Proprietary "Alpha Potential" scoring engine (0-10 scale)
- **Fast Execution:** One-tap "BUY" action that deep-links to Jupiter Exchange
- **Cyberpunk UI:** Dark theme with neon accents optimized for mobile

## Technology Stack

| Layer | Technology |
|-------|-----------|
| Framework | React Native 0.73.1 + TypeScript 5.0.4 |
| Styling | Tailwind CSS 3.3.2 via NativeWind 2.0.11 |
| State Management | Zustand 4.4.7 with MMKV 2.11.0 persistence |
| Navigation | React Navigation 6.x (Native Stack) |
| Icons | Lucide React Native |
| UI Components | React Native Linear Gradient |
| Blockchain | @solana/web3.js 1.87.6 |

### External APIs
- **GeckoTerminal:** Trending pools and token data
- **GoPlus Security:** Token security analysis (honeypot, mint authority, LP locks)
- **DefiLlama:** Global Solana TVL stats
- **AI Providers:** OpenAI, OpenRoute, DeepSeek, NVIDIA, Custom

## Project Structure

```
/Volumes/extdisk/project/chrome/coinmoney-work/mobile/
├── App.tsx                    # Root component with navigation setup
├── index.js                   # Entry point with polyfills
├── package.json               # Dependencies and scripts
├── tsconfig.json              # TypeScript config with path aliases
├── tailwind.config.js         # Theme colors and customization
├── babel.config.js            # Babel preset with NativeWind
├── metro.config.js            # Metro bundler config
├── android/                   # Android native project
│   ├── app/build.gradle       # Android build config
│   └── app/src/main/          # Android manifest and resources
├── src/
│   ├── api/                   # External API clients
│   │   ├── geckoterminal.ts   # GeckoTerminal API (trending pools, token data, OHLCV)
│   │   ├── security.ts        # GoPlus Security API (risk analysis)
│   │   └── defillama.ts       # DefiLlama API (global stats)
│   ├── components/            # Reusable UI components
│   │   ├── OpportunityCard.tsx    # Token opportunity display card
│   │   ├── AlphaScoreBar.tsx      # Alpha score visualization
│   │   └── SplashScreen.tsx       # Animated splash screen
│   ├── screens/               # Main screens
│   │   ├── DiscoveryScreen.tsx    # Main alpha discovery feed
│   │   └── SettingsScreen.tsx     # Configuration screen
│   ├── types/                 # TypeScript type definitions
│   │   └── index.ts           # All interfaces and default settings
│   ├── utils/                 # Business logic utilities
│   │   ├── rules.ts           # Scoring rules engine
│   │   ├── alpha_hunter.ts    # Alpha scoring algorithm
│   │   └── ai.ts              # AI analysis service
│   ├── store.ts               # Zustand store with persistence
│   ├── hooks/                 # Custom React hooks (empty currently)
│   ├── assets/                # Static assets
│   │   └── splash.png         # Splash screen image
│   └── nativewind-env.d.ts    # NativeWind type declarations
├── generate_assets.py         # Python script to generate marketing assets
└── solana_store_metadata.txt  # Solana dApp Store submission info
```

## Build Commands

```bash
# Install dependencies
npm install

# Start Metro bundler
npm start

# Run on Android
npm run android

# Run on iOS (macOS only)
cd ios && pod install && cd ..
npm run ios

# Run tests
npm test

# Run ESLint
npm run lint
```

## Code Style Guidelines

### TypeScript Conventions
- Use strict TypeScript with explicit types
- Path alias `@/*` maps to `src/*`
- Interface naming: PascalCase (e.g., `Opportunity`, `UserSettings`)
- Type files in `src/types/index.ts`

### Styling Conventions (NativeWind/Tailwind)
- Uses custom theme colors defined in `tailwind.config.js`:
  - `background`: #0a0e1a (dark background)
  - `foreground`: #f0f2f5 (text)
  - `primary`: #00f2ff (cyan accent)
  - `secondary`: #1e293b (card backgrounds)
  - `card`: #111827 (elevated cards)
  - `muted`: #334155 (borders, secondary text)
  - `accent`: #00f2ff
  - `destructive`: #ef4444 (errors)
  - `success`: #22c55e (success states)

### Component Patterns
- Functional components with React.FC typing
- Props interface named with component name + "Props"
- Use `className` prop for Tailwind classes (via NativeWind)
- Lucide icons with explicit size and color props

### Naming Conventions
- Components: PascalCase (e.g., `OpportunityCard.tsx`)
- Utilities: camelCase, grouped by domain (e.g., `alphaHunter`, `aiService`)
- Constants: UPPER_SNAKE_CASE for true constants

## Key Architecture Patterns

### State Management (Zustand + MMKV)
The app uses Zustand with MMKV for high-performance local storage:

```typescript
// src/store.ts
const storage = new MMKV();
const mmkvStorage = {
  setItem: (name: string, value: string) => storage.set(name, value),
  getItem: (name: string) => storage.getString(name) ?? null,
  removeItem: (name: string) => storage.delete(name),
};
```

Key store actions:
- `runScan()`: Fetches trending pools, applies filters, runs security checks
- `checkPerformance()`: Updates PnL and price history for tracked opportunities
- `runAIAnalysis()`: Triggers AI analysis for high-score opportunities

### Alpha Scoring Algorithm
The scoring system in `src/utils/alpha_hunter.ts` calculates a 0-10 score based on:
- **Liquidity Score (max 4.0):** Ratio of current liquidity to winner profile
- **Activity Score (max 4.0):** Transaction volume relative to baseline
- **Holder Score (max 2.0):** Number of holders vs. target

### Security Analysis Flow
1. User triggers scan → `geckoterminalCollector.fetchTrending()`
2. For each token with address → `securityCollector.checkRisk()`
3. GoPlus API returns: honeypot status, mintable, freeze authority, holder structure
4. Risk flags displayed as VERIFIED/THREAT badges

### Trading Integration
Deep-link to Jupiter Exchange for actual trading:
```typescript
const url = `https://jup.ag/swap/SOL-${data.address}`;
Linking.openURL(url);
```

## Configuration

### AI Provider Setup
Supported providers in Settings:
- OPENAI (default)
- OPENROUTE
- DEEPSEEK
- NVIDIA
- CUSTOM

Required fields:
- API Key
- Base URL (endpoint)
- Model identifier

### Momentum Filters
Configurable thresholds:
- `minLiquidityUsd`: Minimum liquidity (default: $100,000)
- `minChange1h`: Minimum 1h price change % (default: 15%)
- `minChange24h`: Minimum 24h price change % (default: 30%)
- `minHolders`: Minimum holder count (default: 100)

### Global Filters
- `minScore`: Minimum base score to display (default: 50)

## Testing

```bash
# Run Jest tests
npm test

# Run ESLint
npm run lint
```

Currently, the project has minimal test coverage. Tests should be added for:
- API clients in `src/api/`
- Scoring logic in `src/utils/`
- Store actions in `src/store.ts`

## Android Build Configuration

### Signing Configuration
Release builds use environment-based signing (from `android/app/build.gradle`):
```gradle
signingConfigs {
    release {
        if (project.hasProperty('SOLHUNTER_RELEASE_STORE_FILE')) {
            storeFile file(SOLHUNTER_RELEASE_STORE_FILE)
            storePassword SOLHUNTER_RELEASE_STORE_PASSWORD
            keyAlias SOLHUNTER_RELEASE_KEY_ALIAS
            keyPassword SOLHUNTER_RELEASE_KEY_PASSWORD
        }
    }
}
```

### SDK Versions
- minSdkVersion: 21
- compileSdkVersion: 34
- targetSdkVersion: 34
- buildToolsVersion: 34.0.0
- ndkVersion: 25.1.8937393

## Deployment

### Solana dApp Store
App metadata is in `solana_store_metadata.txt`:
- App Name: Whale Watcher - Real-time Whale Monitor
- Package: com.whalewatcher
- Keystore: android/app/release.keystore

### Asset Generation
Use `generate_assets.py` to generate marketing screenshots:
```bash
python generate_assets.py
```

Outputs to `submission_assets/`:
- 1_splash.png
- 2_discovery.png
- 3_settings.png
- feature_graphic.png

## Security Considerations

1. **API Keys:** User-provided API keys are stored locally in MMKV (encrypted on device)
2. **No Server-Side:** All API calls are made directly from the device
3. **Keystore:** Release keystore is in `android/app/release.keystore` - DO NOT commit to git
4. **GoPlus Security:** Contract risk analysis is fetched from GoPlus Labs API

## Common Issues

### Metro Bundler
If you encounter bundling issues:
```bash
npx react-native start --reset-cache
```

### Android Build
Clean and rebuild:
```bash
cd android && ./gradlew clean && cd ..
npm run android
```

### NativeWind
If styles don't apply, ensure:
1. `nativewind/babel` is in `babel.config.js` plugins
2. Content paths in `tailwind.config.js` include all component files

## Development Notes

- **Language:** All UI text and comments are in English
- **AI Prompts:** AI service prompts in `src/utils/ai.ts` include Chinese text for better response quality from Chinese LLMs
- **Polyfills:** `index.js` includes polyfills for `Buffer`, `process`, `random-values`, and `URL`
- **Splash Screen:** 3-second animated splash with rotating radar effect
