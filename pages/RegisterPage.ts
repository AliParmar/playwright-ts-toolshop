import { type Page } from '@playwright/test';
import { type NewUser } from '../data/userFactory';

export class RegisterPage {
  constructor(private readonly page: Page) {}

  readonly registerButton = () => this.page.getByTestId('register-submit');
  readonly formError = () => this.page.getByTestId('register-error');
  readonly fieldError = (field: string) => this.page.getByTestId(`${field}-error`);

  async goto() {
    await this.page.goto('/auth/register');
  }

  async register(user: NewUser) {
    const fill = (id: string, value: string) => this.page.getByTestId(id).fill(value);

    await fill('first-name', user.firstName);
    await fill('last-name', user.lastName);
    await fill('dob', user.dob);
    await this.page.getByTestId('country').selectOption(user.country);
    await fill('postal_code', user.postalCode);
    await fill('house_number', user.houseNumber);
    await fill('street', user.street);
    await fill('city', user.city);
    await fill('state', user.state);
    await fill('phone', user.phone);
    await fill('email', user.email);
    await fill('password', user.password);
    await this.registerButton().click();
  }
}