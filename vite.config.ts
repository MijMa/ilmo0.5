import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  server: {
    fs: { allow: ['/app'] },
    hmr: true,
    host: true //Makes vite listen to all addresses (0.0.0.0) only for dev
  },
  plugins: [react()],
  resolve: {
    alias: {
      "src": "/src",
      "public": "/public",
      "assets": "/assets"
    },
  },
})
