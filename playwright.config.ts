import { defineConfig, devices } from '@playwright/test';
import 'dotenv/config';

const BASE_URL = process.env.BASE_URL ?? 'https://www.saucedemo.com';
const REQRES_BASE_URL = process.env.REQRES_BASE_URL ?? 'https://reqres.in/api/';
const REQRES_API_KEY = process.env.REQRES_API_KEY;

export default defineConfig({
  testDir: './automation',
  outputDir: 'evidence/test-results',

  // Parallel execution + one retry locally (two on CI) to separate real defects from flaky runs.
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 1,
  workers: process.env.CI ? 2 : undefined,

  timeout: 30_000,
  expect: { timeout: 5_000 },

  reporter: [
    ['list'],
    ['html', { outputFolder: 'evidence/reports/playwright-html-report', open: 'never' }],
    ['json', { outputFile: 'evidence/reports/playwright-report.json' }],
  ],

  use: {
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },

  projects: [
    { name: 'ui-chromium', testDir: './automation/ui-tests', use: { ...devices['Desktop Chrome'], baseURL: BASE_URL } },
    { name: 'ui-firefox', testDir: './automation/ui-tests', use: { ...devices['Desktop Firefox'], baseURL: BASE_URL } },
    { name: 'ui-webkit', testDir: './automation/ui-tests', use: { ...devices['Desktop Safari'], baseURL: BASE_URL } },
    {
      name: 'api',
      testDir: './automation/api-tests',
      use: {
        baseURL: REQRES_BASE_URL,
        // The key comes from .env and is never written into the repository.
        extraHTTPHeaders: REQRES_API_KEY ? { 'x-api-key': REQRES_API_KEY } : {},
      },
    },
  ],
});
