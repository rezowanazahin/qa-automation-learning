import { test, expect } from '@playwright/test';

// Runs before EVERY test: open the Todo app
test.beforeEach(async ({ page }) => {
  await page.goto('https://demo.playwright.dev/todomvc');
});

test('add a new todo', async ({ page }) => {
  // DO: type "buy milk" in the box and press Enter
  await page.getByPlaceholder('What needs to be done?').fill('buy milk');
  await page.getByPlaceholder('What needs to be done?').press('Enter');

  // CHECK: "buy milk" is in the list
  await expect(page.getByText('buy milk')).toBeVisible();
  await expect(page.getByText('1 item left')).toBeVisible();
});

test('tick a todo', async ({ page }) => {
  // DO: add "buy milk"
  await page.getByPlaceholder('What needs to be done?').fill('buy milk');
  await page.getByPlaceholder('What needs to be done?').press('Enter');

  // DO: find the circle and click it
  await page.getByRole('checkbox', { name: 'Toggle Todo' }).click();

  // CHECK
  await expect(page.getByText('0 items left')).toBeVisible();
  await expect(page.getByText('Clear completed')).toBeVisible();
});

test('Completed filter shows only done todos', async ({ page }) => {
  // SET UP: add "buy milk" and tick it (done)
  await page.getByPlaceholder('What needs to be done?').fill('buy milk');
  await page.getByPlaceholder('What needs to be done?').press('Enter');
  await page.getByRole('checkbox', { name: 'Toggle Todo' }).click();

  // SET UP: add "buy bread" (not done)
  await page.getByPlaceholder('What needs to be done?').fill('buy bread');
  await page.getByPlaceholder('What needs to be done?').press('Enter');

  // DO: click the Completed filter
  await page.getByRole('link', { name: 'Completed' }).click();

  // CHECK: buy milk is shown, buy bread is not
  await expect(page.getByText('buy milk')).toBeVisible();
  await expect(page.getByText('buy bread')).not.toBeVisible();
});

test('Active filter shows only todos not done', async ({ page }) => {
  // SET UP: add "buy milk" and tick it (done)
  await page.getByPlaceholder('What needs to be done?').fill('buy milk');
  await page.getByPlaceholder('What needs to be done?').press('Enter');
  await page.getByRole('checkbox', { name: 'Toggle Todo' }).click();

  // SET UP: add "buy bread" (not done)
  await page.getByPlaceholder('What needs to be done?').fill('buy bread');
  await page.getByPlaceholder('What needs to be done?').press('Enter');

  // DO: click the Active filter
  await page.getByRole('link', { name: 'Active' }).click();

  // CHECK: buy bread is shown, buy milk is not
  await expect(page.getByText('buy bread')).toBeVisible();
  await expect(page.getByText('buy milk')).not.toBeVisible();
});


test('tick only buy bread when there are two todos', async ({ page }) => {
  // SET UP: add two todos (neither is done)
  await page.getByPlaceholder('What needs to be done?').fill('buy milk');
  await page.getByPlaceholder('What needs to be done?').press('Enter');
  await page.getByPlaceholder('What needs to be done?').fill('buy bread');
  await page.getByPlaceholder('What needs to be done?').press('Enter');

  // DO: tick a circle... but which one?
  await page.getByRole('listitem').filter({ hasText: 'buy bread' }).getByRole('checkbox', { name: 'Toggle Todo' }).click();
  // CHECK
  await expect(page.getByText('1 item left')).toBeVisible();

    await expect(page.getByRole('listitem').filter({ hasText: 'buy bread' }).getByRole('checkbox')).toBeChecked();
  await expect(page.getByRole('listitem').filter({ hasText: 'buy milk' }).getByRole('checkbox')).not.toBeChecked();
});

