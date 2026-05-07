import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import type { Plugin } from 'vite';

function safePublicCopy(): Plugin {
  return {
    name: 'safe-public-copy',
    apply: 'build',
    closeBundle() {
      const publicDir = path.resolve(__dirname, 'public');
      const distDir = path.resolve(__dirname, 'dist');
      if (!fs.existsSync(publicDir)) return;
      const entries = fs.readdirSync(publicDir);
      for (const entry of entries) {
        if (entry.includes(' ')) continue;
        const src = path.join(publicDir, entry);
        const dest = path.join(distDir, entry);
        try {
          fs.copyFileSync(src, dest);
        } catch {
          // skip unreadable files
        }
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), safePublicCopy()],
  publicDir: false,
  optimizeDeps: {
    exclude: ['lucide-react'],
    include: ['jspdf', 'html2canvas'],
  },
  build: {
    copyPublicDir: false,
  },
});

