import { defineConfig, devices } from '@playwright/test';

/**
 * Smoke tests for the public site (e2e/). They run against a site that is already up: the dev server
 * (`npm run dev`), `vite preview`, or the Docker stack. Set E2E_BASE_URL to point elsewhere.
 * Run: `npm run test:e2e -w client` (first time: `npx playwright install chromium`).
 */
export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  retries: process.env.CI ? 1 : 0,
  reporter: [['list']],
  use: {
    baseURL: process.env.E2E_BASE_URL ?? 'http://localhost:5173',
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
});
