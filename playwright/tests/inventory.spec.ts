import { test, expect } from '@playwright/test';
import { InventoryPage } from '../pages/inventory-page';

// Every test in this file starts ALREADY LOGGED IN, using the saved session
test.use({ storageState: '.auth/user.json' });

let inventoryPage: InventoryPage;

// Runs before EVERY test: create the page object and open the products page
test.beforeEach(async ({ page }) => {
  inventoryPage = new InventoryPage(page);
  await inventoryPage.goto();
});

test('logged-in user goes straight to the products page', async () => {
  await expect(inventoryPage.title).toBeVisible();
});

test('add a backpack to the cart', { tag: '@smoke' }, async () => {
  await inventoryPage.addToCart('sauce-labs-backpack');

  await expect(inventoryPage.cartBadge).toHaveText('1');
});

