import { test, expect } from '../../../fixtures/pages.fixture';

test('shows an error for an unknown user', async ({ signinPage }) => {
  await signinPage.goto();
  await signinPage.signIn('nobody@example.com', 'wrong-password');
  await expect(signinPage.errorMessage()).toBeVisible();
});