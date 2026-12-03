import { type Page, type Locator } from '@playwright/test';

// Page object for the Swag Labs products page (inventory.html):
// it knows HOW to use the page, so tests only say WHAT they want.
export class InventoryPage {
  readonly page: Page;
  readonly title: Locator;
  readonly cartBadge: Locator;

  constructor(page: Page) {
    this.page = page;
    this.title = page.getByText('Products');
    this.cartBadge = page.locator('.shopping_cart_badge');
  }

  // Open the products page (works only when already logged in)
  async goto() {
    await this.page.goto('https://www.saucedemo.com/inventory.html');
  }

  // Click "Add to cart" for one product, e.g. 'sauce-labs-backpack'
  async addToCart(product: string) {
    await this.page.locator(`[data-test="add-to-cart-${product}"]`).click();
  }
}
