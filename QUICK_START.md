# 🚀 Whale Watcher Pro - 快速启动

## 环境要求

- **Node.js** >= 18.0.0
- **npm** >= 9.0.0
- **Android Studio** (Android 模拟器) 或 **Xcode** (iOS 模拟器)

---

## 方式一：使用启动脚本 (推荐)

### Android
```bash
./start-dev.sh android
```

### iOS
```bash
./start-dev.sh ios
```

---

## 方式二：手动启动

### Step 1: 安装依赖
```bash
npm install
```

### Step 2: 配置模拟器

#### Android
1. 打开 Android Studio
2. Tools > Device Manager > Create Device
3. 选择 Pixel 7 + Android 14
4. 启动模拟器

#### iOS (macOS only)
```bash
cd ios
pod install
cd ..
```

### Step 3: 启动开发服务器
```bash
# 终端 1
npx react-native start
```

### Step 4: 运行应用
```bash
# 终端 2
npx react-native run-android
# 或
npx react-native run-ios --simulator="iPhone 15 Pro"
```

---

## 🎬 预期效果

启动成功后，你将看到：

### 1. 启动页
```
┌─────────────────────────────┐
│                             │
│         🐋 WHALE            │
│        WATCHER PRO          │
│                             │
│    [雷达扫描动画]            │
│                             │
│   Chain to Phone in 30s     │
│                             │
└─────────────────────────────┘
```

### 2. 主界面 (RADAR Tab)
```
┌─────────────────────────────┐
│ WHALE WATCHER          [⚙️]│
│ ● LIVE MONITORING           │
├─────────────────────────────┤
│ [Radar Animation]           │
│    ╭─────────╮              │
│   ╱  ◉   ◉   ╲             │
│  │      ●     │             │
│   ╲  ◉   ◉   ╱             │
│    ╰─────────╯              │
│                             │
│    RADAR ACTIVE             │
├─────────────────────────────┤
│ Control Center              │
│ [●] Monitoring              │
│ [ ] Voice Alerts            │
│ Active Rules: 4/6           │
└─────────────────────────────┘
```

### 3. 警报列表 (ALERTS Tab)
```
┌─────────────────────────────┐
│ 🚨 BONK         [CRITICAL]  │
│ Whale bought $85K...        │
│ 5 minutes ago               │
├─────────────────────────────┤
│ 📈 PEPE         [HIGH]      │
│ Price surged 75%...         │
│ 12 minutes ago              │
└─────────────────────────────┘
```

---

## 🔧 故障排除

### Metro bundler 无法启动
```bash
npx react-native start --reset-cache
```

### Android 构建失败
```bash
cd android && ./gradlew clean && cd ..
npx react-native run-android
```

### iOS Pod 安装失败
```bash
cd ios
rm -rf Pods Podfile.lock
pod install --repo-update
cd ..
```

---

## 📸 演示检查清单

- [ ] 启动页动画流畅
- [ ] 雷达扫描动画正常
- [ ] 底部导航切换正常
- [ ] Monitoring 开关可用
- [ ] Voice Alerts 开关可用
- [ ] RULES 标签页显示 6 条规则
- [ ] 警报详情页可进入
- [ ] 一键跳转到 Jupiter

---

## 🎯 比赛演示流程

1. **开场** (10s)
   - 展示启动页
   - 强调 "Chain to Phone in 30s"

2. **雷达功能** (30s)
   - 开启 Monitoring
   - 展示扫描动画
   - 说明实时监听

3. **警报系统** (30s)
   - 展示模拟警报
   - 语音播报效果
   - 推送通知演示

4. **规则配置** (20s)
   - 展示 6 种规则
   - 说明可配置性

5. **差异化** (30s)
   - 对比 DexScreener
   - 展示锁屏小组件
   - 强调移动优先

---

**🎉 祝你比赛顺利！**
