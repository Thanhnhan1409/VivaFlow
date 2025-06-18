import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'io.ionic.starter',
  appName: 'VivaFlow',
  webDir: 'dist',
  plugins: {
    SplashScreen: {
      launchShowDuration: 300,
      launchAutoHide: true,
      androidSplashResourceName: "splash",
      backgroundColor: "#B916F3",
      splashFullScreen: true,
      splashImmersive: true
    }
  },
  server: {
    androidScheme: "http",
    cleartext: true,
    allowNavigation: [
      "http://20.2.65.194:8080/api/*"
    ]
  }
};

export default config;
