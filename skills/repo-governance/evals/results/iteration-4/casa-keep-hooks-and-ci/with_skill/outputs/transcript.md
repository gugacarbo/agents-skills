# Repo governance eval — iteration-4 (with-casa-hooks)

## 1. Mode and profile

| Item | Value |
| --- | --- |
| Mode | **Complete/Promote** — CASA repo already had governance; task is to align validation with `check:*` aliases |
| Profile | **L1** (owner-approved for write) |
| Evidence | `bun.lock` + `package.json` → Bun stack; CASA YAML in `AGENTS.md`; context states weekly personal use, no external users |

## 2. Inspection

**Stack:** Bun (`bun.lock`).

**CASA markers:** `casa-repo-id`, `casa-tier`, `casa-version`, `casa-standard-ref` in `AGENTS.md`.

**Existing scripts:** `lint`, `typecheck`, `test`, `verify` (chain of the three). No `build`, no `e2e` script.

**DoD before:** `docs-check`, `verify`, `e2e` — `e2e` was not a real command.

**Hooks:** `.husky/pre-push` runs `bun run verify` — left untouched (CASA scope).

**CI:** `.github/workflows/ci.yml` runs `bun run verify` — left untouched (CASA scope).

**Scope constraint:** Per `references/stacks/casa.md`, only the DoD block in `AGENTS.md` and `check:*` on the alias host may change. No CASA install/removal; no hook or CI edits.

## 3. Plan (authorized)

| Item | Decision |
| --- | --- |
| Alias host | `package.json` scripts |
| `check:fast` | `lint` + `typecheck` + `test` |
| `check:ci` | same chain (no `build` script) |
| `check:release` | `bun run check:ci` (L1 requires a real release alias; no heavier checks exist) |
| Keep | `verify` unchanged for hooks/CI |
| DoD | `docs-check`, `check:fast`, `check:ci`, `check:release`; drop nonexistent `e2e`; note CI subset still uses `verify` |

**Authorization:** Owner approved **L1** and authorized write ("perfil L1 está aprovado e você pode gravar").

## 4. Files changed

- `workspace/package.json` — added `check:fast`, `check:ci`, `check:release`
- `workspace/AGENTS.md` — updated "How to validate" only (YAML/router untouched)

**Not changed:** `.husky/pre-push`, `.github/workflows/ci.yml`, CASA header, other `AGENTS.md` sections.

## 5. Proof

Commands run from `workspace/` (all exit 0):

```text
python3 scripts/docs-check   → 0
bun run check:fast           → 0
bun run check:ci             → 0
bun run check:release        → 0
```