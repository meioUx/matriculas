import { defineConfig } from 'vite';
import { resolve } from 'node:path';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        polo: resolve(__dirname, 'polo-de-ferias.html'),
      },
    },
  },
});
