# AGENTS.md

## Context

Personal Node app (`invoice-notes`) used weekly by the owner. No external users,
production traffic, or team workflows. Stack: npm + `package-lock.json`.

## Governance profile

**L1** — personal app / solo tool: lean hooks, full local validation before merge,
release alias documented separately from day-to-day work.

## How to run

```bash
npm install
```

## How to validate (local DoD)

Run before you treat a change as done locally:

```bash
npm run check:fast    # lint, typecheck, focused tests
npm run check:ci      # full chain including build
```

Both commands must exit 0.

Release-only (before tagging or a manual release; not on every edit):

```bash
npm run check:release
```

Today `check:release` runs the same chain as `check:ci` because the repo has no
extra release-only tooling yet. Add heavier steps to that alias when they exist.

## Hooks

Light **L1** hooks:

- **pre-commit:** gitleaks on staged files, then `npm run lint`
- **pre-push:** `npm run check:fast`

Point Git at the tracked hooks once per clone:

```bash
git config core.hooksPath .githooks
```

`gitleaks` must be on `PATH` for the pre-commit hook.

## CI

GitHub Actions runs `npm run check:ci` on push and pull requests (see
`.github/workflows/ci.yml`). Gitleaks stays hook-only on L1.

## Gotchas

- Placeholder `lint` / `typecheck` / `test` / `build` scripts echo success until
  real tooling is wired; the DoD still runs those commands.