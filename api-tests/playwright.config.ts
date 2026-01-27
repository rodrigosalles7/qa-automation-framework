import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

const getBaseUrl = (): string => {
  const env = process.env.ENV || 'prod';
  const urls: Record<string, string | undefined> = {
    dev: process.env.BASE_URL_DEV,
    hml: process.env.BASE_URL_HML,
    prod: process.env.BASE_URL_PROD
  };
  return urls[env] || 'https://fakestoreapi.com';
};

export default defineConfig({
  testDir: './tests',
  timeout: Number(process.env.TIMEOUT) || 120_000,
  workers: 1,
  fullyParallel: false,
  globalSetup: require.resolve('./global-setup'),

  reporter: [
    ['list'],
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
    ['line']
  ],

  use: {
    baseURL: getBaseUrl(),
    extraHTTPHeaders: {
      'Accept': 'application/json',
      'Content-Type': 'application/json',
    },
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});