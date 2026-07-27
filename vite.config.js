import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base: './' est indispensable pour que l'app fonctionne correctement
// une fois embarquée dans l'APK Capacitor (chemins relatifs)
export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    outDir: 'dist',
  },
});
