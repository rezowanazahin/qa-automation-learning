import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login-page';

let loginPage: LoginPage;

// Runs before EVERY test: open the login page
test.beforeEach(async ({ page }) => {
  loginPage = new LoginPage(page);
  await loginPage.goto();
});

test('valid user can log in', { tag: '@smoke' }, async ({ page }) => {
  await loginPage.login('standard_user', 'secret_sauce');

  await expect(page).toHaveURL(/inventory/);
  await expect(page.getByText('Products')).toBeVisible();
});

test('wrong password shows an error', async ({ page }) => {
  await loginPage.login('standard_user', 'abc123');

  await expect(loginPage.errorMessage).toContainText('Username and password do not match');
  await expect(page).not.toHaveURL(/inventory/);
});

test('locked user cannot log in', async () => {
  await loginPage.login('locked_out_user', 'secret_sauce');

  await expect(loginPage.errorMessage).toContainText('Sorry, this user has been locked out');
});


test('empty username shows an error', async () => {
  await loginPage.login('', 'secret_sauce');

  await expect(loginPage.errorMessage).toContainText('Username is required');
});