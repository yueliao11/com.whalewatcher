# 🐋 Whale Watcher - Project Summary

## 📋 项目概述

**Whale Watcher** 是一个专为 Solana Mobile 打造的实时鲸鱼监控和 Meme 币 Alpha 发现应用。

### ✨ 核心功能

- 🎯 **雷达扫描** - 可视化雷达界面，实时检测鲸鱼活动
- 🐋 **鲸鱼监控** - 追踪大户钱包动向，智能资金流动提醒
- 🛡️ **AI 安全分析** - 自动检测 honeypot、rug pull 等风险
- 💧 **液晶绿 UI** - 高对比度赛博朋克风格，户外清晰可见
- ⚡ **一键交易** - 集成 Jupiter，快速执行交易

### 📱 技术栈

- **前端**: React Native 0.73 + NativeWind
- **区块链**: Solana Web3.js + Solana Mobile Stack
- **状态管理**: Zustand + MMKV
- **API**: GeckoTerminal, GoPlus Security, DefiLlama
- **交易**: Jupiter SDK

---

## 📁 目录结构

```
gitcommit/
├── src/                          # React Native 源代码
│   ├── api/                      # API 客户端
│   ├── components/               # UI 组件
│   ├── screens/                  # 页面组件
│   ├── services/                 # 后台服务
│   ├── store/                    # 状态管理
│   ├── types/                    # TypeScript 类型
│   └── utils/                    # 工具函数
├── android/                      # Android 项目
│   └── app/src/main/             # Android 源代码
├── ios/                          # iOS 项目
│   └── WhaleWatcherWidget/       # iOS 小组件
├── solhunterweb/                 # Web 落地页
├── submission_assets/            # 应用商店素材
├── package.json                  # 依赖配置
├── SETUP.md                      # 设置指南 ⭐
├── CHECKLIST.md                  # 提交检查清单 ⭐
└── README.md                     # 项目文档
```

---

## 🚀 快速开始

### 1. 克隆仓库

```bash
git clone https://github.com/[username]/whale-watcher.git
cd whale-watcher
npm install
```

### 2. 配置 Android 签名（必需）

```bash
cd android/app
keytool -genkey -v \
  -keystore release.keystore \
  -alias whalewatcher-key \
  -keyalg RSA \
  -keysize 2048 \
  -validity 10000
```

创建 `android/key.properties`：

```properties
storePassword=your_password
keyPassword=your_password
keyAlias=whalewatcher-key
storeFile=release.keystore
```

### 3. 运行应用

```bash
# 启动 Metro
npm start

# 运行 Android（新终端）
npm run android
```

---

## 🔐 安全说明

### 不包含在仓库中的文件（需本地创建）

| 文件 | 用途 | 创建方式 |
|------|------|----------|
| `android/app/release.keystore` | 发布签名 | `keytool -genkey` |
| `android/app/debug.keystore` | 调试签名 | Android Studio 自动生成 |
| `android/key.properties` | 签名配置 | 手动创建 |
| `.env` | API 密钥 | 复制 `.env.example` |
| `publishing/publisher-keypair.json` | Solana 发布 | Solana CLI 生成 |
| `publishing/config.yaml` | 商店配置 | 手动创建 |

---

## 📦 提交清单

提交到 GitHub 前请确认：

- [ ] 已阅读 `SETUP.md`
- [ ] 已阅读 `CHECKLIST.md`
- [ ] 无敏感文件提交
- [ ] 应用可以正常构建
- [ ] 所有功能正常运行

---

## 📝 重要文档

| 文档 | 说明 |
|------|------|
| `SETUP.md` | 详细设置指南 |
| `CHECKLIST.md` | 提交前检查清单 |
| `HACKATHON_SUBMISSION.md` | Hackathon 提交材料 |
| `README.md` | 项目介绍 |
| `.env.example` | 环境变量模板 |

---

## 🤝 参与贡献

1. Fork 本仓库
2. 创建功能分支 (`git checkout -b feature/amazing`)
3. 提交更改 (`git commit -m 'Add amazing'`)
4. 推送分支 (`git push origin feature/amazing`)
5. 创建 Pull Request

---

## 📄 许可证

MIT License - 详见 [LICENSE](LICENSE) 文件

---

## 🙏 致谢

- Solana Mobile Team
- React Native Community
- Jupiter Exchange
- GoPlus Security

---

**用 ❤️ 为 Solana 生态构建** 🚀🐋
