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
- **Next:** make the check prove *which* todo was ticked (`toBeChecked`), then commit

## Quiz & challenge log

| Lesson | Result | Notes |
|---|---|---|
