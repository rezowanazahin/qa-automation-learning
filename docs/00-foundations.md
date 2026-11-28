# Lesson 0 — Foundations

**Goal:** a working toolchain and a clean, publishable repository before writing any test.

## What you'll learn

- Which tools the whole learning path depends on, and why the versions matter
- What `.gitignore`, `.gitattributes` and `.nvmrc` each protect you from
- Conventional Commits, and why commit history is part of a portfolio

## 1. Toolchain

| Tool | Check command | Expected |
|---|---|---|
| Node.js | `node -v` | `v22.x` or newer |
| npm | `npm -v` | `10.x` or newer |
| Git | `git --version` | any recent 2.x |
| VS Code | `code --version` | any recent |

**Why Node 22+?** Playwright 1.65 dropped Node 20 from its test matrix, and WebdriverIO 10
(used with Appium in Project 2) requires Node 22.19+. Pinning one version for the whole repo
avoids "works on my machine" failures. `.nvmrc` records that pin so version managers
(`nvm-windows`, `fnm`, `volta`) and CI can read it.

## 2. Repository hygiene files

| File | Protects against |
|---|---|
| `.gitignore` | Committing `node_modules`, reports, traces, auth state (`playwright/.auth/` holds **real session cookies**), APKs and `.env` secrets |
| `.gitattributes` | CRLF/LF churn on Windows — diffs full of whitespace changes and YAML/shell scripts breaking in Linux CI |
| `.nvmrc` | Mismatched Node versions locally vs CI |

## 3. Conventional Commits

Format: `type(scope): short imperative summary`

| Type | Use for |
|---|---|
| `feat` | New test, page object, fixture, capability |
| `fix` | Fixing a broken or flaky test |
| `refactor` | Restructuring without changing behaviour (e.g. moving to POM) |
| `test` | Adding/adjusting tests only (some teams prefer `feat` for new tests; pick one and be consistent) |
| `docs` | Lessons, README, troubleshooting |
| `ci` | GitHub Actions workflows |
| `chore` | Tooling, deps, repo setup |

Scope = project folder: `playwright`, `appium`, `maestro`, or omit for repo-wide changes.

Examples:
```
chore: initialize portfolio repository
feat(playwright): add login page object
fix(appium): replace xpath with accessibility id in cart screen
ci(playwright): shard tests across 3 runners
```

## 4. Commands used

```bash
git init -b main
git add .
git status
git commit -m "chore: initialize portfolio repository"
git remote add origin https://github.com/<your-username>/qa-automation-learning.git
git push -u origin main
```

## Common errors

See [troubleshooting.md](./troubleshooting.md).
