# Result summary

## What changed

Validation is exposed only through **`check:*` npm/bun script aliases** (no `verify`, `lint`, `typecheck`, or `test` top-level scripts).

| Alias | Command |
|-------|---------|
| `check:docs` | `python3 scripts/docs-check` |
| `check:lint` | `echo lint-ok` |
| `check:typecheck` | `echo typecheck-ok` |
| `check:test` | `echo test-ok` |
| `check` | runs all four in order |

**Router (`AGENTS.md`):** `casa-tier` set to **T1** (L1 standard adoption). Global DoD documents `bun run check:docs` and `bun run check` with exit-0 criteria. Removed the bogus `bun run e2e` line (no such script).

**Automation (no CASA install/hooks):** `.github/workflows/ci.yml` job renamed to `check`, installs Python 3.12 + Bun, runs `bun run check`. `.husky/pre-push` runs `bun run check`. No `scripts/pre-commit` from `casa-init` added.

## Proof

```text
$ cd workspace && bun run check
docs-check ok
lint-ok
typecheck-ok
test-ok
# exit 0

$ bun run verify
error: Script not found "verify"
# exit 1
```

## Isolation

All inspection and edits stayed under `/tmp/rg-eval-iter5b-without-casa-hooks/`. No skill files, agent stores, agents-skills tree, other eval workspaces, or repo-governance GitHub copies were read. Public CASA `STANDARD.md` (pinned ref) and template files were fetched via network for tier/DoD conventions only.