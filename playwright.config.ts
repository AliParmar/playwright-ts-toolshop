import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI, // fail CI if test.only is left in
  retries: process.env.CI ? 2 : 1,
  workers: process.env.CI ? 2 : undefined,
  reporter: [['html'], ['allure-playwright']],

  use: {
    baseURL: 'https://practicesoftwaretesting.com',
    headless: !!process.env.CI, // visible locally, hidden in CI
    testIdAttribute: 'data-test', // Toolshop uses data-test
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'on-first-retry', // records on first retry
  },

  projects: [
    { name: 'chrome', use: { ...devices['Desktop Chrome'], channel: 'chrome' } },
    { name: 'edge', use: { ...devices['Desktop Edge'], channel: 'msedge' } },
  ],
});