const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Ensure assets are resolved from the correct directory
config.resolver.assetExts.push(
  // Add any additional asset extensions if needed
);

module.exports = config;
