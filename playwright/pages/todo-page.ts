import { type Page, type Locator } from '@playwright/test';

// Page object for the TodoMVC app: it knows HOW to use the page,
// so tests only say WHAT they want to do.
export class TodoPage {
  readonly page: Page;
  readonly newTodoInput: Locator;

  constructor(page: Page) {
    this.page = page;
    this.newTodoInput = page.getByPlaceholder('What needs to be done?');
  }

  // Open the Todo app
  async goto() {
    await this.page.goto('https://demo.playwright.dev/todomvc');
  }

  // Type a todo and press Enter
  async addTodo(text: string) {
    await this.newTodoInput.fill(text);
    await this.newTodoInput.press('Enter');
  }

  // The row (list item) that contains this text
  todoItem(text: string): Locator {
    return this.page.getByRole('listitem').filter({ hasText: text });
  }

  // Tick or untick the circle next to this todo
  async toggleTodo(text: string) {
    await this.todoItem(text).getByRole('checkbox').click();
  }

  // Click a filter at the bottom: All, Active or Completed
  async filterBy(name: 'All' | 'Active' | 'Completed') {
    await this.page.getByRole('link', { name }).click();
  }
}
