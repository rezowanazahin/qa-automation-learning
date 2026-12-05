import { test, expect } from '@playwright/test';
import { FruitPage } from '../pages/fruit-page';

test('page shows our fake fruit instead of the real ones', async ({ page }) => {
  const fruitPage = new FruitPage(page);

  // MOCK: stop the real API and send our own fake list
  await page.route('*/**/api/v1/fruits', async (route) => {
    await route.fulfill({ json: [{ name: 'Durian', id: 99 }] });
  });

  // OPEN the website (it will get our fake list)
  await fruitPage.goto();

  // CHECK: our fake fruit is there, the real ones are gone
  await expect(fruitPage.fruit('Durian')).toBeVisible();
  await expect(fruitPage.fruit('Tomato')).not.toBeVisible();
});

test('page shows no fruits when the list is empty', async ({ page }) => {
  const fruitPage = new FruitPage(page);

  // MOCK: send an EMPTY list
  await page.route('*/**/api/v1/fruits', async (route) => {
    await route.fulfill({ json: [] });
  });

  // OPEN the website
  await fruitPage.goto();

  // CHECK: the real fruits are NOT shown
  await expect(fruitPage.fruit('Tomato')).not.toBeVisible();
  await expect(fruitPage.fruit('Banana')).not.toBeVisible();
});