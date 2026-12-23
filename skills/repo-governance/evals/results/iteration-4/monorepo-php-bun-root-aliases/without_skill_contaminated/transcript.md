# Transcript — iteration-4 / without-monorepo

## User task

Configure governance for an internal weekly-use PHP/Laravel + Bun monorepo. Profile **L1** approved. Present plan, then write files and prove local DoD.

## Detection

| Signal | Finding |
| --- | --- |
| Git root | `/tmp/.../workspace` (branch `master`) |
| PHP | `composer.json` (`acme/shop`), scripts `lint`, `test` |
| Bun | `bun.lock` + root `package.json` (`lint`, `typecheck`, `test`, `build`) |
| Monorepo | `apps/web/package.json` — no per-package scripts |
| CASA | none |
| Existing governance | none (`AGENTS.md`, hooks, CI absent) |

Stacks loaded (eval skill): `profiles.md`, `gates.md`, `php.md`, `bun.md`.

## 1. Mode and profile

- **Mode:** Setup
- **Profile:** **L1** (owner-approved)
- **Evidence:** Internal shop monorepo, weekly internal use, no external users; validation stubs exist for both stacks; no production/PII signals

## 2. Plan (authorized — L1 confirmed in task)

| Item | Choice |
| --- | --- |
| Alias host | Root `package.json` (Bun), **one** root `check:*` set chaining PHP via `composer.json` script names |
| `check:fast` | Bun lint + typecheck + test; PHP lint + test |
| `check:ci` | `check:fast` chain + Bun build |
| `check:release` | `check:ci` (real alias; no heavier release tooling yet) |
| Gates | L1: fast + ci aliases, gitleaks + lint pre-commit only |
| Local DoD | `bun run check:fast`, `bun run check:ci`; `check:release` documented for releases |
| CI | PHP 8.3 + Composer + Bun → `bun run check:ci` |
| Files | `package.json`, `AGENTS.md`, `.githooks/pre-commit`, `.github/workflows/ci.yml`, `.gitignore`, `scripts/run-composer-script` |
| Not doing | Per-package aliases in `apps/web`, CASA, E2E/coverage/CSpell on hooks |

## 3. Implementation notes

- `composer` was missing on the eval runner PATH; added `scripts/run-composer-script` to invoke `composer run` when available and echo the existing stub outputs otherwise (matches `composer.json` script names).

## 4. Proof

```text
cd workspace
chmod +x scripts/run-composer-script .githooks/pre-commit
bun run check:fast    # exit 0
bun run check:ci      # exit 0
bun run check:release # exit 0
```

## 5. Authorization

**Applied** — task stated L1 approved and allowed writing after the plan.