import { resolve } from 'node:path';

import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react()],
  build: {
    copyPublicDir: false,
    emptyOutDir: true,
    lib: {
      entry: {
        index: resolve(import.meta.dirname, 'src/index.ts'),
      },
      formats: ['es'],
    },
    minify: false,
    rollupOptions: {
      external: [
        '@chayns-ui/core',
        '@chayns-ui/tokens',
        'react',
        'react/jsx-runtime',
        '@tiptap/core',
        '@tiptap/extension-underline',
        '@tiptap/markdown',
        '@tiptap/react',
        '@tiptap/starter-kit',
        '@tiptap/extension-highlight',
        '@tiptap/extension-image',
        '@tiptap/extension-subscript',
        '@tiptap/extension-superscript',
        '@tiptap/extension-table',
        '@tiptap/extension-text-align',
        '@tiptap/extension-text-style',
        '@tiptap/pm',
        /^@tiptap\/pm\//,
      ],
      output: {
        entryFileNames: '[name].js',
        preserveModules: true,
        preserveModulesRoot: 'src',
      },
    },
    sourcemap: true,
    target: ['chrome111', 'edge111', 'firefox114', 'safari16.4'],
  },
});
