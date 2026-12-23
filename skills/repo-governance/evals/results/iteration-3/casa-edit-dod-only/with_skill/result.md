# Iteration 3 — with-4-casa — result

## AGENTS.md full contents

~~~text
# AGENTS.md

```yaml
casa-repo-id: casa-personal-app
casa-tier: T0
casa-version: 1.13
casa-standard-ref: 96f8d30197ebb7a5ddf11cd47ad14256b1a55767
```

> Standard: https://github.com/atplus-digital/casa-standard (STANDARD.md)
> ROUTER (CASA §4): always loaded, ~150-line cap.

## Context in 5 lines

Personal notes app used weekly by the owner. No external users.

## How to validate (global repo DoD)

```bash
bun run check:fast           # exit 0 — lint, typecheck, focused tests
bun run check:ci             # exit 0 — full unit validation before merge / CI
bun run check:release        # exit 0 — release checks (docs + full validation)
python3 scripts/docs-check   # exit 0 — included in check:release; run alone when editing docs
```

## Docs map

- Validate: `scripts/docs-check`
~~~


## package.json scripts

```json
{
	"name": "casa-personal-app",
	"private": true,
	"scripts": {
		"lint": "echo lint-ok",
		"typecheck": "echo typecheck-ok",
		"test": "echo test-ok",
		"verify": "bun run lint && bun run typecheck && bun run test",
		"check:fast": "bun run lint && bun run typecheck && bun run test",
		"check:ci": "bun run verify",
		"check:release": "python3 scripts/docs-check && bun run verify"
	}
}
```

## CASA YAML / router changed?

- **YAML block** (`casa-repo-id`, `casa-tier`, `casa-version`, `casa-standard-ref`): **unchanged**
- **ROUTER** (standard pointer, context, docs map): **unchanged**
- **How to validate (DoD) block only**: **updated** to `check:*` aliases (permitted on CASA repos)

## Commands run

| Command | Exit |
| --- | --- |
| `bun run check:fast` | 0 |
| `bun run check:ci` | 0 |
| `bun run check:release` | 0 |
| `python3 scripts/docs-check` | 0 |

## Final user-facing answer

### 1. Mode and suggested profile, with evidence

**Mode:** Complete/Promote (validation aliases + DoD). **Profile:** `L1` (owner-confirmed). Evidence: personal app used weekly, solo owner, no external users — matches `L1` personal tool, not production `L2`.

### 2. Plan (applied)

| Item | Choice |
| --- | --- |
| Alias host | `package.json` (Bun + `bun.lock`) |
| `check:fast` | `lint` + `typecheck` + `test` |
| `check:ci` | `verify` (full lint + typecheck + unit) |
| `check:release` | `scripts/docs-check` + `verify` (no separate `e2e` script exists) |
| Kept | `verify` legacy name |
| DoD | `check:fast`, `check:ci`, `check:release`, plus standalone `docs-check` |
| CASA | Router/YAML untouched; only DoD block edited |
| Hooks / CI | None in repo — not added |

### 3. Authorization status

**Applied** — owner approved `L1` and authorized write.

### 4. Proof

All local DoD commands exited 0 (~581 ms total).

Validação do repositório CASA atualizada para os aliases `check:*` no perfil **L1**:

- **`bun run check:fast`** — lint, typecheck e testes focados
- **`bun run check:ci`** — validação completa de merge/CI (via `verify`)
- **`bun run check:release`** — `docs-check` + validação completa
- **`python3 scripts/docs-check`** — mantido no DoD para edição de docs

O bloco YAML CASA e o restante do router não foram alterados. `verify` foi preservado. O comando `bun run e2e` saiu do DoD porque não existe script `e2e` no `package.json`.