import { ExpoConfig, ConfigContext } from 'expo/config';
import { config } from 'dotenv';

// Load environment variables
config();

// Debug: Log environment variables
console.log('🔧 App Config Environment Variables:', {
  SUPABASE_URL: process.env.SUPABASE_URL ? '✅ Found' : '❌ Missing',
  SUPABASE_ANON_KEY: process.env.SUPABASE_ANON_KEY ? '✅ Found' : '❌ Missing',
  OPENAI_API_KEY: process.env.OPENAI_API_KEY ? '✅ Found' : '❌ Missing',
});

export default ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: 'Voice-Based Expense Tracker',
  slug: 'voice-expense-tracker',
  version: '2.0.0',
  orientation: 'portrait',
  icon: './assets/icon.png',
  userInterfaceStyle: 'automatic',
  splash: {
    image: './assets/splash.png',
    resizeMode: 'contain',
    backgroundColor: '#10B981'
  },
  assetBundlePatterns: [
    '**/*'
  ],
  ios: {
    supportsTablet: true,
    bundleIdentifier: 'com.voispend.expensetracker',
    buildNumber: '2.0.0',
    infoPlist: {
      NSCameraUsageDescription: 'This app uses the camera to scan receipts for expense tracking.',
      NSMicrophoneUsageDescription: 'This app uses the microphone to record voice notes for expense tracking.',
      NSPhotoLibraryUsageDescription: 'This app accesses your photo library to select receipt images.',
      NSFaceIDUsageDescription: 'This app uses Face ID for secure authentication.',
      ITSAppUsesNonExemptEncryption: false
    }
  },
  android: {
    adaptiveIcon: {
      foregroundImage: './assets/adaptive-icon.png',
      backgroundColor: '#10B981'
    },
    package: 'com.voispend.expensetracker',
    versionCode: 200,
    permissions: [
      'android.permission.CAMERA',
      'android.permission.RECORD_AUDIO',
      'android.permission.READ_EXTERNAL_STORAGE',
      'android.permission.WRITE_EXTERNAL_STORAGE',
      'android.permission.INTERNET',
      'android.permission.ACCESS_NETWORK_STATE'
    ]
  },
  web: {
    favicon: './assets/favicon.png',
    bundler: 'metro',
    output: 'static',
    build: {
      babel: {
        include: ['@expo/vector-icons']
      }
    }
  },
  plugins: [
    'expo-router',
    'expo-font',
    [
      'expo-image-picker',
      {
        photosPermission: 'Allow Voice-Based Expense Tracker to access your photo library to select receipt images.',
        cameraPermission: 'Allow Voice-Based Expense Tracker to access your camera to scan receipts.'
      }
    ]
  ],
  extra: {
    // Environment variables - no hardcoded secrets
    SUPABASE_URL: process.env.SUPABASE_URL,
    SUPABASE_ANON_KEY: process.env.SUPABASE_ANON_KEY,
    OPENAI_API_KEY: process.env.OPENAI_API_KEY,
    
    // Development overrides (for local testing)
    ...(process.env.NODE_ENV === 'development' && {
      EXPO_PUBLIC_SUPABASE_URL: process.env.EXPO_PUBLIC_SUPABASE_URL,
      EXPO_PUBLIC_SUPABASE_ANON_KEY: process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY,
      EXPO_PUBLIC_OPENAI_API_KEY: process.env.EXPO_PUBLIC_OPENAI_API_KEY,
    }),
    
    // Build configuration
    eas: {
      projectId: 'a62024ea-6f6b-4c4e-8779-ce8d1e37fb18'
    }
  },
  experiments: {
    typedRoutes: true,
    tsconfigPaths: true
  }
});


