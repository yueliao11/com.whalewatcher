# 🎬 Whale Watcher Pro - 演示录制指南

## 📱 模拟器状态

- **设备**: Pixel 7 Pro API 34 (Android 14)
- **网络**: ✅ 已配置
- **应用**: ✅ 已安装并运行

---

## 🎥 录制脚本 (建议 2-3 分钟)

### 场景 1: 开场展示 (30秒)

**画面**: ALPHA 主界面

**解说词**:
```
"大家好，这是 Whale Watcher Pro - Solana 生态最强大的移动 Alpha 发现工具。
实时追踪 $6.25B 的 Solana TVL，帮你发现下一个千倍币。"
```

**操作**:
1. 展示主界面 5秒
2. 点击 RE-SCAN NETWORK 按钮
3. 展示扫描动画

---

### 场景 2: 多维度筛选 (45秒)

**画面**: 顶部标签切换

**解说词**:
```
"我们提供四个维度的信号筛选：
- ALPHA: 实时发现的最新机会
- RANKING: 按收益排名的代币
- WINNERS: 已验证的赢家组合
- SOCIAL: 社交热度追踪"
```

**操作**:
1. 点击 RANKING 标签
2. 点击 WINNERS 标签
3. 点击 SOCIAL 标签
4. 回到 ALPHA

---

### 场景 3: AI 智能配置 (45秒)

**画面**: 设置页面

**解说词**:
```
"Whale Watcher Pro 集成多 AI 提供商：
OpenAI、OpenRoute、DeepSeek、NVIDIA...
支持自定义端点和模型。"
```

**操作**:
1. 点击右上角设置按钮
2. 展示 INTELLIGENCE ENGINE 部分
3. 切换 AI 提供商标签
4. 展示 MOMENTUM LOGIC 参数
5. 点击返回

---

### 场景 4: 安全检测展示 (30秒)

**画面**: 等待扫描结果或展示空状态

**解说词**:
```
"每个代币都经过 GoPlus 安全检测，
自动识别 honeypot、mint 权限等风险。
让你远离 Rug Pull。"
```

---

### 场景 5: 结尾 CTA (15秒)

**画面**: 回到主界面

**解说词**:
```
"Whale Watcher Pro - Chain to Phone in 30 seconds.
下载 Solana dApp Store，开启你的 Alpha 狩猎之旅！"
```

---

## 🛠️ 录制工具建议

### 选项 1: 模拟器自带录屏 (推荐)

```bash
# 开始录制 (最长 3 分钟)
adb shell screenrecord /sdcard/demo.mp4

# 停止录制 (按 Ctrl+C)

# 导出视频
adb pull /sdcard/demo.mp4 ./demo.mp4
```

### 选项 2: macOS QuickTime Player

1. 打开 QuickTime Player
2. 文件 → 新建屏幕录制
3. 选择模拟器窗口
4. 开始录制

---

## 📝 演示要点

| 要点 | 说明 |
|------|------|
| ⚡ 速度 | 强调"实时"和"快速扫描" |
| 🛡️ 安全 | 突出安全检测功能 |
| 🤖 AI | 展示多 AI 提供商支持 |
| 📱 移动 | 强调移动端优势 |

---

## 🎯 录制检查清单

- [ ] 模拟器已启动并连接
- [ ] 应用运行流畅
- [ ] 网络连接正常
- [ ] 音量适中（如有语音）
- [ ] 画面清晰无卡顿
- [ ] 总时长 2-3 分钟

---

## 📤 提交格式

建议输出格式:
- **分辨率**: 1080x1920 (竖屏)
- **格式**: MP4
- **帧率**: 30fps
- **大小**: 不超过 100MB

---

## 🆘 常见问题

**Q: 底部导航栏没有显示？**
A: 当前版本直接进入 DiscoveryScreen，不影响演示。如需展示导航，可说明"未来版本将支持底部快捷导航"。

**Q: 网络请求失败？**
A: 模拟器网络可能需要重新配置：
```bash
adb shell settings put global airplane_mode_on 0
adb shell svc data enable
adb shell svc wifi enable
```

**Q: 如何生成演示数据？**
A: 点击 RE-SCAN NETWORK 按钮触发扫描

---

祝录制顺利！🏆
