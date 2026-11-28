# QA Automation Learning — Web & Mobile Test Automation Portfolio

A hands-on, incrementally built portfolio demonstrating modern test automation engineering
across **web** (Playwright) and **mobile** (Appium + WebdriverIO, Maestro).

Each project is self-contained — its own dependencies, configuration, lessons and CI workflow —
so you can clone the repo and run any one of them independently.

## Projects

| Project | Stack | Focus | Status |
|---|---|---|---|
| [`playwright/`](./playwright) | Playwright · TypeScript | Web UI, API testing, network mocking, auth, CI | 🔜 Not started |
| [`appium/`](./appium) | Appium 3 · WebdriverIO · TypeScript | Native/hybrid Android automation, gestures, sync | 🔜 Not started |
| [`maestro/`](./maestro) | Maestro · YAML | Declarative mobile flows, head-to-head vs Appium | 🔜 Not started |

## Why these tools

- **Playwright** — the current default for web E2E: auto-waiting, first-class tracing, built-in API testing and network interception in one runner.
- **Appium** — the industry-standard, WebDriver-based way to automate native mobile apps; shows protocol-level understanding of mobile automation.
- **Maestro** — a declarative, black-box alternative with built-in waiting. Tested against the **same app** as Appium to compare trade-offs honestly.

## Repository layout

```
.
├── README.md          # You are here
├── PROGRESS.md        # Learning log: completed / pending / revisit
├── docs/              # Cross-project lessons and troubleshooting
├── playwright/        # Project 1
├── appium/            # Project 2
└── maestro/           # Project 3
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
