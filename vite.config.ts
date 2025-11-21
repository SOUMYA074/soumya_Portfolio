import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  base: "/soumya_Portfolio/",
  plugins: [react()],
  define: {
    // Helps compatibility if process.env is used elsewhere
    'process.env': {} 
  }
});