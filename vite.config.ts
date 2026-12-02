import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Production site: https://aarnafoundationindia.org
export default defineConfig({
  plugins: [react()],
  base: '/',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    sourcemap: false,
  },
})
