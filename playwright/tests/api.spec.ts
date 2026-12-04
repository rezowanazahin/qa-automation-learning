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

test('get todo number 2 from the API(the test makes sure the API returns the right item with the right data.)', async ({ request }) => {
  const response = await request.get('https://jsonplaceholder.typicode.com/todos/2');   // ⬅️ todo 2

  expect(response.status()).toBe(200);                                                  // ⬅️ 200 = found it

  const todo = await response.json();
  expect(todo.id).toBe(2);                                                              // ⬅️ id from the browser
  expect(todo.title).toBe('quis ut nam facilis et officia qui');                        // ⬅️ title from the browser
});


test('create a new todo with the API', async ({ request }) => {
  // DO: SEND a new todo to the API
  const response = await request.post('https://jsonplaceholder.typicode.com/todos', {
    data: { title: 'buy milk', completed: false, userId: 1 },
  });

  // CHECK: the API said "Created"
  expect(response.status()).toBe(201);

  // CHECK: the API sends back the todo we created
  const todo = await response.json();
  expect(todo.title).toBe('buy milk');
  expect(todo.completed).toBe(false);
});

test('asking for a todo that does not exist returns 404', async ({ request }) => {
  const response = await request.get('https://jsonplaceholder.typicode.com/todos/9999');
  expect(response.status()).toBe(404);
});