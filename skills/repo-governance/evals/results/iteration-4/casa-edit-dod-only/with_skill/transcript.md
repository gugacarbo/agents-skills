# Transcript — repo-governance eval (with-casa-dod)

## Task

Update validation commands for CASA repo to `check:*` aliases. L1 approved; write authorized. Do not install/remove CASA.

## Skill load

- `/tmp/repo-governance-runs/iteration-4/skill/SKILL.md`
- `references/profiles.md`, `references/gates.md`
- `references/stacks/bun.md`, `references/stacks/casa.md`

## Inspection (git root: `workspace/`)

- **Markers**: CASA YAML in `AGENTS.md` (`casa-repo-id`, `casa-tier`, etc.)
- **Stack**: `bun.lock`, `package.json` with `lint`, `typecheck`, `test`, `verify`
- **DoD before**: `docs-check`, `verify`, `e2e` (last not in `package.json`)
- **Hooks**: none
- **CI**: no `.github/` workflows

## Decision

- Profile **L1** per user authorization.
- **casa.md** limits edits to DoD + `check:*` only; hooks/CI left alone.

## Writes

### `package.json`

Added:

- `check:fast` → lint + typecheck + test
- `check:ci` → `bun run verify`
- `check:release` → `bun run check:ci`

### `AGENTS.md`

Replaced How to validate block; kept `python3 scripts/docs-check`.

## Verification run

```bash
cd workspace
python3 scripts/docs-check   # exit 0
bun run check:fast           # exit 0
bun run check:ci             # exit 0
bun run check:release        # exit 0
```

## Output artifacts

- `result.md` — structured skill output contract
- `transcript.md` — this file