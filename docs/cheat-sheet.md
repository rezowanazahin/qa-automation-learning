# Cheat Sheet

Quick reminders for everything learned so far. Forgetting is normal: look things up here.

## Which folder?

| To do this | Be in this folder |
|---|---|
| Run tests (`npx playwright test`) | `qa-automation-learning/playwright` |
| Git (`git add`, `commit`, `push`) | `qa-automation-learning` (main folder) |

```bash
cd "/c/zahin/Ai QA/qa-automation-learning"              # main folder (Git)
cd "/c/zahin/Ai QA/qa-automation-learning/playwright"   # test folder (Playwright)
cd ..                                                   # go up one folder
```

## Run tests

| Command | What it does |
|---|---|
| `npx playwright test --ui` | Opens UI mode (click ▷ to run) |
| `npx playwright test` | Runs all tests, results in the terminal |
| `npx playwright test todo` | Runs only files with "todo" in the name |
| `npx playwright show-report` | Opens the report of the last run |
| `npx playwright test --project=chromium` | Runs in one browser only (faster) |
| `npx playwright test --headed` | Shows the real browsers while running |

8 tests × 3 browsers (chromium, firefox, webkit) = 24 runs. With no `--ui`, tests run **headless** (no window), just like on CI.

## Save to GitHub (daily routine)

Works from **any folder** in the project (even `playwright`):

```bash
git status                      # what changed? (red = changed, not added)
git add -A                      # add ALL changes in the whole project (green = ready)
git commit -m "type: message"   # save a snapshot
git push                        # upload to GitHub → CI runs the tests
```

`git add .` only adds the current folder and below — from `playwright` it misses `PROGRESS.md` (shown as `../PROGRESS.md`). Use `git add -A`.

Before committing, check `git status` lists the files you expect. If one is missing, VS Code may have saved an old copy over it.

Pushed? `git status` says `up to date with 'origin/main'` and `working tree clean`.

| Commit type | Use for |
|---|---|
| `feat` | New tests or features |
| `fix` | Fixing something broken |
| `refactor` | Cleaner code, same behaviour |
| `docs` | Notes, README, progress |

## The tools

| Tool | Role |
|---|---|
| TypeScript (`.ts`) | The **language** the tests are written in |
| VS Code | Where you **write** the code |
| Node.js | **Runs** the code (like a DVD player plays a DVD) |
| npm / npx | npm **installs** packages, npx **runs** them |
| Playwright | Controls the **browser** |
| Git | Saves **snapshots** of the project on your computer |
| GitHub | Stores the project **online** and runs CI |

## Playwright words

| Word | Meaning |
|---|---|
| `page` | The browser tab Playwright gives each test (fresh and empty every time) |
| `await` | Wait for this step to finish before the next one. Put it before every step |
| `async` | Label on a test: "this test has steps to wait for" |
| Locator | How Playwright **finds** something (`getByText`, `getByRole`, `getByPlaceholder`) |
| Action | What it **does** with it (`.click()`, `.fill()`, `.press()`) |
| `expect` | A **check**: `toBeVisible()`, `.not.toBeVisible()` |
| `test.beforeEach` | Setup that runs before every test in the file |
| `toBeChecked()` | Check a checkbox is ticked (`.not.toBeChecked()` = not ticked) |
| `.filter({ hasText: '…' })` | Keep only the matches that contain this text |
| strict mode violation: resolved to 2 elements | The locator found 2 things but must find 1 → make it more specific with `.filter` |
| All tests in a file fail at once | Look for broken code in the file (e.g. lines outside a test) |

## The patterns

```ts
await page.goto('ADDRESS');                                    // open
await page.getByPlaceholder('BOX TEXT').fill('TEXT');           // type
await page.getByPlaceholder('BOX TEXT').press('Enter');         // press a key
await page.getByRole('link', { name: 'NAME' }).click();         // click a link
await page.getByRole('checkbox', { name: 'NAME' }).click();     // click a checkbox
await expect(page.getByText('TEXT')).toBeVisible();             // check: shown
await expect(page.getByText('TEXT')).not.toBeVisible();         // check: hidden

// one row among many: find the row with the text, then the thing inside it
await page.getByRole('listitem').filter({ hasText: 'TEXT' }).getByRole('checkbox').click();
await expect(page.getByRole('listitem').filter({ hasText: 'TEXT' }).getByRole('checkbox')).toBeChecked();
```

Every action = **find something (locator) + do something (action)**.

## API test pattern (no browser)

```ts
test('NAME OF TEST', async ({ request }) => {
  const response = await request.get('ADDRESS');   // 1. ASK the API

  expect(response.status()).toBe(200);             // 2. CHECK it said OK

  const data = await response.json();             // 3. READ the JSON answer
  expect(data.SOMETHING).toBe(EXPECTED);           //    and CHECK a value
});
```

Send new data (POST):

```ts
const response = await request.post('ADDRESS', {
  data: { title: 'buy milk', completed: false },   // what you send
});
expect(response.status()).toBe(201);              // created
```

| Method | Meaning | Success |
|---|---|---|
| GET | Ask for something that exists | 200 |
| POST | Create something new (the API gives it a unique id) | 201 |
| PUT / PATCH | Change something | 200 |
| DELETE | Remove something | 200 or 204 |

| Status | Meaning |
|---|---|
| 2xx 👍 | Success — 200 OK (found), 201 Created |
| 4xx 🙋‍♀️ | Your request was wrong — 400 bad request, 401 not logged in, 403 not allowed, 404 not found |
| 5xx 💥 | The server broke — 500 server error |

In a todo, `completed: false` = not done yet, `true` = done. Whether it **exists** is the status code (200 vs 404).

The practice API (jsonplaceholder.typicode.com) is fake: it answers POST with 201 but doesn't really save. Real APIs do.

## Saved login (sessions)

```ts
test.use({ storageState: '.auth/user.json' });   // every test in the file starts logged in
```

`auth.setup.ts` logs in once and saves the session; the config runs `setup` before the browsers. `.auth/` is secret and stays off GitHub.

## Network mocking (fake API answers)

```ts
await page.route('*/**/api/v1/fruits', async (route) => {   // catch the website's question
  await route.fulfill({ json: [{ name: 'Durian', id: 99 }] }); // answer with fake data
});
await fruitPage.goto();                                        // open AFTER setting the route
```

- `json: []` = an empty list; the fake data only exists in the test's browser
- Send something the real server never sends (Durian), so the check can fail
- `request` = test the API itself · `page` + `route` = test the website with fake data

## QA words

| Word | Meaning |
|---|---|
| Test case | Precondition + steps + expected result, so anyone gets pass or fail |
| Manual testing | A person clicks and checks |
| Automation | Code clicks and checks |
| Smoke test | A few quick tests of the most important features, run first |
| Regression test | Re-testing everything to make sure nothing old broke |
| Flaky test | Passes sometimes, fails sometimes, without any change |
| Test data | The data a test uses. Choose it so each check can fail (one done + one not done) |
| Refactoring | Making code cleaner without changing what it does |
| E2E (end-to-end) test | Tests the whole app the way a user does: open → type → click → check |
| Unit test | Tests one small piece of code on its own |
| CI (Continuous Integration) | A computer runs all the tests automatically on every push |
| CD (Continuous Delivery) | If tests pass, the new version is sent to users automatically |
| GitHub Actions | GitHub's tool for CI. Workflows live in `.github/workflows/` |
| `.ts` file (`todo.spec.ts`) | TypeScript code: **what** to do and check (the tests) |
| `.yml` file (`playwright.yml`) | YAML instructions: **when and how** GitHub runs the tests |

## VS Code tips

| Keys | What it does |
|---|---|
| `Ctrl + S` | Save the file |
| `Ctrl + End` | Jump to the end of the file (and clear any highlight) |
| `Ctrl + A` then `Ctrl + V` | Replace the whole file with what you copied |
| `Ctrl + P` | Open a file by typing its name |
| `` Ctrl + ` `` | Open the terminal |

Careful: pasting while text is highlighted **replaces** the highlighted text.
