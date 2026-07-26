import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    assetsInlineLimit: 0, // Prevent video from being inlined
    rollupOptions: {
      output: {
        assetFileNames: (assetInfo) => {
          // Keep videos in assets/videos folder during build
          if (assetInfo.name?.match(/\.(mp4|webm)$/)) {
            return 'assets/videos/[name]-[hash][extname]';
          }
          return 'assets/[name]-[hash][extname]';
        },
      },
    },
  },
});
