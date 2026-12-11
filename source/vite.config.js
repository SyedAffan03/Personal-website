import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Chrome blocks module scripts and font files on file:// pages. A plain deferred
// script and inlined fonts let index.html open by double-click as well as online.
const openFromDisk = {
  name: 'open-from-disk',
  enforce: 'post',
  transformIndexHtml: (html) => html.replace('type="module" crossorigin', 'defer').replaceAll(' crossorigin', ''),
};

export default defineConfig({
  base: './',
  plugins: [react(), openFromDisk],
  build: {
    assetsInlineLimit: (file) => /\.woff2?$/.test(file) || undefined,
    rollupOptions: { output: { format: 'iife' } },
  },
});
