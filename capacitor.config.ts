import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.fuegolibre.battleroyale',
  appName: 'Fuego Libre',
  webDir: 'dist',
  backgroundColor: '#0b1220',
  android: {
    backgroundColor: '#0b1220',
    allowMixedContent: false,
  },
};

export default config;
