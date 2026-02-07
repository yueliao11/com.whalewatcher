# 🐋 Whale Watcher - Setup Guide

This repository contains the source code for Whale Watcher. Follow these steps to set up the project.

## 📋 Prerequisites

- Node.js 18+ 
- React Native development environment
- Android Studio (for Android development)
- Solana Mobile Stack (optional, for SMS features)

## 🚀 Quick Start

### 1. Clone and Install

```bash
git clone https://github.com/[your-username]/whale-watcher.git
cd whale-watcher
npm install
```

### 2. Configure Android Signing (Required)

Create `android/app/release.keystore` (for release builds):

```bash
cd android/app
keytool -genkey -v \
  -keystore release.keystore \
  -alias whalewatcher-key \
  -keyalg RSA \
  -keysize 2048 \
  -validity 10000
```

Create `android/key.properties`:

```properties
storePassword=YOUR_STORE_PASSWORD
keyPassword=YOUR_KEY_PASSWORD
keyAlias=whalewatcher-key
storeFile=release.keystore
```

⚠️ **Never commit `key.properties` or `*.keystore` files to Git!**

### 3. Configure API Keys (Optional)

The app works without API keys, but for enhanced AI features, you can add:

Create `.env` in the project root:

```env
# Optional: AI Provider API Keys
OPENAI_API_KEY=your_key_here
OPENROUTE_API_KEY=your_key_here
DEEPSEEK_API_KEY=your_key_here
```

Users can also input API keys directly in the app settings.

### 4. Run on Android

```bash
# Start Metro bundler
npm start

# Run on Android (in another terminal)
npm run android
```

### 5. Build Release APK

```bash
cd android
./gradlew assembleRelease
```

APK will be at: `android/app/build/outputs/apk/release/app-release.apk`

---

## 📁 Project Structure

```
whale-watcher/
├── src/                          # React Native source code
│   ├── api/                      # API clients (GeckoTerminal, GoPlus, etc.)
│   ├── components/               # Reusable UI components
│   ├── screens/                  # Screen components
│   ├── services/                 # Background services
│   ├── store/                    # Zustand state management
│   ├── types/                    # TypeScript type definitions
│   └── utils/                    # Utility functions
├── android/                      # Android native project
│   └── app/
│       ├── src/main/             # Android source code
│       ├── build.gradle          # App build configuration
│       └── release.keystore      # Signing key (NOT in repo)
├── ios/                          # iOS native project (if available)
├── solhunterweb/                 # Web landing pages
├── submission_assets/            # App store assets
├── package.json                  # Node dependencies
├── tsconfig.json                 # TypeScript config
├── tailwind.config.js            # Tailwind CSS config
└── README.md                     # Project documentation
```

---

## 🔐 Security Notes

### Files NOT in this repository (for security):

- `android/app/release.keystore` - Signing key
- `android/app/debug.keystore` - Debug signing key  
- `android/key.properties` - Signing configuration
- `.env` - Environment variables with API keys
- `publishing/publisher-keypair.json` - Solana publisher key
- `publishing/config.yaml` - Store publishing config

### What IS included:

- ✅ All source code (src/)
- ✅ Android project configuration (without keys)
- ✅ Documentation and README
- ✅ Asset generation scripts
- ✅ Legal documents (privacy policy, terms)

---

## 🐛 Troubleshooting

### Build fails with "Keystore file not found"

You need to create the signing keystore (see Step 2 above).

### Metro bundler connection issues

```bash
# Reset Metro cache
npx react-native start --reset-cache

# Clear Gradle cache
cd android && ./gradlew clean
```

### Android SDK not found

Set `ANDROID_HOME` environment variable:

```bash
export ANDROID_HOME=$HOME/Library/Android/sdk
export PATH=$PATH:$ANDROID_HOME/emulator:$ANDROID_HOME/platform-tools
```

---

## 📄 License

MIT License - See LICENSE file for details

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

**Note**: Never commit sensitive files (keystores, API keys) to the repository!

---

## 📞 Support

For questions or issues:
- GitHub Issues: [your-repo]/issues
- Email: [your-email]

Built with ❤️ for the Solana ecosystem.
