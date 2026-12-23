# Result — rg-eval iter4 without-l1-node

## Status

**Sucesso** — Governança L1 aplicada; DoD local comprovado.

## Perfil e stack

| Campo | Valor |
|-------|--------|
| Repo | `invoice-notes` (Node, `package-lock.json`) |
| Perfil | L1 (aprovado pelo owner) |
| CASA | Não instalado (correto para app pessoal não-CASA) |

## Artefatos criados/alterados

| Arquivo | Função |
|---------|--------|
| `AGENTS.md` | Router, DoD (`check:fast`, `check:ci`), hooks, CI |
| `package.json` | Aliases `check:fast`, `check:ci`, `check:release`; `type: module` |
| `.githooks/pre-commit` | `npm run check:fast` |
| `.githooks/pre-push` | `npm run check:ci` |
| `.github/workflows/ci.yml` | `npm ci` + `npm run check:ci` |
| `README.md` | Ponteiro ao DoD |

## Prova DoD (cwd: workspace)

```
npm run check:fast  → exit 0
npm run check:ci    → exit 0
.githooks/pre-commit → exit 0
```

## Aliases

| Script | Cadeia |
|--------|--------|
| `check:fast` | lint → typecheck → test |
| `check:ci` | lint → typecheck → test → build |
| `check:release` | `check:ci` (fora do bloco DoD em `AGENTS.md`) |

## Notas

- Scripts de validação permanecem stubs (`echo …-ok`) da fixture; os aliases encadeiam o que o manifesto expõe.
- Hooks path configurado localmente na fixture: `core.hooksPath = .githooks`.