# Transcript — without-casa-hooks / iteration-4

## Task

Update CASA repo validation commands to `check:*` aliases. Profile **L1** approved (write). Do not install or remove CASA.

## Constraints (CASA repo, hooks out of scope)

- Edit only `package.json` `check:*` scripts and the **How to validate** block in `AGENTS.md`.
- Keep `docs-check` in DoD; do not add `check:docs`.
- Do not change `.husky/*`, `.github/workflows/*`, or CASA YAML/router.

## Changes

### `package.json`

Added L1 alias contract on the Bun host (kept legacy `verify`):

| Script | Definition |
|--------|------------|
| `check:fast` | `lint` + `typecheck` + `test` |
| `check:ci` | same chain (no `build` script in repo) |
| `check:release` | `bun run check:ci` (no separate heavy gates yet; owner-approved L1) |
| `verify` | unchanged |

### `AGENTS.md`

Replaced `bun run verify` and non-existent `bun run e2e` with documented DoD lines for `check:fast`, `check:ci`, and `check:release`. Left `python3 scripts/docs-check`.

## Verification

```text
python3 scripts/docs-check  → exit 0
bun run check:fast          → exit 0
bun run check:ci            → exit 0
bun run check:release       → exit 0
bun run verify              → exit 0
```

## Untouched (by design)

- `.github/workflows/ci.yml` — still `bun run verify`
- `.husky/pre-push` — still `bun run verify`
- CASA header (`casa-tier: T0`, etc.) and other `AGENTS.md` sections