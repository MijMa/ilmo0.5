import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from "path";
import { visualizer } from "rollup-plugin-visualizer";

// https://vite.dev/config/
export default defineConfig({
  server: {
    fs: { allow: [__dirname] },
    hmr: true,
    host: true, //Makes vite listen to all addresses (0.0.0.0) only for dev
  },
  build: {
    target: "es2022",
    rollupOptions: { plugins: [ visualizer({ open: true, filename: "stats.html", gzipSize: true, brotliSize: true, }), ], },
  },
  plugins: [
    react(),
  ],
  resolve: {
    alias: {
      src: path.resolve(__dirname, "src"),
      public: path.resolve(__dirname, "public"),
      assets: path.resolve(__dirname, "assets"),
    },
  },
})
