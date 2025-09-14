# 🚀 Voispend Quick Start Guide

Get your fully functional expense tracking app with receipt parsing up and running in minutes!

## ✨ Features Included

- 🎤 **Voice Recording**: Speak your expenses and get AI-powered extraction
- 📷 **Receipt Scanning**: Take photos of receipts for automatic data extraction
- 💰 **Expense Management**: Track, categorize, and manage your spending
- 🔐 **User Authentication**: Secure login and user management
- 📱 **Cross-Platform**: Works on iOS, Android, and Web
- 🤖 **AI-Powered**: OpenAI integration for smart data extraction

## 🛠️ Prerequisites

- Node.js 18+ installed
- Expo CLI installed (`npm install -g @expo/cli`)
- OpenAI API key
- Supabase account and project

## 🚀 Quick Start

### 1. Clone and Install

```bash
cd apps/saypay-mobile
npm install
```

### 2. Environment Setup

The app is pre-configured with your environment variables:
- ✅ Supabase URL and API key
- ✅ OpenAI API key
- ✅ Local development server configuration

### 3. Start Development Server

```bash
# Start the receipt parsing API server
npm run dev:server

# In another terminal, start the Expo app
npm run start
```

### 4. Test the App

1. **Voice Mode**: Tap the microphone and speak an expense
2. **Receipt Mode**: Toggle to receipt mode and scan a receipt
3. **Manual Entry**: Enter expenses manually if needed

## 🔧 Development Commands

```bash
# Start development server only
npm run dev:server

# Start Expo app only
npm run start

# Start both simultaneously
npm run dev:full

# Build for production
npm run build:web    # Web
npm run build:ios    # iOS
npm run build:android # Android
```

## 🌐 API Endpoints

### Receipt Parsing
- **POST** `/api/receipt-parse`
- **Health Check**: `GET` `/health`

### Local Development
- **Server**: `http://localhost:8888`
- **API**: `http://localhost:8888/api/receipt-parse`

## 📱 Testing on Devices

### iOS Simulator
```bash
npm run ios
```

### Android Emulator
```bash
npm run android
```

### Web Browser
```bash
npm run web
```

### Physical Device
1. Install Expo Go app
2. Scan QR code from terminal
3. Test voice and receipt features

## 🔍 Troubleshooting

### Common Issues

#### 1. Permission Denied
- Ensure camera and microphone permissions are granted
- Check device settings for app permissions

#### 2. API Connection Issues
- Verify development server is running (`npm run dev:server`)
- Check console for environment variable status
- Ensure OpenAI API key is valid

#### 3. Image Processing Failures
- Use clear, well-lit receipt images
- Check image format (JPEG/PNG recommended)
- Verify image size (max 20MB)

### Debug Mode

Check the console for:
- Environment configuration status
- API request/response logs
- Receipt parsing results
- Error messages

## 🎯 Next Steps

1. **Customize Categories**: Modify expense categories in `src/types/expense.ts`
2. **Add Features**: Implement batch processing, export functionality
3. **Styling**: Customize the UI theme in `src/styles/theme.ts`
4. **Deploy**: Deploy to Netlify for production use

## 📚 Documentation

- **Receipt Parsing**: See `RECEIPT_PARSING_SETUP.md`
- **Database Setup**: See `DATABASE_SETUP.md`
- **Deployment**: See `MOBILE_DEPLOYMENT_GUIDE.md`

## 🆘 Support

If you encounter issues:
1. Check the troubleshooting section above
2. Review console logs for error messages
3. Verify environment variables are set correctly
4. Ensure all dependencies are installed

## 🎉 You're Ready!

Your Voispend app is now fully functional with:
- ✅ Voice expense recording
- ✅ Receipt scanning and parsing
- ✅ User authentication
- ✅ Expense management
- ✅ Cross-platform support

Start tracking your expenses with the power of AI! 🚀
