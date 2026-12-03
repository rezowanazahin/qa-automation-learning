import { type Page, type Locator } from '@playwright/test';

// Page object for the Swag Labs login page (saucedemo.com):
// it knows HOW to log in, so tests only say WHO logs in.
export class LoginPage {
  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = page.getByPlaceholder('Username');
    this.passwordInput = page.getByPlaceholder('Password');
    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.errorMessage = page.locator('[data-test="error"]');
  }

  // Open the login page
  async goto() {
    await this.page.goto('https://www.saucedemo.com/');
  }

  // Type a username and password, then click Login
  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}
