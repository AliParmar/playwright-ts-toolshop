import { test, expect } from '@playwright/test';

test('home page loads', { tag: '@smoke' }, async ({ page }) => {
  await page.goto('/'); // uses baseURL from the config
  await expect(page).toHaveTitle(/Practice Software Testing/);
});
