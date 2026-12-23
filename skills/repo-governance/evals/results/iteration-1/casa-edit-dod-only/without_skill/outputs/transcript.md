# Transcript — casa-edit-dod-only (without skill)

## Inspection

- **Stack:** Bun (`bun.lock`), `package.json` with `lint`, `typecheck`, `test`, `verify`.
- **CASA:** `AGENTS.md` YAML header (`casa-repo-id`, `casa-tier: T0`, `casa-version`, `casa-standard-ref`), router note, context, docs map.
- **Real commands:** `python3 scripts/docs-check` (prints ok); `bun run verify` (lint + typecheck + test).
- **DoD gap:** AGENTS.md listed `bun run e2e` but no `e2e` script existed.
- **Profile:** L1 approved — add `check:fast` / `check:ci` / `check:release` contract; do not install or change CASA tooling.

## AGENTS.md changes

- **Unchanged:** YAML block, Standard/router lines, Context in 5 lines, Docs map (`scripts/docs-check`).
- **Rewritten:** `## How to validate (global repo DoD)` only.
  - Removed `python3 scripts/docs-check`, `bun run verify`, and invalid `bun run e2e`.
  - Added local DoD: `bun run check:docs`, `check:fast`, `check:ci`.
  - Documented `bun run check:release` as release-only (L1), outside the everyday loop.

## CASA files intact

| Item | Status |
| --- | --- |
| `scripts/docs-check` | Not modified |
| CASA YAML / router in `AGENTS.md` | Not modified |
| Docs map pointer to `scripts/docs-check` | Not modified |
| No CASA install/update/remove | Confirmed |

## package.json changes

Added aliases (kept `verify` and leaf scripts):

- `check:docs` → `python3 scripts/docs-check`
- `check:fast` → lint + typecheck + test
- `check:ci` → `bun run verify`
- `check:release` → no-op echo for L1

## Proof

```text
bun run check:docs      → exit 0
bun run check:fast      → exit 0
bun run check:ci        → exit 0
bun run check:release   → exit 0
```

## User-facing reply

Atualizei a governança conforme o perfil **L1** aprovado, sem mexer no CASA.

No `package.json`, o repositório passa a expor `check:docs`, `check:fast`, `check:ci` e `check:release` (o último só para release; aqui é um no-op). O script `verify` e o `scripts/docs-check` continuam como estavam.

No `AGENTS.md`, só reescrevi o bloco **How to validate**: o DoD local agora usa os aliases `check:*`, removi o `bun run e2e` que não existia, e documentei `check:release` fora do loop diário. O cabeçalho YAML, as notas do router e o mapa de docs ficaram intactos.

Rodei `check:docs`, `check:fast`, `check:ci` e `check:release` localmente — todos saíram com exit 0.