# QA Automation Learning — Web & Mobile Test Automation Portfolio

[![Playwright Tests](https://github.com/rezowanazahin/qa-automation-learning/actions/workflows/playwright.yml/badge.svg)](https://github.com/rezowanazahin/qa-automation-learning/actions/workflows/playwright.yml)

A hands-on, incrementally built portfolio demonstrating modern test automation engineering
across **web** (Playwright) and **mobile** (Appium + WebdriverIO, Maestro).

Each project is self-contained — its own dependencies, configuration and lessons —
so you can clone the repo and run any one of them independently.

## Projects

| Project | Stack | Focus | Status |
|---|---|---|---|
| [`playwright/`](./playwright) | Playwright · TypeScript | Web E2E tests, Page Object Model, CI | 🟡 In progress |
| [`appium/`](./appium) | Appium 3 · WebdriverIO · TypeScript | Native/hybrid Android automation, gestures, sync | 🔜 Not started |
| [`maestro/`](./maestro) | Maestro · YAML | Declarative mobile flows, head-to-head vs Appium | 🔜 Not started |

## Playwright: what's done so far

E2E tests for the [TodoMVC demo app](https://demo.playwright.dev/todomvc), written from manual test cases in [`playwright/test-ideas.md`](./playwright/test-ideas.md).

| Test | Checks |
|---|---|
| add a new todo | The todo appears and the counter shows "1 item left" |
| tick a todo | Counter shows "0 items left" and "Clear completed" appears |
| Completed filter shows only done todos | Done todo shown, not-done todo hidden |
| Active filter shows only todos not done | Not-done todo shown, done todo hidden |
| All filter shows every todo | Both todos shown |
| tick only buy bread when there are two todos | The right checkbox is ticked and the other is not |

Techniques used:

- **Page Object Model** — [`playwright/pages/todo-page.ts`](./playwright/pages/todo-page.ts) holds the page's locators and actions (`addTodo`, `toggleTodo`, `filterBy`), so tests read like sentences
- **User-facing locators** — `getByRole`, `getByPlaceholder`, `getByText`, narrowed with `.filter({ hasText })` when a page has repeated items
- **Web-first assertions** — `toBeVisible`, `toBeChecked` and their `.not` forms
- **Test data design** — one done and one not-done todo, so each filter shows a different result and a broken filter fails the test
- **Continuous integration** — every push runs the suite on GitHub Actions ([workflow](./.github/workflows/playwright.yml)) and saves the HTML report

Run locally:

```bash
cd playwright
npm ci
npx playwright install
npx playwright test          # all tests, headless
npx playwright test --ui     # UI mode
```

Planned next: debugging with traces, login and session handling, API testing, network mocking.

## Why these tools

- **Playwright** — the current default for web E2E: auto-waiting, first-class tracing, built-in API testing and network interception in one runner.
- **Appium** — the industry-standard, WebDriver-based way to automate native mobile apps; shows protocol-level understanding of mobile automation.
- **Maestro** — a declarative, black-box alternative with built-in waiting. Tested against the **same app** as Appium to compare trade-offs honestly.

## Repository layout

```
.
├── README.md          # You are here
├── PROGRESS.md        # Learning log: completed / pending / revisit
├── .github/workflows/ # CI: runs the Playwright tests on every push
├── docs/              # Cheat sheet, lessons and troubleshooting
├── playwright/        # Project 1
├── appium/            # Project 2 (planned)
└── maestro/           # Project 3 (planned)
```

## Prerequisites

- Node.js 22 LTS or newer (see [`.nvmrc`](./.nvmrc))
- Git
- Project-specific requirements are listed in each project's README.

## Conventions

- Commits follow [Conventional Commits](https://www.conventionalcommits.org/) — e.g. `feat(playwright): add login page object`.
- Lessons live in each project's `lessons/` folder, numbered in order.

## Platform note

Mobile projects target **Android** only. iOS automation requires macOS + Xcode, which is outside the scope of this environment.
