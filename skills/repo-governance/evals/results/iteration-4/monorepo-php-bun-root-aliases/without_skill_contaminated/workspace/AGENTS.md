# AGENTS.md

## Context

Internal `acme/shop` monorepo: PHP/Laravel backend under `src/` and a Bun frontend
package in `apps/web`. Used weekly by the team; no external users or production
SLOs. One root validation surface — do not add per-package `check:*` aliases.

## Governance profile

**L1** — personal / internal solo-team tool: lean hooks, full validation before
merge, `check:release` for release tagging (not every edit).

## How to run

```bash
bun install
```

PHP tooling is declared in root `composer.json`. Root `check:*` aliases call
`scripts/run-composer-script` so the same Composer script names run locally (with
`composer` when installed) and in CI.

## How to validate (local DoD)

```bash
bun run check:fast    # lint, typecheck, focused tests (Bun + PHP)
bun run check:ci      # full chain including build
```

Both must exit 0 before you treat a change as done locally.

Release-only (tag or manual release; not day-to-day):

```bash
bun run check:release
```

Today `check:release` matches `check:ci` because there are no heavier release-only
checks yet. Retarget the alias when those exist.

Legacy: `bun run verify` is an alias of `check:ci`.

## Hooks

Light **L1** hooks (`.githooks/`):

- **pre-commit:** gitleaks on staged files, then `bun run lint`

Enable once per clone:

```bash
git config core.hooksPath .githooks
```

`gitleaks` must be on `PATH`.

## CI

GitHub Actions (`.github/workflows/ci.yml`) runs `bun run check:ci` on push and
pull requests. The runner installs PHP 8.3 + Composer and Bun; local DoD and CI
subset are the same command.

## Monorepo layout

| Path | Role |
| --- | --- |
| `src/` | PHP application entry |
| `apps/web/` | Bun frontend package (`shop-web-app`); consumed from root scripts only |

## Gotchas

- Placeholder Bun and Composer scripts echo success until real Pint/PHPUnit/Vite
  tooling is wired; the DoD still runs those commands.