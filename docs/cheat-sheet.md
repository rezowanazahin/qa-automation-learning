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

## Save to GitHub (daily routine)

```bash
cd "/c/zahin/Ai QA/qa-automation-learning"
git status                      # what changed? (red = changed, not added)
git add .                       # add everything (green = ready)
git commit -m "type: message"   # save a snapshot
git push                        # upload to GitHub
```

Pushed? `git status` says `up to date with 'origin/main'` and `working tree clean`.

| Commit type | Use for |
|---|---|
| `feat` | New tests or features |
| `fix` | Fixing something broken |
| `refactor` | Cleaner code, same behaviour |
| `docs` | Notes, README, progress |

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

## The patterns

```ts
await page.goto('ADDRESS');                                    // open
await page.getByPlaceholder('BOX TEXT').fill('TEXT');           // type
await page.getByPlaceholder('BOX TEXT').press('Enter');         // press a key
await page.getByRole('link', { name: 'NAME' }).click();         // click a link
await page.getByRole('checkbox', { name: 'NAME' }).click();     // click a checkbox
await expect(page.getByText('TEXT')).toBeVisible();             // check: shown
await expect(page.getByText('TEXT')).not.toBeVisible();         // check: hidden
```

Every action = **find something (locator) + do something (action)**.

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

## VS Code tips

| Keys | What it does |
|---|---|
| `Ctrl + S` | Save the file |
| `Ctrl + End` | Jump to the end of the file (and clear any highlight) |
| `Ctrl + A` then `Ctrl + V` | Replace the whole file with what you copied |
| `Ctrl + P` | Open a file by typing its name |
| `` Ctrl + ` `` | Open the terminal |

Careful: pasting while text is highlighted **replaces** the highlighted text.
