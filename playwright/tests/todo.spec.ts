import { test, expect } from '@playwright/test';
import { TodoPage } from '../pages/todo-page';

let todoPage: TodoPage;

// Runs before EVERY test: create the page object and open the Todo app
test.beforeEach(async ({ page }) => {
  todoPage = new TodoPage(page);
  await todoPage.goto();
});

test('add a new todo', async ({ page }) => {
  await todoPage.addTodo('buy milk');

  await expect(page.getByText('buy milk')).toBeVisible();
  await expect(page.getByText('1 item left')).toBeVisible();
});

test('tick a todo', async ({ page }) => {
  await todoPage.addTodo('buy milk');
  await todoPage.toggleTodo('buy milk');

  await expect(page.getByText('0 items left')).toBeVisible();
  await expect(page.getByText('Clear completed')).toBeVisible();
});

test('Completed filter shows only done todos', async ({ page }) => {
  await todoPage.addTodo('buy milk');
  await todoPage.toggleTodo('buy milk');
  await todoPage.addTodo('buy bread');

  await todoPage.filterBy('Completed');

  await expect(page.getByText('buy milk')).toBeVisible();
  await expect(page.getByText('buy bread')).not.toBeVisible();
});

test('Active filter shows only todos not done', async ({ page }) => {
  await todoPage.addTodo('buy milk');
  await todoPage.toggleTodo('buy milk');
  await todoPage.addTodo('buy bread');

  await todoPage.filterBy('Active');

  await expect(page.getByText('buy bread')).toBeVisible();
  await expect(page.getByText('buy milk')).not.toBeVisible();
});

test('tick only buy bread when there are two todos', async ({ page }) => {
  await todoPage.addTodo('buy milk');
  await todoPage.addTodo('buy bread');

  await todoPage.toggleTodo('buy bread');

  await expect(page.getByText('1 item left')).toBeVisible();
  await expect(todoPage.todoItem('buy bread').getByRole('checkbox')).toBeChecked();
  await expect(todoPage.todoItem('buy milk').getByRole('checkbox')).not.toBeChecked();
});

test('All filter shows every todo', async ({ page }) => {
  // SET UP: buy milk (done) and buy bread (not done)
  await todoPage.addTodo('buy milk');
  await todoPage.toggleTodo('buy milk');
  await todoPage.addTodo('buy bread');

  // DO: click the All filter
  await todoPage.filterBy('All');

  // CHECK: both todos are shown
  await expect(page.getByText('buy milk')).toBeVisible();
  await expect(page.getByText('buy bread')).toBeVisible();
});
