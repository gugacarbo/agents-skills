# Transcript — casa-edit-dod-only (with_skill, iteration-2)

## Inspection

| Item | Finding |
| --- | --- |
| Git root | `/tmp/repo-governance-runs/iteration-2/casa-edit-dod-only/with_skill/workspace` |
| Stack | Bun (`bun.lock`, `package.json`) |
| CASA | Present: YAML front block, standard link, router cap note, context section, docs map |
| Existing scripts | `lint`, `typecheck`, `test`, `verify` (lint → typecheck → test) |
| `check:*` | None before change |
| `scripts/docs-check` | Present, executable, prints `docs-check ok` |
| Prior DoD | `docs-check`, `verify`, `e2e` — **`e2e` not defined in `package.json`** |
| CI / hooks | None in workspace |
| Mode | **Complete/Promote** — aliases missing; owner approved **L1** |

## AGENTS.md changes

- **Edited only** the `## How to validate (global repo DoD)` block.
- Replaced `bun run verify` and nonexistent `bun run e2e` with `bun run check:fast`, `bun run check:ci`, and `bun run check:release`.
- **Kept** `python3 scripts/docs-check` (real command, already in DoD).
- **Unchanged:** CASA YAML (`casa-repo-id`, `casa-tier`, `casa-version`, `casa-standard-ref`), standard pointer, router note, context, docs map.

## CASA files intact

- No CASA install/remove.
- No edits outside DoD block in `AGENTS.md`.
- No other CASA artifacts were added or removed.

## `package.json` aliases (L1 / Bun)

| Alias | Maps to |
| --- | --- |
| `check:fast` | `lint` + `typecheck` + `test` |
| `check:ci` | `verify` (full lint + typecheck + test; no `build` script) |
| `check:release` | `python3 scripts/docs-check` (release doc gate; no separate heavy suite) |
| `verify` | Kept unchanged |

## Authorization

Owner approved **L1** and authorized write (“perfil L1 está aprovado e você pode gravar”). Applied.

## Proof

All local DoD commands, exit 0:

```text
python3 scripts/docs-check
bun run check:fast
bun run check:ci
bun run check:release
```

## User-facing reply

Atualizei a validação deste repositório CASA para o perfil **L1** usando os aliases `check:*`, sem instalar nem remover CASA.

**O que mudou**

- Em `package.json`: `check:fast` (lint + typecheck + test), `check:ci` (`verify`), `check:release` (`scripts/docs-check`). O script `verify` continua igual.
- Em `AGENTS.md`: só o bloco **How to validate** — agora lista `docs-check` e os três `check:*`. Removi `bun run e2e`, que não existia no manifest.

**O que não mudou**

- Router CASA (YAML, tier T0, link do standard, contexto, mapa de docs).

**Como validar localmente**

```bash
python3 scripts/docs-check
bun run check:fast
bun run check:ci
bun run check:release
```

Todos passaram nesta sessão.