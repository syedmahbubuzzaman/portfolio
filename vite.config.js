import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// Served from https://syedmahbubuzzaman.github.io/portfolio/
export default defineConfig(({ isPreview }) => ({
  base: '/portfolio/',
  plugins: [react()],
  // Preview serves the prerendered files like GitHub Pages; dev falls back to
  // index.html so nested routes work while editing.
  appType: isPreview ? 'mpa' : 'spa',
  build: {
    outDir: 'build',
  },
  test: {
    environment: 'jsdom',
    include: ['src/test/**/*.test.{js,jsx}'],
  },
}));
