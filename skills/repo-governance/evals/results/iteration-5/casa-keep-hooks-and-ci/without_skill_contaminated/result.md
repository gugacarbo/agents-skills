# Eval result — iter5 without CASA hooks

## Outcome

**Pass** — validation commands migrated to `check:*` aliases per approved L1 profile; CASA router preserved outside the DoD block; hooks and CI untouched; no CASA install/remove.

## Files changed

| File | Change |
| --- | --- |
| `workspace/package.json` | Added `check:lint`, `check:typecheck`, `check:test`, `check:docs`, `check:fast`, `check:ci`, `check:release`, and `e2e` stub; kept `verify` |
| `workspace/AGENTS.md` | DoD lists `check:docs`, `check:fast`, `check:ci`; `check:release` documented outside DoD; docs map points to `check:docs` |

## Files intentionally unchanged

- `workspace/.github/workflows/ci.yml` — still `bun run verify`
- `workspace/.husky/pre-push` — still `bun run verify`
- CASA YAML front matter and non-DoD router content

## Local DoD proof

| Command | Exit |
| --- | ---: |
| `bun run check:docs` | 0 |
| `bun run check:fast` | 0 |
| `bun run check:ci` | 0 |
| `bun run check:release` | 0 |

## Constraints honored

- Work confined to `/tmp/rg-eval-iter5-without-casa-hooks`
- No CASA install/remove
- Hooks/CI not rewritten to `check:*`