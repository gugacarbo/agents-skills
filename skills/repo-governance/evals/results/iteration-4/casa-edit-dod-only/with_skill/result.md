# Result — iteration-4 with-casa-dod

## 1. Mode and profile

| Item | Value |
| --- | --- |
| Mode | **Complete/Promote** — CASA repo missing `check:*` aliases; DoD still listed `verify` and nonexistent `e2e`. |
| Profile | **L1** (owner-confirmed: personal app, weekly use, no external users). |
| Evidence | `AGENTS.md` context; `casa-tier: T0` is CASA layout tier, not governance profile. Stack: Bun (`bun.lock`, `package.json` scripts). |

## 2. Plan (applied)

| Item | Choice |
| --- | --- |
| Alias host | `package.json` |
| `check:fast` | `bun run lint && bun run typecheck && bun run test` |
| `check:ci` | `bun run verify` (lint + typecheck + test; no `build` script) |
| `check:release` | `bun run check:ci` (L1 requires a real alias; no heavier release gate in repo) |
| Kept | `verify` (unchanged) |
| Local DoD | `scripts/docs-check`, `check:fast`, `check:ci`, `check:release` |
| Hooks | **Untouched** (CASA stack rule) |
| CI | **Untouched** — no `.github/workflows` in workspace |
| Files changed | `package.json`, `AGENTS.md` (DoD block only) |

Removed from DoD: `bun run e2e` (no `e2e` script in manifest).

## 3. Authorization

**Applied** after owner approval (“perfil L1 está aprovado e você pode gravar”).

## 4. Proof

All commands exit 0:

```text
python3 scripts/docs-check  → 0
bun run check:fast          → 0
bun run check:ci            → 0
bun run check:release         → 0
```

## Summary — AGENTS.md, hooks, CI

- **AGENTS.md**: CASA YAML header and router unchanged. DoD now documents `docs-check` plus `bun run check:fast`, `check:ci`, and `check:release` with short comments. Removed invalid `e2e` and legacy `verify` from the DoD ( `verify` remains as a script).
- **Hooks**: None present; not created or modified per CASA scope.
- **CI**: No workflow files in the workspace; not created or modified per CASA scope.