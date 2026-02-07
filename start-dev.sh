#!/bin/bash

# 🚀 Whale Watcher Pro - Development Starter Script
# Usage: ./start-dev.sh [android|ios]

set -e

echo "🐋 Whale Watcher Pro - Development Server"
echo "=========================================="

# Colors
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Check if platform is provided
PLATFORM=${1:-android}

# Function to check if command exists
command_exists() {
    command -v "$1" >/dev/null 2>&1
}

# Function to check if simulator is running
is_simulator_running() {
    if [ "$PLATFORM" = "ios" ]; then
        xcrun simctl list devices | grep -q "Booted"
    else
        adb devices | grep -q "emulator"
    fi
}

echo -e "${BLUE}📋 Checking prerequisites...${NC}"

# Check Node.js
if ! command_exists node; then
    echo "❌ Node.js not found. Please install Node.js first."
    exit 1
fi

echo -e "${GREEN}✓ Node.js found: $(node --version)${NC}"

# Check npm
if ! command_exists npm; then
    echo "❌ npm not found."
    exit 1
fi

echo -e "${GREEN}✓ npm found: $(npm --version)${NC}"

# Install dependencies if node_modules doesn't exist
if [ ! -d "node_modules" ]; then
    echo -e "${YELLOW}📦 Installing dependencies...${NC}"
    npm install
fi

echo -e "${GREEN}✓ Dependencies ready${NC}"

# Platform-specific checks
if [ "$PLATFORM" = "ios" ]; then
    echo -e "${BLUE}🍎 iOS Platform Selected${NC}"
    
    if ! command_exists xcrun; then
        echo "❌ Xcode not found. Please install Xcode from App Store."
        exit 1
    fi
    
    # Check if Pods are installed
    if [ ! -d "ios/Pods" ]; then
        echo -e "${YELLOW}📦 Installing CocoaPods dependencies...${NC}"
        cd ios
        pod install
        cd ..
    fi
    
    # Boot iOS Simulator if not running
    if ! is_simulator_running; then
        echo -e "${YELLOW}📱 Starting iOS Simulator...${NC}"
        DEVICE_ID=$(xcrun simctl list devices | grep "iPhone 15 Pro" | grep -oE '[0-9A-F]{8}-([0-9A-F]{4}-){3}[0-9A-F]{12}' | head -1)
        if [ -z "$DEVICE_ID" ]; then
            DEVICE_ID=$(xcrun simctl list devices | grep "iPhone" | grep -oE '[0-9A-F]{8}-([0-9A-F]{4}-){3}[0-9A-F]{12}' | head -1)
        fi
        
        if [ -n "$DEVICE_ID" ]; then
            xcrun simctl boot "$DEVICE_ID" 2>/dev/null || true
            open -a Simulator
            echo -e "${GREEN}✓ iOS Simulator started${NC}"
            sleep 5
        else
            echo "❌ No iOS Simulator found. Please create one in Xcode."
            exit 1
        fi
    else
        echo -e "${GREEN}✓ iOS Simulator already running${NC}"
    fi
    
else
    echo -e "${BLUE}🤖 Android Platform Selected${NC}"
    
    if ! command_exists adb; then
        echo "❌ Android SDK not found. Please install Android Studio."
        exit 1
    fi
    
    # Check if emulator exists
    if ! adb devices | grep -q "emulator"; then
        echo -e "${YELLOW}⚠️  No Android emulator detected.${NC}"
        echo -e "${YELLOW}   Please start an emulator from Android Studio:${NC}"
        echo -e "   1. Open Android Studio"
        echo -e "   2. Tools > Device Manager"
        echo -e "   3. Start an emulator"
        echo ""
        read -p "Press Enter when emulator is ready (or 'q' to quit)..." choice
        if [ "$choice" = "q" ]; then
            exit 0
        fi
    else
        echo -e "${GREEN}✓ Android emulator detected${NC}"
    fi
fi

# Start Metro bundler in new terminal
echo -e "${BLUE}🚀 Starting Metro bundler...${NC}"

# Kill existing Metro processes
pkill -f "react-native start" 2>/dev/null || true

# Start Metro in background
npx react-native start &
METRO_PID=$!

echo -e "${GREEN}✓ Metro bundler started (PID: $METRO_PID)${NC}"

# Wait for Metro to be ready
echo -e "${YELLOW}⏳ Waiting for Metro bundler to be ready...${NC}"
sleep 5

# Run the app
echo -e "${BLUE}📱 Building and running the app...${NC}"

if [ "$PLATFORM" = "ios" ]; then
    npx react-native run-ios --simulator="iPhone 15 Pro"
else
    npx react-native run-android
fi

echo ""
echo -e "${GREEN}✅ Whale Watcher Pro is running!${NC}"
echo ""
echo -e "${BLUE}🎮 Demo Instructions:${NC}"
echo "   1. Wait for the splash screen (3 seconds)"
echo "   2. You'll see the RADAR tab with the scanning animation"
echo "   3. Tap 'Monitoring' switch to enable monitoring"
echo "   4. Tap 'Voice Alerts' to enable voice"
echo "   5. Check ALERTS tab for incoming notifications"
echo "   6. Check RULES tab to see alert rules"
echo ""
echo -e "${YELLOW}Press Ctrl+C to stop${NC}"

# Keep script running
wait $METRO_PID
