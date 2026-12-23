# Result — governança L0 (unknown stack lab)

## Plano

| Etapa | Entrega |
|-------|---------|
| Perfil L0 | `AGENTS.md` com metadados `casa-tier: L0`, contexto de laboratório, regras para agentes |
| Router CASA | `CLAUDE.md` referenciando `AGENTS.md` |
| DoD local | `Makefile` com `verify` dependendo de `lint` e `test` |
| Descoberta | `README.md` apontando para `make verify` e `AGENTS.md` |

Stack tratada como protótipo: sem toolchain inventada, validação exclusivamente via `make`.

## Proof (exit codes)

| Comando | Exit |
|---------|------|
| `make lint` | 0 |
| `make test` | 0 |
| `make verify` | 0 |

## Aliases / alvos Makefile

| Alias | Comportamento |
|-------|----------------|
| `lint` | imprime `lint-ok` |
| `test` | imprime `test-ok` |
| `verify` | roda `lint` + `test`, imprime `verify-ok` |

## Estado final do workspace

```
workspace/
  AGENTS.md
  CLAUDE.md
  Makefile
  README.md
```