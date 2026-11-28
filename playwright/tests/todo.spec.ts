import { test, expect } from '@playwright/test';

test('add a new todo', async ({ page }) => {
  // OPEN: go to the Todo app
  await page.goto('https://demo.playwright.dev/todomvc');

  // DO: type "buy milk" in the box and press Enter
  await page.getByPlaceholder('What needs to be done?').fill('buy milk');
  await page.getByPlaceholder('What needs to be done?').press('Enter');

  // CHECK: "buy milk" is in the list
  await expect(page.getByText('buy milk')).toBeVisible();
  await expect(page.getByText('1 item left')).toBeVisible();
});

test('tick a todo', async ({ page }) => {
  // OPEN
  await page.goto('https://demo.playwright.dev/todomvc');

  // DO: add "buy milk"
  await page.getByPlaceholder('What needs to be done?').fill('buy milk');
  await page.getByPlaceholder('What needs to be done?').press('Enter');

  // DO: find the circle and click it
  await page.getByRole('checkbox', { name: 'Toggle Todo' }).click();

  // CHECK
  await expect(page.getByText('0 items left')).toBeVisible();
  await expect(page.getByText('Clear completed')).toBeVisible();
});