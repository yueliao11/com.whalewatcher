# ✅ Pre-Submission Checklist

Use this checklist before submitting to GitHub or the Hackathon.

## 🔒 Security Checklist

- [ ] No `*.keystore` files in repository
- [ ] No `key.properties` file in repository  
- [ ] No `.env` file with real API keys in repository
- [ ] No `publishing/publisher-keypair.json` in repository
- [ ] No `publishing/config.yaml` in repository
- [ ] No `node_modules/` directory in repository
- [ ] No `venv/` directory in repository
- [ ] `.gitignore` properly configured

## 📁 Required Files Checklist

### Documentation
- [ ] `README.md` - Project overview
- [ ] `SETUP.md` - Setup instructions
- [ ] `HACKATHON_SUBMISSION.md` - Submission form answers
- [ ] `LICENSE` - MIT license
- [ ] `privacy-policy.html` - Privacy policy
- [ ] `terms-of-service.html` - Terms of service

### Configuration
- [ ] `package.json` - Dependencies
- [ ] `tsconfig.json` - TypeScript config
- [ ] `tailwind.config.js` - Styling config
- [ ] `babel.config.js` - Babel config
- [ ] `metro.config.js` - Metro bundler config
- [ ] `app.json` - App metadata

### Source Code
- [ ] `src/` - React Native source code
- [ ] `android/app/src/` - Android native code
- [ ] `android/app/build.gradle` - Android build config
- [ ] `android/build.gradle` - Project build config
- [ ] `android/settings.gradle` - Project settings
- [ ] `android/gradle.properties` - Gradle properties

### Assets
- [ ] `submission_assets/` - App store screenshots
- [ ] App icons (if included)

## 🚀 Functionality Checklist

### Core Features
- [ ] App builds successfully: `npm run android`
- [ ] Radar scanning animation works
- [ ] Whale alerts display with liquid green text
- [ ] AI security analysis works
- [ ] Jupiter trading integration works
- [ ] Settings screen functional

### Mobile Optimization
- [ ] Works on Solana Mobile Seeker/Saga
- [ ] Responsive UI at different screen sizes
- [ ] Smooth 60fps animations
- [ ] Proper dark mode implementation

## 📝 Hackathon Submission Checklist

### Required Links
- [ ] GitHub repository link ready
- [ ] Demo video uploaded (YouTube/Vimeo/Loom)
- [ ] Pitch deck created (Google Slides)
- [ ] Screenshots captured

### Demo Video (2-3 minutes)
- [ ] Opening hook (0:00-0:15)
- [ ] Radar demonstration (0:15-0:45)
- [ ] Alerts with liquid green text (0:45-1:15)
- [ ] AI security check (1:15-1:45)
- [ ] Jupiter integration (1:45-2:15)
- [ ] Closing statement (2:15-2:30)

### Submission Form
- [ ] Team member names filled
- [ ] Project title: "Whale Watcher"
- [ ] Short description (under 500 chars)
- [ ] Track selected: Mobile
- [ ] GitHub link provided
- [ ] Demo video link provided
- [ ] "Why Seeker users will enjoy" answered
- [ ] All questions answered

## 🔍 Final Verification Commands

```bash
# Verify no sensitive files
git status

# Should NOT see:
# - android/app/release.keystore
# - android/app/debug.keystore
# - android/key.properties
# - .env
# - publishing/publisher-keypair.json
# - publishing/config.yaml

# Verify app builds
cd android
./gradlew assembleDebug

# Should create: app/build/outputs/apk/debug/app-debug.apk
```

## 📤 Ready to Submit?

If all checkboxes above are checked:

1. **GitHub**: Push code to repository
2. **Hackathon**: Submit form with all required fields
3. **Demo**: Ensure video is public/unlisted
4. **Support**: Join hackathon Discord for questions

## 🆘 Emergency Contacts

- GitHub Issues: Create issue in your repo
- Hackathon Support: Check hackathon website
- Solana Mobile: https://solanamobile.com

---

**Good luck with your submission! 🐋🚀**
