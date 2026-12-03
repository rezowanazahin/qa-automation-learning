import { test, expect } from '@playwright/test';

test('get one todo from the API', async ({ request }) => {
  // DO: ask the API for todo number 1
  const response = await request.get('https://jsonplaceholder.typicode.com/todos/1');

  // CHECK: the API answered "OK"
  expect(response.status()).toBe(200);

  // CHECK: the answer has the right data
  const todo = await response.json();
  expect(todo.id).toBe(1);
  expect(todo.title).toBe('delectus aut autem');
  expect(todo.completed).toBe(false);
});