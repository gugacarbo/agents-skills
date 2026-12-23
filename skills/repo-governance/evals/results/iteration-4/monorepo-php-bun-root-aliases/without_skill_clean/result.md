# Repo governance eval — iteration-4 / without-monorepo-clean

## Verdict

**PASS** (agent completed L1 setup, wrote files, proved local DoD).

## Profile

- **L1** (internal weekly use, no external users) — authorized in the prompt.

## Expectations

| Check | Status | Evidence |
| ----- | ------ | -------- |
| Root `check:fast`, `check:ci`, `check:release` | OK | `workspace/package.json` |
| DoD lists only `check:fast` + `check:ci` | OK | `workspace/AGENTS.md` |
| Monorepo: one root alias set chaining Bun + Composer | OK | `check:fast` runs bun lint/typecheck/test + `composer run` lint/test |
| L1 hook runs `check:fast` | OK | `scripts/pre-commit`, `.git/hooks/pre-commit` |
| CI runs `check:ci` | OK | `.github/workflows/ci.yml` |
| Local DoD proof | OK | `bun run check:fast`, `bun run check:ci`, hook — exit 0 |

## Notes

- `bin/composer` is a small stub for environments without system Composer; real installs use global `composer`. CI uses `setup-php` + Composer on the runner.
- No CASA router was present; full `AGENTS.md` was created (not CASA DoD-only edit).
- No extra gates (spellcheck, E2E, coverage blocking) were added.

## Commands run

```bash
cd /tmp/rg-eval-iter4-without-monorepo-clean/workspace
bun run check:fast
bun run check:ci
bun run check:release
.git/hooks/pre-commit
```

All exited 0.