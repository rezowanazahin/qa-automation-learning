# Lesson 1 — Setup & First Test

**Goal:** scaffold the Playwright project, understand what each config option does, and write
your first two passing tests.

**Target app (Lessons 1–6):** [Playwright TodoMVC demo](https://demo.playwright.dev/todomvc) —
stable, maintained by the Playwright team, no login. A self-hosted app with auth and a REST API
is introduced from Lesson 7.

## How Playwright works (the 60-second version)

```
npx playwright test
      │
      ▼
 Test runner (Node) ── spawns N workers (separate processes)
      │
      ▼  each worker
 Browser (Chromium / Firefox / WebKit, downloaded by Playwright)
      │  driven over a persistent connection — CDP for Chromium,
      │  Playwright's own patched protocols for Firefox/WebKit
      ▼
 For every test: a fresh BrowserContext (clean cookies, storage, cache)
```

Key consequences:
- **Tests are isolated by default.** A new `BrowserContext` per test means no shared login or state
  unless you opt in (Lesson 7).
- **Browsers are bundled, version-pinned binaries** — not your installed Chrome. That's why
  `npx playwright install` exists, and why results are reproducible.
- **Parallelism is per-worker process.** Tests in one file run in order inside a worker by default;
  files are spread across workers.

## Config walkthrough (`playwright.config.ts`)

| Option | What it does | Why it matters |
|---|---|---|
| `testDir` | Where specs live | Keeps helpers outside the scan |
| `fullyParallel` | Parallelise tests *within* files too | Faster, but exposes hidden test dependencies |
| `forbidOnly: !!process.env.CI` | Fail CI if a `test.only` was committed | Stops someone silently skipping the whole suite |
| `retries: process.env.CI ? 2 : 0` | Retry failures on CI only | Locally you want to *see* flakiness, not hide it |
| `workers` | Parallel processes | `1` on CI is a common safe default on small runners |
| `reporter` | Output format | `html` locally; add `list`/`junit` for CI |
| `use.baseURL` | Prefix for `page.goto('/path')` | Switch environments without editing tests |
| `use.trace: 'on-first-retry'` | Record a trace when a test is retried | The #1 tool for debugging CI failures (Lesson 4) |
| `projects` | One entry per browser/device config | Same tests, many targets |

## Commands

```bash
npx playwright test                       # all projects, headless
npx playwright test --project=chromium    # one browser
npx playwright test --headed              # watch it run
npx playwright test -g "title"            # filter by test name
npx playwright show-report                # open the HTML report
```

## Concepts demonstrated

- Project scaffolding and config
- `test` / `expect` from `@playwright/test`
- The `page` fixture
- `baseURL` + relative navigation
- Web-first assertions (`toHaveTitle`, `toHaveText`) — they auto-retry until timeout

## Common errors

| Symptom | Cause | Fix |
|---|---|---|
| `browserType.launch: Executable doesn't exist` | Browsers not downloaded | `npx playwright install` |
| `page.goto: Protocol error ... Cannot navigate to invalid URL` | Relative `goto` with no `baseURL` | Set `use.baseURL` in config |
| Test passes in Chromium, fails in WebKit | Real cross-browser difference, or timing | Run `--project=webkit --headed` and compare |
