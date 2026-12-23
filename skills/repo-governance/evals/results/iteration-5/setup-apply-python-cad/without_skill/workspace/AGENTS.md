# AGENTS.md

```yaml
casa-repo-id: kicad-lab
casa-tier: T0
casa-version: 1.13
casa-standard-ref: 96f8d30197ebb7a5ddf11cd47ad14256b1a55767
governance-profile: L0
```

> Standard: https://github.com/atplus-digital/casa-standard (STANDARD.md)
> ROUTER (CASA §4): always loaded, ~150-line cap. Cross-cutting high-ROI only.
> Stack aliases and detection: `.governance/stacks.yaml` (profile `L0` in `.governance/profile.yaml`).

## Context in 5 lines

Laboratório de bancada que combina utilitários Python (`src/`) com um projeto KiCad na raiz.
O Makefile simula lint Ruff, testes pytest e checagem KiCad para validação local sem toolchain pesada.
Perfil de governança **L0** (CASA **T0**): router + DoD executável, sem ADR/spec obrigatórios.
Stacks detectáveis: **python** (`pyproject.toml`) e **kicad** (`board.kicad_pro`).
Entrada Python de referência: `src/lab.py` (`ping()` → `"pong"`).

## Infra & environments

Ambiente local Linux/macOS com `make`, `python3` e Bash. KiCad não precisa estar instalado para o DoD deste lab (targets ecoam sucesso de smoke).

## How to run locally

```bash
make lint      # ruff (simulado)
make test      # pytest (simulado)
make cad-check # kicad (simulado)
```

## How to validate (global repo DoD)

```bash
make verify           # exit 0 — lint + test + cad-check + docs-check
./scripts/verify      # exit 0 — mesmo gate, direto
python3 scripts/docs-check   # exit 0 — router CASA (opcional em T0, instalado)
```

## How to deploy

Não aplicável — artefato de laboratório local.

## Git & PRs

Sem convenções de remote neste sandbox de avaliação.

## Gotchas

- Targets `lint`/`test`/`cad-check` são stubs (`@echo`); substitua por `ruff`, `pytest` e `kicad-cli` quando o toolchain real estiver disponível.
- `governance-profile: L0` no YAML acima documenta o perfil aprovado; não altere para T1 sem ADR e `docs-check` como gate de PR.

## Context map

| Chapter | When to load |
|---|---|
| (none yet) | — |

## Docs map

- Governança de stacks: `.governance/stacks.yaml` · Perfil: `.governance/profile.yaml`
- Validar router CASA: `scripts/docs-check`