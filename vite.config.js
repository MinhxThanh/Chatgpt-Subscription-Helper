import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';
import cssInjectedByJsPlugin from 'vite-plugin-css-injected-by-js';

export default defineConfig({
  plugins: [
    react(),
    cssInjectedByJsPlugin(),
  ],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: resolve(__dirname, 'src/content.jsx'),
      output: {
        format: 'iife',
        entryFileNames: 'content.js',
        assetFileNames: '[name].[ext]',
      },
    },
    minify: 'terser',
    terserOptions: {
      mangle: true,
      compress: {
        drop_console: true,
      },
    },
  },
  define: {
    'process.env.NODE_ENV': '"production"',
  },
});
