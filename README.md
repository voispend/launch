# 🎤 Voispend - Voice-Powered Expense Tracker

**Voice your expenses, we do the rest!**

Voispend is a modern, AI-powered expense tracking application that lets you record expenses using your voice. Built with React Native, Expo, and Supabase, it provides a seamless experience across web and mobile platforms.

## 🌟 Features

- **🎤 Voice Recording**: Record expenses naturally with AI transcription
- **🤖 AI Processing**: Automatic categorization and data extraction
- **📱 Cross-Platform**: Works on iOS, Android, and Web
- **☁️ Real-time Sync**: Cloud storage with Supabase
- **🌙 Dark Mode**: Beautiful dark and light themes
- **🌍 Multi-language**: Support for multiple languages
- **📊 Analytics**: Detailed spending reports and insights
- **🔒 Privacy**: Local data storage with optional cloud sync

## 🚀 Quick Start

**Note**: Supabase lives at repo root; mobile references it only via environment and `apps/saypay-mobile/src/config/supabase.ts`.

### Prerequisites
- Node.js 18+
- npm or yarn
- Expo CLI
- iOS Simulator (for iOS) or Android Emulator (for Android)

### How to Run

1. **Clone and install**
   ```bash
   git clone https://github.com/voispend/main.git
   cd main
   npm install
   ```

2. **Set up environment variables**
   ```bash
   cp apps/saypay-mobile/.env.example apps/saypay-mobile/.env
   # Edit the .env file with your actual values
   ```

3. **Start the mobile app**
   ```bash
   # Start development server
   npm run mobile:start
   
   # Or run directly on platform
   npm run mobile:ios      # iOS
   npm run mobile:android  # Android
   ```

4. **Development commands**
   ```bash
   npm run mobile:typecheck  # TypeScript check
   npm run mobile:lint       # ESLint check
   npm run mobile:build:ios  # Build for iOS
   npm run mobile:build:android  # Build for Android
   ```

## 📱 Platforms

### Mobile App
- **iOS**: Available via Expo Go or App Store
- **Android**: Available via Expo Go or Google Play
- **Features**: Native voice recording, haptic feedback, offline support

### Web App
- **Browser**: Works on Chrome, Safari, Firefox
- **Features**: Voice recording via browser APIs, responsive design
- **Deployment**: Ready for Netlify, Vercel, or any static hosting

## 🏗️ Architecture

```
apps/voispend/
├── app/                    # Expo Router screens
│   ├── _layout.tsx        # Root layout with providers
│   ├── index.tsx          # Home screen
│   ├── login.tsx          # Authentication
│   ├── record.tsx         # Voice recording
│   ├── reports.tsx        # Analytics
│   └── settings.tsx       # User preferences
├── src/
│   ├── components/        # Reusable components
│   ├── contexts/          # React contexts
│   ├── hooks/            # Custom hooks
│   ├── types/            # TypeScript types
│   └── utils/            # Utilities
└── assets/               # Images, fonts, icons
```

## 🔧 Tech Stack

- **Frontend**: React Native, Expo
- **Backend**: Supabase (PostgreSQL, Auth, Real-time)
- **AI**: OpenAI Whisper (transcription), GPT-4 (categorization)
- **Styling**: React Native StyleSheet
- **State Management**: React Context API
- **Navigation**: Expo Router
- **Deployment**: Netlify (web), EAS Build (mobile)

## 🚀 Deployment

### Web Deployment
```bash
# Build for web
npx expo export --platform web

# Deploy to Netlify
# Drag and drop the 'dist' folder to Netlify
```

### Mobile Deployment
```bash
# Build for app stores
npx eas build --platform all

# Submit to stores
npx eas submit --platform all
```

## 📋 Development

### Available Scripts
```bash
npm start          # Start development server
npm run ios        # Run on iOS simulator
npm run android    # Run on Android emulator
npm run web        # Run on web browser
npm run build:all  # Build for all platforms
```

### Testing
- Manual testing checklist available in `DEPLOYMENT.md`
- Voice recording tests
- Cross-platform compatibility tests
- Offline functionality tests

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

- **Documentation**: Check the `DEPLOYMENT.md` and `README.md` files
- **Issues**: Report bugs on GitHub Issues
- **Contact**: support@voispend.app

## 🎯 Roadmap

- [ ] Advanced analytics and insights
- [ ] Receipt scanning with OCR
- [ ] Budget tracking and alerts
- [ ] Export to accounting software
- [ ] Team expense management
- [ ] Voice commands for navigation

---

**Voispend - Making expense tracking as easy as speaking! 🎤💰**

Built with ❤️ using React Native, Expo, and Supabase.