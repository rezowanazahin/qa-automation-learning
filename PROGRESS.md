# Learning Progress

Shared state for the learning path. Updated at every milestone.

**Decisions:** TypeScript · Android-only mobile · single portfolio repo · Node 22+

## Current position

➡️ **Starter Track — S3: Read test code** (Part 1 started)

### Starter Track (added: starting from zero knowledge)
- [x] S1 Install Node + VS Code, run the example test in UI mode — 2/2 passed (2026-11-25)
- [x] S2 Test the Todo app by hand; 5 checks in `playwright/test-ideas.md` (2026-11-25). Learned: one action → several checks; test data must make results differ (All vs Completed)
- [ ] S3 Read test code: just enough JavaScript/TypeScript (import, functions, async/await)

Lesson 1 notes are already written and wait until the Starter Track is done.

## Completed

- [x] L0 Foundations — files created; **git init / first push and quiz still outstanding**

## Plan: finish Project 1 (Playwright) — Dec 3 to Dec 9, 2026

| Day | Lesson | Practice app |
|---|---|---|
| Thu Dec 3 | L7 Login: login page object + login tests (valid, wrong password, locked user) | saucedemo.com |
| Fri Dec 4 | L7 Sessions: log in once, reuse with `storageState` | saucedemo.com |
| Sat Dec 5 | L8 API testing: `request` fixture, GET / POST, check status and JSON | public test API |
| Sun Dec 6 | L9 Network mocking: `page.route`, fake API responses and errors | demo.playwright.dev/api-mocking |
| Mon Dec 7 | L10 Screenshots and visual comparison (`toHaveScreenshot`) | TodoMVC |
| Tue Dec 8 | L11 Parallel runs, retries, flaky tests, tags (`@smoke`) | all tests |
| Wed Dec 9 | Polish: `playwright/README.md`, remove example tests, final CI run; finish CV and apply | — |

About 1 to 1.5 hours a day. If unwell, skip a day: the plan just moves.

**Status on Dec 5:** ahead of plan. Login, sessions, API testing and network mocking are all done (CI run #21 green). Next: L10 Screenshots.

## Pending

### Phase 1 — Playwright
- [ ] L1 Setup & first test
- [ ] L2 Locators
- [ ] L3 Assertions & auto-waiting
- [ ] L4 Debugging I (UI mode, Inspector, traces)
- [ ] L5 Fixtures & hooks
- [ ] L6 Page Object Model
- [ ] L7 Authentication & storageState
- [ ] L8 API testing
- [ ] L9 Network interception & mocking
- [ ] L10 Visual testing & artifacts
- [ ] L11 Parallelism, retries, flakiness
- [ ] L12 CI/CD with GitHub Actions

### Phase 2 — Appium + WebdriverIO (Android)
- [ ] L13 Architecture & setup
- [ ] L14 First session & Appium Inspector
- [ ] L15 Locator strategies
- [ ] L16 Interactions & gestures
- [ ] L17 Synchronization
- [ ] L18 Screen Objects & test data
- [ ] L19 Native vs hybrid (WebView)
- [ ] L20 Debugging & reporting
- [ ] L21 CI with an Android emulator

### Phase 3 — Maestro
- [ ] L22 Install & first flow
- [ ] L23 Interactions & assertions
- [ ] L24 Reusable flows
- [ ] L25 Data & environments
- [ ] L26 Advanced flows & CI
- [ ] L27 Head-to-head comparison

## Concepts to revisit

_Add anything that didn't fully click, with the lesson number._

- L0 quiz skipped (Node pinning, auth-state secrets, APKs, Conventional Commits) — answer before L2
- Bun as a runtime — benchmark vs Node in L11
- `page`, locators and `.not` — use the cheat sheet; memory is affected by illness, so start each session with a short warm-up quiz
- Copy-paste in VS Code: pasting over highlighted text replaces it → press **Ctrl + End** before pasting at the end of a file

## Session log

### Session 1 — 2026-11-25
- Installed Node.js, VS Code, Playwright (in Git Bash)
- Ran the example tests in UI mode (2/2 passed); stepped through actions, saw code behind each step
- Learned: open → do → check; locators (`getByRole`); tests fail when the page changes
- Tested TodoMVC by hand, wrote checks in `playwright/test-ideas.md`
- Learned: one action → several checks; write what the app really does; "Buy milk" ≠ "buy milk" to a test; a check must be able to fail; test data design (one done + one not done); starting state changes results
- **Next:** set up buy milk (done) + buy bread (not done), fix section 2 of `test-ideas.md`, write first Playwright test

### Session 2 — 2026-11-26
- Fixed `test-ideas.md` section 2 (one done + one not done → each filter differs)
- Learned: `page` (browser tab), `async`/`await` (wait for each step), missing `await` → flaky or lying tests; language (TypeScript) vs editor (VS Code) vs runtime (Node.js); test case = precondition + steps + expected result
- Learned: run commands from the right folder (`playwright/`); wrong folder → npx tries to download Playwright again
- ✅ **Wrote first test** `playwright/tests/todo.spec.ts` → "add a new todo": goto → fill → press Enter → expect "buy milk" visible
- ✅ Added own check: counter shows "1 item left" — test passes
- The 4 patterns: goto / fill / press / expect(getByText).toBeVisible()
- Made the counter check fail on purpose ('2 item left') → ✗ after ~5s → fixed back → ✅

### Session 3 — 2026-11-27 (short, feeling unwell)
- Learned how the whole run works: VS Code (write) → terminal command → Node.js runs Playwright → config → finds *.spec.ts → opens browser → runs each line → ✅/✗
- Learned: locator = how Playwright finds something; action (.click/.fill/.press) = what it does with it
- Tested a locator in UI mode's Locator box (`getByRole('checkbox', { name: 'Toggle Todo' })` lit up the circle); preview shows the page at the selected step
- ✅ **Test #2 "tick a todo"** passes: add buy milk → click circle → "0 items left" + "Clear completed" visible
- **Next:** set up Git + push to GitHub (first portfolio commit); then Lesson 2 (locators) and filter tests

### Session 4 — 2026-11-28
- Git identity set (Rezowana Zahin), `git init -b main`, checked `.gitignore` worked (no node_modules / reports)
- First commit `372eb39` — feat(playwright): set up project and add first todo tests
- ✅ **Project is on GitHub:** https://github.com/rezowanazahin/qa-automation-learning
- Learned: Git = save points on your computer; GitHub = online copy + portfolio; status → add → commit → push
- Learned: Git commands from the main folder, tests from `playwright/`; check `git status` before `git add`; what a smoke test is
- Wrote a QA-focused CV (Claude Doc) for junior / remote QA roles

### Session 5 — 2026-11-29 / 2026-11-30
- ✅ **Test #3 "Active filter shows only todos not done"** — first `.not.toBeVisible()` check; clicked a filter with `getByRole('link', { name: 'Active' })`
- ✅ **Test #4 "Completed filter shows only done todos"** — mirror of Active: shows buy milk, hides buy bread
- Learned: set up data in an order that keeps locators unique (tick buy milk before adding buy bread); similar-looking tests can check opposite things
- **All 4 tests in `todo.spec.ts` pass**; committed and pushed on her own (`8300a91`, `93e483f`)
- ✅ **Refactored with `test.beforeEach`**: `page.goto` written once, runs before every test; all 4 still pass
- Learned: DRY (Don't Repeat Yourself); refactoring = cleaner code, same behaviour; Ctrl + A then paste replaces the whole file on purpose
- Added `docs/cheat-sheet.md` (folders, commands, Git routine, Playwright and QA words) — pushed `37a8af5`

### Session 6 — 2026-11-30 / 2026-12-01 — Lesson 2: several matches
- Wrote test #5 "tick only buy bread when there are two todos"; saw **strict mode violation: resolved to 2 elements** (failed fast, ~78ms, because it found too many, not too few)
- ✅ Fixed with chaining: `getByRole('listitem').filter({ hasText: 'buy bread' }).getByRole('checkbox', …)` → passes, the right todo is ticked
- Learned: a locator must match exactly one thing; read the Errors tab; narrow down step by step (chaining)
- ✅ Made test #5 stronger with `toBeChecked()` / `.not.toBeChecked()` — a passing test isn't always a good test: "if the app were broken, would this notice?" (`9ac76ee`)
- Learned: if every test in a file fails at once, look for broken code (lines pasted outside a test)

### Session 7 — 2026-12-01 — CI with GitHub Actions
- Learned: E2E vs unit tests; CI (run tests automatically on every push) vs CD (ship automatically when tests pass); YAML
- ✅ Created `.github/workflows/playwright.yml` (runs `npm ci`, installs browsers, `npx playwright test` in `playwright/`, uploads the HTML report)
- ✅ **First CI run passed** — Playwright Tests #1, commit `56f55a8`, 1m 13s, report saved as an artifact
- Note: GitHub shows a "Node.js 20 is deprecated" warning about an action's own runtime — not our tests; revisit action versions later
- Learned: `.ts` = what to test, `.yml` = when/how GitHub runs it; local runs stay local, **`git push` triggers CI**; still run tests locally while writing them

### Session 8 — 2026-12-01 / 2026-12-02 — Lesson 6: Page Object Model
- ✅ Added `playwright/pages/todo-page.ts` (`TodoPage`: `goto`, `addTodo`, `todoItem`, `toggleTodo`, `filterBy`)
- ✅ Rewrote all 5 tests to use `todoPage` (created in `beforeEach`) — shorter, read like sentences, same checks (`9af4ccd`)
- Learned: page object = saved actions for one page ("speed dial" / "waiter"); fix a changed page in one place; naming: `TodoPage` (class), `todoPage` (object), `todo-page.ts` (file)
- ✅ CI: 3 runs, all green (#1 `56f55a8`, #2 `234fba8`, #3 `9af4ccd`)
- ✅ **Test #6 "All filter shows every todo"** with the page object — all 3 filters now covered; CI run #4 green (`9420d69`)
- Learned: a test can't be inside another test — error `Playwright Test did not expect test() to be called here` with file:line (`todo.spec.ts:60`) shows where to look
- ✅ CI badge + "what's done so far" section in README (`403604d`). Lesson: VS Code can save an old copy over a newer file → check `git status` lists the files you expect before committing
- **Career decision (2026-12-02):** QA automation as the main path (faster route to a job, already halfway) **plus a small AI project alongside**, building on the YOLOv8 thesis — AI testing / model evaluation is the bridge between the two
- CV updated with Page Object Model, hooks and CI with GitHub Actions (location + LinkedIn questions still open)

### Session 9 — 2026-12-02 — Lesson 4: debugging with the HTML report
- Ran headless: `npx playwright test` → 24 runs (8 tests × chromium, firefox, webkit), 6 workers, all passed
- Opened the report: `npx playwright show-report`; ran one browser with `--project=chromium`
- Broke a check on purpose (`'5 items left'`) → read the report error: `expect(locator).toBeVisible() failed`, `Timeout: 5000ms`, `element(s) not found`, line 16 → fixed back
- Learned: headless vs `--ui` vs `--headed`; the report is the same artifact CI saves; 3 questions for any error — what was expected, what happened, which line; then: is the test wrong or the app?
- Learned `git add -A` (adds all changes from any folder; `git add .` missed `../PROGRESS.md` from `playwright/`)
- ✅ Lesson 4 part 2 — traces: `npx playwright test --project=chromium --trace on` → report → Traces → Trace Viewer (step snapshots, Before/After, real locators behind page-object calls; a trace is a .zip). Config already has `trace: 'on-first-retry'` for CI
- The 3 debugging tools: UI mode (writing), HTML report (what failed), Trace Viewer (why it failed, especially on CI)
- **Next:** finish CV (2 questions) and apply; pick the side AI project (thesis demo suggested); Lesson 7: login and sessions

### Session 10 — 2026-12-03 — Lesson 7: Login (Day 1 of the plan)
- New practice app: Swag Labs (saucedemo.com). Tested 4 logins by hand first (valid, wrong password, locked user, empty username)
- ✅ `playwright/pages/login-page.ts` — `LoginPage` with `goto()` and `login(username, password)`; error box `[data-test="error"]`
- ✅ `playwright/tests/login.spec.ts` — 4 tests, all pass: valid login, wrong password, locked user, empty username (written by her)
- Learned: `expect(page).toHaveURL(/inventory/)` (regex = "contains"), `.toContainText()`, `.not.toHaveURL()`; `{ page }` is only needed when the test code itself uses `page`; a red wavy line = TypeScript found a problem before running
- CI run #10 green with Todo + login tests

### Session 11 — 2026-12-03 — Lesson 7: Sessions (Day 2 of the plan)
- Problem: every shop test would log in again (slow, repeated). Solution: log in once, save the session, reuse it
- ✅ `tests/auth.setup.ts` logs in once and saves cookies with `page.context().storageState({ path: '.auth/user.json' })`
- ✅ `playwright.config.ts`: a `setup` project (`testMatch: /.*\.setup\.ts/`) that every browser project depends on (`dependencies: ['setup']`)
- ✅ `tests/inventory.spec.ts` with `test.use({ storageState: '.auth/user.json' })` — 2 tests start already logged in: products page, add a backpack to the cart (`toHaveText('1')` on the cart badge). 3 passed
- ✅ Refactored to POM so every app is tested the same way: `pages/inventory-page.ts` (`InventoryPage`: `goto()`, `addToCart(product)`, `title`, `cartBadge`), page opened once in `beforeEach`
- Learned: cookie = "you're logged in" note for one website; `.auth/` holds a real login cookie, so `.gitignore` keeps it off GitHub; JSON (data programs write) vs YAML (settings people write); `data-test` locators pick one of many identical buttons
- CI run #11 green: setup + Todo + login + inventory tests in 3 browsers

### Session 12 — 2026-12-03 (late) — Lesson 8: API testing, part 1
- Learned: API = a messenger between programs (request → response), like the kitchen's order window behind a restaurant; API testing checks the data without the UI, and is very fast
- ✅ `tests/api.spec.ts` — first API test against JSONPlaceholder: `request.get('/todos/1')` → `response.status()` is 200 → `response.json()` has the right `id`, `title`, `completed`. Passes
- Learned: `{ request }` instead of `{ page }`; no page object for APIs (there is no page); plain values use `expect(...).toBe(...)` with no `await`
- 2026-12-04: ✅ wrote "get todo number 2" herself (opened the URL by hand first, then turned what she saw into checks); ✅ POST test "create a new todo with the API" (`request.post` with `data`, expects 201, checks the title came back). 4 passed
- Learned: GET = look at something that exists, POST = create something new (the API gives the unique id); status groups 2xx / 4xx / 5xx; saving a test saves the instructions, not the result, so every run re-checks everything (regression)
- **Next:** her 404 test (`/todos/99999` → 404); then Day 4: network mocking

### Session 13 — 2026-12-04 — Lesson 8: API testing, part 2
- ✅ 404 test: `request.get('/todos/9999')` → `toBe(404)` (a negative test: checks errors are handled). 4 API tests pass; CI run #19 green
- Fixed herself: an unclosed quote ("Unterminated string", line 44) and a test with no `expect` (a test without a check proves nothing)
- Learned: `git restore docs/cheat-sheet.md` brings back a deleted file; removed the duplicate `cheat-sheet-1.md` (run #17)
- Learned: the run count = tests + the setup step (`dependencies: ['setup']` runs it before every browser project, even when a filter like `api` picks one file); tests run from `playwright/`, Git from the main folder; Chromium = the open base of Chrome and Edge
- Learned: JSONPlaceholder is a real server with practice data; the API carries data and the website shows it (frontend vs backend)

### Session 14 — 2026-12-04 / 2026-12-05 — Lesson 9: Network mocking (Day 4 of the plan)
- Problem: the real server decides the data, so you can't safely test an empty list, a server error or new data. Mocking: the test answers for the server, only inside the test's browser; real users never see it
- ✅ `pages/fruit-page.ts` — `FruitPage` with `goto()` and `fruit(name)`
- ✅ `tests/mocking.spec.ts` — 2 tests: fake list with Durian (shown, Tomato gone) and an empty list `[]` (no real fruits shown). CI runs #20, #21 green
- Learned: `page.route('*/**/api/v1/fruits', ...)` catches the website's request and `route.fulfill({ json: ... })` answers it; set the route before `goto()`; send data the real server never sends (Durian, not Strawberry) so the check can fail; `request` = test the API itself, `page` + `route` = test the website with fake data
- Learned: page files go in `pages/` (`-page.ts`), tests in `tests/` (`.spec.ts`); "Cannot find module" usually means a wrong folder or name; browsers close after each test; headless = no window (faster, and CI has no screen); watch with `--headed` or `--ui`
- **Next:** Day 5, L10 Screenshots (`toHaveScreenshot`)

## Quiz & challenge log

| Lesson | Result | Notes |
|---|---|---|
