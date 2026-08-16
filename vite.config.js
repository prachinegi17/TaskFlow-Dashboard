import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Standard Vite config using the official React plugin (Fast Refresh, JSX transform).
export default defineConfig({
  plugins: [react()],
});
