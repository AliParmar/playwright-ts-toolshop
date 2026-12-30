import { test as base } from '@playwright/test';
import { SigninPage } from '../pages/SigninPage';
import { RegisterPage } from '../pages/RegisterPage';

type Pages = { signinPage: SigninPage; registerPage: RegisterPage };

export const test = base.extend<Pages>({
  signinPage: async ({ page }, use) => use(new SigninPage(page)),
  registerPage: async ({ page }, use) => use(new RegisterPage(page)),
});

export { expect } from '@playwright/test';