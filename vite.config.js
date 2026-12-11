import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vite config for Vercel. Output goes to /dist (Vercel's default for Vite).
export default defineConfig({
  plugins: [react()],
  base: '/',
  build: {
    outDir: 'dist',
    assetsInlineLimit: 0,
  },
});
