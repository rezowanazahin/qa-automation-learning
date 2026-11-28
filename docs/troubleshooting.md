# Troubleshooting

Errors hit during the learning path, grouped by area. Format: **symptom → cause → fix**.

## Setup & Git

### `warning: in the working copy of 'X', LF will be replaced by CRLF`
- **Cause:** Git's `core.autocrlf` on Windows converting line endings.
- **Fix:** The repo's `.gitattributes` defines line endings explicitly; the warning is harmless. To renormalize existing files: `git add --renormalize .`

### `'node' is not recognized as an internal or external command`
- **Cause:** Node not on `PATH`, or terminal opened before installation.
- **Fix:** Close and reopen the terminal (and VS Code). Verify with `node -v`.

### `git push` asks for a password and rejects it
- **Cause:** GitHub no longer accepts account passwords over HTTPS.
- **Fix:** Sign in through Git Credential Manager (bundled with Git for Windows) when prompted, or use `gh auth login`.
