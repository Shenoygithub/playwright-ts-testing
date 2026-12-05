import { type Page, type Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  readonly username: Locator;
  readonly password: Locator;
  readonly loginButton: Locator;

  constructor(page: Page) {
    super(page);

    this.username = page.getByPlaceholder('Username');
    this.password = page.getByPlaceholder('Password');
    this.loginButton = page.getByRole('button', { name: 'Login' });
  }

  async login(user: string, pass: string) {
  await this.username.fill(user);
  await this.password.fill(pass);
  await this.loginButton.click();
}

async expectError(message: string) {
  await expect(this.page.getByText(message)).toBeVisible();
}
}