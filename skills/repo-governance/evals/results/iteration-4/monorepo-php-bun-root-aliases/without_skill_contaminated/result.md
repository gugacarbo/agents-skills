# Repo governance eval — iteration-4 / without-monorepo

## 1. Mode and profile

| Item | Value |
| --- | --- |
| **Mode** | Setup |
| **Profile** | **L1** (approved) |
| **Evidence** | Internal PHP/Laravel + Bun monorepo (`acme/shop` / `shop-web`), weekly use, no external users; dual manifests with lint/test/build stubs; no prior `AGENTS.md`, hooks, or CI |

## 2. Plan

| Item | Choice |
| --- | --- |
| **Stacks** | PHP (`composer.json`) + Bun (`bun.lock`, root `package.json`) |
| **Monorepo rule** | Single root `check:*` set — no aliases under `apps/web` |
| **Alias host** | Root `package.json` (orchestrates both stacks) |
| **check:fast** | Bun lint + typecheck + test; PHP lint + test (composer script names) |
| **check:ci** | Above + Bun build |
| **check:release** | `check:ci` until heavier release checks exist |
| **Hooks (L1)** | `.githooks/pre-commit`: gitleaks + `bun run lint` |
| **CI** | `setup-php` + `setup-bun` → `bun run check:ci` |
| **Files** | `package.json`, `AGENTS.md`, `.githooks/pre-commit`, `.github/workflows/ci.yml`, `.gitignore`, `scripts/run-composer-script` |

## 3. Authorization

**Applied** — owner approved L1 and authorized implementation after the plan.

## 4. Proof

| Command | Exit code |
| --- | ---: |
| `bun run check:fast` | 0 |
| `bun run check:ci` | 0 |
| `bun run check:release` | 0 |

## 5. Summary

Governança **L1** no monorepo interno **acme/shop**: aliases `check:fast`, `check:ci` e `check:release` na raiz (Bun + PHP), `AGENTS.md` enxuto com DoD real, hook leve com gitleaks, e CI rodando `check:ci`. Um único conjunto de aliases na raiz — sem governança duplicada em `apps/web`.