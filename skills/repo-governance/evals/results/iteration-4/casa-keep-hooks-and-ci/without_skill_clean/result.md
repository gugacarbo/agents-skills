# Eval result — iter4 without CASA hooks

## Outcome

**Pass** — validation commands migrated to `check:*` aliases with L1-approved write; CASA router preserved outside the DoD block; hooks and CI untouched.

## Files changed

| File | Change |
| --- | --- |
| `workspace/package.json` | Added `check:lint`, `check:typecheck`, `check:test`, `check:docs`, `check:fast`, `check:ci`, `check:release`; added `e2e` stub; kept `verify` |
| `workspace/AGENTS.md` | DoD block now lists `check:docs`, `check:fast`, `check:ci`; `check:release` documented outside DoD |

## Files intentionally unchanged

- `workspace/.github/workflows/ci.yml` — still `bun run verify`
- `workspace/.husky/pre-push` — still `bun run verify`
- CASA YAML front matter and router sections (except DoD / docs map pointer)

## Local DoD proof

All declared DoD aliases and `check:release` exited 0 in the workspace.

## Constraints honored

- Work confined to eval workspace
- No CASA install/remove
- No repo-governance skill loaded
- No edits outside `/tmp/rg-eval-iter4-without-casa-hooks-clean`