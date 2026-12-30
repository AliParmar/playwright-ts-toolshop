import { Page } from '@playwright/test';

export class SigninPage {
  constructor(private readonly page: Page) {}

  readonly emailInput = () => this.page.getByLabel('Email address');
  readonly passwordInput = () => this.page.getByTestId('password');
  readonly loginButton = () => this.page.getByRole('button', { name: 'Login', exact: true });
  readonly registerLink = () => this.page.getByTestId('register-link');
  readonly errorMessage = () => this.page.getByTestId('login-error');

  async goto() {
    await this.page.goto('/auth/login');
  }

  async signIn(email: string, password: string) {
    await this.emailInput().fill(email);
    await this.passwordInput().fill(password);
    await this.loginButton().click();
  }
}