import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Builds to build/ like Create React App did.
export default defineConfig({
  plugins: [react()],
  build: { outDir: 'build' },
});
