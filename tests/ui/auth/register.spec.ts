import { test, expect } from '../../../fixtures/pages.fixture';
import { createUser, ELIGIBLE_AGES, INELIGIBLE_AGES } from '../../../data/userFactory';

for (const age of ELIGIBLE_AGES) {
  test(`registers a customer aged ${age}`, async ({ page, registerPage }) => {
    await registerPage.goto();
    await registerPage.register(createUser(age));
    await expect(page).toHaveURL(/auth\/login/);
  });
}

for (const age of INELIGIBLE_AGES) {
  test(`rejects a customer aged ${age}`, async ({ page, registerPage }) => {
    test.fail(age === 76, 'Known bug: site accepts age 76 (maximum is 75)');

    await registerPage.goto();
    await registerPage.register(createUser(age));
    await expect(registerPage.formError().or(registerPage.fieldError('dob'))).toBeVisible();
    await expect(page).toHaveURL(/auth\/register/);
  });
}