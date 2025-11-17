import { defineConfig, devices } from '@playwright/test';

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,

  // ✅ Reporter Section (Merged as requested)
  reporter: [
    ['line'],               // Terminal logs
    ['allure-playwright'],  // Allure reporting
  ],

  use: {
    screenshot: 'only-on-failure',   // Added from your snippet
    trace: 'retain-on-failure',      // Updated to match your snippet
    video: 'retain-on-failure'       // Added from your snippet
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    }
  ]
});
