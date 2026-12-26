import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.abdullahalhadi.vesto',
  appName: 'VESTO',
  webDir: 'dist',
  backgroundColor: '#6E1423',
  android: {
    backgroundColor: '#6E1423',
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 1200,
      backgroundColor: '#6E1423',
      androidScaleType: 'CENTER_CROP',
      showSpinner: false,
    },
  },
};

export default config;
