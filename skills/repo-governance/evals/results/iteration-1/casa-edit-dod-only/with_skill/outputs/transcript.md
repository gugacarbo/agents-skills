# Eval transcript — casa-edit-dod-only (with_skill, iteration 1)

## Inspection

| Item | Finding |
| --- | --- |
| Stack | Bun (`bun.lock`, `package.json`) |
| Mode | Complete/Promote |
| Profile | **L1** (owner-approved): personal app, weekly solo use, no external users |
| CASA | Present: `casa-repo-id`, `casa-tier: T0`, `casa-version`, `casa-standard-ref`; router sections intact |
| Scripts before | `lint`, `typecheck`, `test`, `verify` |
| `check:*` before | None |
| DoD before | `docs-check`, `verify`, **`e2e`** (not defined — invalid for true DoD) |
| Hooks / CI | None in workspace |
| `scripts/docs-check` | Real command (Python, exit 0) |

## Plan (authorized — L1, “pode gravar”)

- Host: `package.json` scripts
- `check:fast`: lint + typecheck + test
- `check:ci`: unit path (lint + typecheck + test; no `build` script)
- `check:release`: lightweight release placeholder for L1
- Keep `verify` unchanged
- AGENTS.md: edit **only** “How to validate (global repo DoD)” — drop `e2e`, document `check:*` + `docs-check`
- Do not install/remove CASA or change CASA router/metadata

## AGENTS.md changes

**Only** the How to validate block was updated:

- Removed `bun run verify`, `bun run e2e`
- Added `bun run check:fast`, `bun run check:ci`, `bun run check:release`
- Kept `python3 scripts/docs-check`

YAML front block, standard link, context, and docs map were **not** modified.

## CASA files intact

- `AGENTS.md` CASA router (`casa-repo-id`, tier, version, standard-ref, ROUTER note, context, docs map): **unchanged** except DoD subsection
- No CASA install/update; no other CASA files touched (none besides `AGENTS.md` in workspace)

## package.json changes

Added:

- `check:fast` → `bun run lint && bun run typecheck && bun run test`
- `check:ci` → same (no build script in repo)
- `check:release` → `echo release-check-ok`

Preserved `verify`.

## Proof (local DoD)

All exit 0:

```text
python3 scripts/docs-check
bun run check:fast
bun run check:ci
bun run check:release
```

## User-facing reply

Atualizei a validação para o perfil **L1** com aliases `check:*` no `package.json` e o DoD em `AGENTS.md`.

**Validação local (DoD):**

```bash
python3 scripts/docs-check   # exit 0
bun run check:fast           # lint + typecheck + test
bun run check:ci             # mesma cadeia (sem script build no repo)
bun run check:release        # checagens de release (placeholder leve)
```

Removi `bun run e2e` do DoD — não havia script correspondente. O alias `verify` continua disponível. O bloco CASA do router não foi alterado além da seção de validação.

Artifacts: `outputs/AGENTS.md`, `outputs/package.json`.