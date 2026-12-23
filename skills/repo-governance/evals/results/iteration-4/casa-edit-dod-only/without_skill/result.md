# Result — iter4 without CASA DoD skill

## Outcome

**Success.** Validation commands were migrated to `check:*` aliases with L1 release coverage, without touching CASA install state or non-DoD router content.

## Files changed

| File | Change |
|------|--------|
| `workspace/package.json` | Added `e2e`, `check:fast`, `check:ci`, `check:release`; kept `verify`. |
| `workspace/AGENTS.md` | DoD block now lists `check:fast` and `check:ci` only; `check:release` noted outside DoD. |

## Unchanged (intentional)

- CASA YAML block and rest of `AGENTS.md`
- No new hooks or GitHub Actions workflows
- `scripts/docs-check`, `src/index.ts`, `.gitignore`

## Local proof

All declared aliases exited 0: `check:fast`, `check:ci`, `check:release`, and legacy `verify`.