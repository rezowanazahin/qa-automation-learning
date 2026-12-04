import { Page } from '@playwright/test';

export class FruitPage {
  constructor(private page: Page) {}

  // OPEN the fruit website
  async goto() {
    await this.page.goto('https://demo.playwright.dev/api-mocking');
  }

  // FIND a fruit on the page by its name
  fruit(name: string) {
    return this.page.getByText(name);
  }
}