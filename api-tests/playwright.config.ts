import { defineConfig, devices } from '@playwright/test';
import { ENV_CONFIG } from './config/env.config';

export default defineConfig({
  testDir: ENV_CONFIG.test.testDir,
  timeout: ENV_CONFIG.timeout,
  workers: ENV_CONFIG.test.workers,
  retries: ENV_CONFIG.test.retries,
  fullyParallel: ENV_CONFIG.test.fullyParallel,
  globalSetup: require.resolve(ENV_CONFIG.test.globalSetupPath),

  reporter: [
    ['list'],
    ['html', {
      outputFolder: ENV_CONFIG.report.htmlFolder,
      open: ENV_CONFIG.report.htmlOpen
    }],
    ['line']
  ],

  use: {
    baseURL: ENV_CONFIG.baseURL,
    extraHTTPHeaders: {
      'Accept': ENV_CONFIG.headers.accept,
      'Content-Type': ENV_CONFIG.headers.contentType,
    },
    trace: ENV_CONFIG.test.traceMode,
    screenshot: ENV_CONFIG.test.screenshotMode,
  },

  projects: [
    {
      name: ENV_CONFIG.browser.name,
      use: {
        ...devices[
        ENV_CONFIG.browser.name === 'chromium' ? 'Desktop Chrome' :
          ENV_CONFIG.browser.name === 'firefox' ? 'Desktop Firefox' :
            'Desktop Safari'
        ]
      },
    },
  ],
});