import { defineConfig } from 'vitest/config';
import { loadEnv } from 'vite';

export default defineConfig(({ mode }) => ({
  test: {
    // '' as the prefix loads ALL vars, not just VITE_*
    env: loadEnv(mode, process.cwd(), ''),
    // run test files one at a time, they share the same database
    fileParallelism: false,
  },
}));