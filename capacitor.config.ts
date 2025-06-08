import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'io.ionic.starter',
  appName: 'VivaFlow',
  webDir: 'dist',

  server: {
    androidScheme: "http",
    cleartext: true,
    allowNavigation: [
      "http://20.2.65.194:8080/api/*"
    ]
  }
};

export default config;
