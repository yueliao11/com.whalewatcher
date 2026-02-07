# 🚀 Whale Watcher Pro - 运行指南

## 方式一：Android 模拟器（推荐）

### 1. 安装 Android Studio
```bash
# 通过 Homebrew 安装
brew install --cask android-studio
```

### 2. 配置 Android SDK
```bash
# 打开 Android Studio
# 1. 打开 SDK Manager (Tools > SDK Manager)
# 2. 安装以下组件：
#    - Android SDK Platform 34
#    - Intel x86 Emulator Accelerator (HAXM installer)
#    - Android Emulator
#    - System Image (Google APIs Intel x86 Atom System Image)
```

### 3. 创建虚拟设备
```bash
# 打开 AVD Manager (Tools > Device Manager)
# 1. 点击 "Create Device"
# 2. 选择 "Pixel 7"
# 3. 选择系统镜像 "Android 14.0 (Google APIs)"
# 4. 完成创建
```

### 4. 启动项目
```bash
cd /Volumes/extdisk/project/chrome/coinmoney-work/mobile

# 方式 A：自动启动（推荐）
npm run android

# 方式 B：手动启动
# 终端 1：启动 Metro
npx react-native start --reset-cache

# 终端 2：安装并运行
npx react-native run-android
```

---

## 方式二：iOS 模拟器（macOS  only）

### 1. 安装 CocoaPods 依赖
```bash
cd /Volumes/extdisk/project/chrome/coinmoney-work/mobile/ios

# 安装 CocoaPods（如果未安装）
sudo gem install cocoapods

# 安装依赖
pod install
```

### 2. 启动项目
```bash
cd /Volumes/extdisk/project/chrome/coinmoney-work/mobile

# 方式 A：自动启动
npm run ios

# 方式 B：指定模拟器设备
npx react-native run-ios --simulator="iPhone 15 Pro"
```

---

## 方式三：真机调试

### Android 真机
```bash
# 1. 开启手机开发者选项
# 设置 > 关于手机 > 版本号（连续点击7次）

# 2. 开启 USB 调试
# 设置 > 系统 > 开发者选项 > USB 调试

# 3. 连接手机并信任
adb devices

# 4. 运行
npm run android
```

### iOS 真机
```bash
# 1. 连接 iPhone
# 2. 在 Xcode 中选择设备
# 3. 配置签名（需要 Apple Developer 账号）
# 4. 运行
npm run ios --device
```

---

## 🎬 Whale Watcher Pro 演示流程

### 启动后验证清单

1. **启动页动画**
   - 3 秒赛博朋克风格 Splash
   - 鲸鱼图标动画

2. **主界面检查**
   - 底部三个 Tab：RADAR / ALPHA / SETTINGS
   - 雷达扫描动画
   - 统计数据卡片

3. **功能测试**
   ```
   a. 点击 "RADAR" Tab
      └─ 观察雷达扫描动画
      └─ 查看 Active Rules 数量
   
   b. 点击 "Monitoring" 开关
      └─ 开启后应显示 "RADAR ACTIVE"
   
   c. 点击 "Voice Alerts" 开关
      └─ 开启语音播报
   
   d. 切换到 "ALERTS" Tab
      └─ 初始为空（等待模拟数据）
   
   e. 切换到 "RULES" Tab
      └─ 查看 6 种预设规则
      └─ 尝试开关规则
   ```

### 模拟演示数据

应用已内置演示数据生成器，启动后会自动生成模拟警报。

或者手动触发（需要在代码中添加测试按钮）：
```typescript
import { PRESENTATION_SCENARIOS } from './src/utils/demoData';

// 使用预设场景
const demoAlert = PRESENTATION_SCENARIOS.EARLY_PUMP;
```

---

## 🔧 常见问题

### 1. Metro bundler 启动失败
```bash
# 清除缓存
npx react-native start --reset-cache

# 或者
npm start -- --reset-cache
```

### 2. Android 构建失败
```bash
cd android
./gradlew clean
cd ..
npm run android
```

### 3. iOS Pod 安装失败
```bash
cd ios
rm -rf Pods Podfile.lock
pod install --repo-update
cd ..
```

### 4. 依赖冲突
```bash
rm -rf node_modules package-lock.json
npm install
```

---

## 📱 截图记录

运行后请截取以下关键界面：

1. **启动页** - Splash Screen
2. **雷达界面** - Whale Watcher Radar (主界面)
3. **警报列表** - Alerts Tab
4. **规则配置** - Rules Tab
5. **警报详情** - Alert Detail (点击任意警报)

这些截图将用于比赛提交和演示文稿。

---

## 🎉 预期效果

启动成功后，你应该看到：

```
┌─────────────────────────────┐
│  WHALE WATCHER          [⚙️]│
│  ● LIVE MONITORING          │
├─────────────────────────────┤
│  ┌─────┐ ┌─────┐ ┌─────┐   │
│  │  0  │ │  0  │ │  0  │   │  ← Stats Cards
│  │Total│ │Unread│ │Critical│
│  └─────┘ └─────┘ └─────┘   │
├─────────────────────────────┤
│  [RADAR] [ALERTS] [RULES]   │  ← Tab Navigation
├─────────────────────────────┤
│                             │
│      ╭───────────╮          │
│     ╱    ◉◉◉    ╲          │  ← Radar Animation
│    │   ◉     ◉   │          │
│    │      ●      │          │
│     ╲    ◉◉◉    ╱          │
│      ╰───────────╯          │
│                             │
│       RADAR ACTIVE          │
│                             │
├─────────────────────────────┤
│  Control Center             │
│  ├─ [●] Monitoring          │
│  ├─ [ ] Voice Alerts        │
│  └─ Active Rules (4/6)      │
│                             │
├─────────────────────────────┤
│  🏠   🔍   🔔               │  ← Bottom Navigation
└─────────────────────────────┘
```

---

## 📞 技术支持

如果遇到问题：
1. 查看 `AGENTS.md` 项目文档
2. 检查 React Native 官方文档
3. 确保所有依赖版本正确（见 `package.json`）

**比赛加油！🚀**
