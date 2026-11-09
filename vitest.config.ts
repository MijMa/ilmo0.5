import { defineConfig } from 'vitest/config';
import { loadEnv } from 'vite';

export default defineConfig(({ mode }) => ({
  test: {
    // '' as the prefix loads ALL vars, not just VITE_*
    env: loadEnv(mode, process.cwd(), ''),
  },
}));