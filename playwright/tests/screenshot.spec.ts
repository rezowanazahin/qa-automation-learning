import { test, expect } from '@playwright/test';
import { TodoPage } from '../pages/todo-page';

test('todo page looks right with one todo', async ({ page, browserName }) => {
  // photos are saved only for Chromium on this computer
  test.skip(browserName !== 'chromium', 'photo saved for Chromium only');
  test.skip(!!process.env.CI, 'photo saved on Windows, GitHub uses Linux');

  // OPEN and ADD a todo
  const todoPage = new TodoPage(page);
  await todoPage.goto();
  await todoPage.addTodo('buy milk');

  // CHECK: compare with the saved photo
  await expect(page).toHaveScreenshot('todo-one-item.png');
});

