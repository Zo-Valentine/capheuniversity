import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@caphe/api-client':    path.resolve(__dirname, '../../packages/api-client/src'),
      '@caphe/design-system': path.resolve(__dirname, '../../packages/design-system'),
    },
  },
});
