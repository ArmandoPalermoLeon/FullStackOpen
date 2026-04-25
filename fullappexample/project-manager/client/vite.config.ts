import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    // proxies /api/* to the Express server in dev — no CORS config needed
    proxy: {
      '/api': 'http://localhost:3000',
    },
  },
});
