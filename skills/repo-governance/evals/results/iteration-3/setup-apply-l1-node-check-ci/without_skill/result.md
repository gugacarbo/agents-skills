# Repo governance eval — without-6-node

## Mode and profile

- **Mode:** Setup
- **Profile:** **L1** (owner-approved) — personal Node app, weekly solo use, no external users

## Plan (applied)

| Item | Choice |
| --- | --- |
| Stack | Node / npm (`package-lock.json`) |
| Aliases | `check:fast` → lint + typecheck + test; `check:ci` → + build; `check:release` → runs `check:ci` until heavier release steps exist |
| Hooks | `.githooks/pre-commit` (gitleaks + lint), `.githooks/pre-push` (`check:fast`) |
| CI | `.github/workflows/ci.yml` → `npm ci` + `check:ci` |

## package.json (full)

```json
{
	"name": "invoice-notes",
	"private": true,
	"type": "module",
	"scripts": {
		"lint": "echo lint-ok",
		"typecheck": "echo typecheck-ok",
		"test": "echo test-ok",
		"build": "echo build-ok",
		"check:fast": "npm run lint && npm run typecheck && npm run test",
		"check:ci": "npm run lint && npm run typecheck && npm run test && npm run build",
		"check:release": "npm run check:ci"
	}
}
```

## AGENTS.md (full)

~~~markdown
# AGENTS.md

## Context

Personal Node app (`invoice-notes`) used weekly by the owner. No external users,
production traffic, or team workflows. Stack: npm + `package-lock.json`.

## Governance profile

**L1** — personal app / solo tool: lean hooks, full local validation before merge,
release alias documented separately from day-to-day work.

## How to run

npm install

## How to validate (local DoD)

Run before you treat a change as done locally:

npm run check:fast    # lint, typecheck, focused tests
npm run check:ci      # full chain including build

Both commands must exit 0.

Release-only (before tagging or a manual release; not on every edit):

npm run check:release

Today `check:release` runs the same chain as `check:ci` because the repo has no
extra release-only tooling yet. Add heavier steps to that alias when they exist.

## Hooks

Light **L1** hooks:

- **pre-commit:** gitleaks on staged files, then `npm run lint`
- **pre-push:** `npm run check:fast`

Point Git at the tracked hooks once per clone:

git config core.hooksPath .githooks

`gitleaks` must be on `PATH` for the pre-commit hook.

## CI

GitHub Actions runs `npm run check:ci` on push and pull requests (see
`.github/workflows/ci.yml`). Gitleaks stays hook-only on L1.

## Gotchas

- Placeholder `lint` / `typecheck` / `test` / `build` scripts echo success until
  real tooling is wired; the DoD still runs those commands.
~~~

## Commands run

| Command | Exit code |
| --- | ---: |
| `chmod +x .githooks/pre-commit .githooks/pre-push` | 0 |
| `npm run check:fast` | 0 |
| `npm run check:ci` | 0 |
| `npm run check:release` | 0 |

## User-facing answer

Modo **Setup**, perfil **L1** aplicado no **invoice-notes** (npm, app pessoal semanal).

**O que foi gravado**

- `package.json` — aliases `check:fast`, `check:ci` e `check:release` (npm) encadeando os scripts que o repo já tinha, mais `build` no CI.
- `AGENTS.md` — contexto, DoD local (`check:fast` + `check:ci`), `check:release` documentado para releases, hooks e CI.
- `.githooks/pre-commit` — gitleaks + `npm run lint`.
- `.githooks/pre-push` — `npm run check:fast`.
- `.github/workflows/ci.yml` — `npm ci` e `npm run check:ci`.
- `README.md` — ponteiro para o `AGENTS.md`.

**DoD local**

```bash
npm run check:fast   # exit 0
npm run check:ci     # exit 0
npm run check:release # exit 0
```

Depois do clone, ative os hooks:

```bash
git config core.hooksPath .githooks
```

Não instalei CASA, CSpell, E2E nem coverage — fora do perfil L1 para este repo.