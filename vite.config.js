import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Base tương đối để chạy được cả trên GitHub Pages lẫn bên trong Android WebView (Capacitor).
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  build: {
    outDir: 'dist',
    target: 'es2020',
    assetsInlineLimit: 4096,
  },
  server: { host: true, port: 5173 },
});
