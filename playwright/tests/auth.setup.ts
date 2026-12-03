import { test as setup, expect } from '@playwright/test';
import { LoginPage } from '../pages/login-page';

// Where the logged-in session is saved (ignored by Git: it holds a login cookie)
const authFile = '.auth/user.json';

// Runs ONCE before all tests: log in and save the session
setup('log in once and save the session', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');
  await expect(page).toHaveURL(/inventory/);

  // Save the cookies and storage of this logged-in browser to a file
  await page.context().storageState({ path: authFile });
});
