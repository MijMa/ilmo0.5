import { defineConfig, devices } from '@playwright/test';

// End-to-end tests. "setup" logs in once and saves the session, the other tests run after it.
// They share one database, so each test creates its own event (see helpers/fixtures.ts).
export default defineConfig({
  testDir: './src/tests&data/tests',
  fullyParallel: true, // also splits the tests inside one file between the workers
  use: {
    baseURL: process.env.VITE_FRONTEND_URL ?? 'http://localhost:5173',
    trace: 'retain-on-failure',
  },
  projects: [
    {
      name: 'setup',
      testMatch: '**/*.setup.ts',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'firefox',
      dependencies: ['setup'],
      use: { ...devices['Desktop Firefox'] },
    },
  ],
});
