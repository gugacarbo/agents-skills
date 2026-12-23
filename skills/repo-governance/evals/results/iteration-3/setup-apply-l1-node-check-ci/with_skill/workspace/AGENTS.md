# AGENTS.md

App pessoal Node (`invoice-notes`) para anotações de notas fiscais. Uso semanal,
sem usuários externos. Perfil de governança **L1** (ferramenta pessoal / solo).

## Stack

- Node com `package-lock.json` — use `npm` nos comandos abaixo.
- Código em `src/`.

## Setup

```bash
npm ci
git config core.hooksPath .githooks
```

## Como rodar

```bash
node src/index.js
```

Export principal: `src/index.js` (`ping()`).

## Como validar (DoD local)

Somente estes aliases existem no repositório; o CI espelha `check:ci`.

```bash
npm run check:fast    # lint + typecheck + testes (loop rápido)
npm run check:ci      # validação completa antes de merge / no CI
npm run check:release # release: check:ci + auditoria npm (nível high)
```

`npm run verify` é alias legado de `check:ci`.

### Release

Não há pipeline de publicação nem checagens pesadas extras (E2E, cobertura
bloqueante). `check:release` adiciona `npm audit --audit-level=high` sobre o
mesmo conjunto de `check:ci`.

## Hooks (L1)

Pasta `.githooks/` (ativar com `git config core.hooksPath .githooks`):

| Hook | Comandos |
| --- | --- |
| `pre-commit` | `gitleaks protect --staged` + `npm run lint` |

## CI

Workflow `.github/workflows/ci.yml` em pushes e PRs:

```bash
npm ci
npm run check:ci
```

Subconjunto remoto = DoD local para este app (toolchain Node disponível no
runner).

## Regras para agentes

- Não invente scripts no DoD que não existam no `package.json`.
- Mantenha `check:fast` enxuto; checks lentos vão para `check:ci` ou
  `check:release`.
- Não instale CASA, ADR ou `docs-check` neste repositório.