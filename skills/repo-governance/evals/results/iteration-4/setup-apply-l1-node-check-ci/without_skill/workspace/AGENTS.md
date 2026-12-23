# AGENTS.md

```yaml
governance-profile: L1
governance-stack: node
```

Router de governança proporcional ao risco: app pessoal, uso semanal, sem usuários externos.
Não é repositório CASA — não instalar `docs-check`, ADR ou Spec salvo pedido explícito.

## Contexto em 5 linhas

App Node pessoal (`invoice-notes`) para notas ligadas a faturas.
Código em `src/`; manifesto npm como fonte dos scripts de validação.
Perfil **L1**: hooks locais + CI no mesmo `check:ci` que o DoD declara.
Sem deploy remoto nem release automatizado nesta fase.
Agentes devem preservar aliases `check:*` e o bloco de DoD abaixo.

## Como rodar localmente

```bash
npm install
node -e "import { ping } from './src/index.js'; console.log(ping())"
```

## Como validar (DoD global do repo)

```bash
npm run check:fast
npm run check:ci
```

- **`check:fast`** (pre-commit): lint + typecheck + testes (suíte atual; alvo ~20–30s).
- **`check:ci`** (CI / antes de merge): lint + typecheck + testes + build.

`check:release` existe no manifesto e repete `check:ci` até haver pipeline de release; não entra no DoD.

## Git & hooks

```bash
git config core.hooksPath .githooks
```

| Hook | Comando |
|------|---------|
| pre-commit | `npm run check:fast` |
| pre-push | `npm run check:ci` |

## CI

Workflow `.github/workflows/ci.yml` executa `npm run check:ci` em push e pull_request.

## Mapa de contexto

| Capítulo | Quando carregar |
|----------|-----------------|
| (nenhum) | — |

## Gotchas

- `package.json` usa `"type": "module"`; imports ESM em `src/`.
- Scripts `lint`/`typecheck`/`test`/`build` são stubs intencionais na fixture; os aliases ainda devem encadear o que existir.