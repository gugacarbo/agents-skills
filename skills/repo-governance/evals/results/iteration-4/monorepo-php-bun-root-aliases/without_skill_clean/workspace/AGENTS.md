# AGENTS.md

## Contexto

Monorepo interno **acme/shop**: API PHP na raiz (`src/`) e app web Bun em `apps/web/`.
Uso semanal, time interno, sem usuários externos. Perfil de governança **L1** (aprovado).

## Como validar (DoD local)

```bash
bun run check:fast   # antes de cada commit (hook)
bun run check:ci     # gate completo local; subconjunto idêntico no CI
```

O alias `check:release` existe na raiz para promoções futuras; não faz parte do DoD em L1.

## Scripts úteis

| Comando | Uso |
| -------- | ----- |
| `bun run lint` | Lint JS/TS na raiz |
| `bun run typecheck` | Typecheck na raiz |
| `bun run test` | Testes Bun na raiz |
| `bun run build` | Build do front (incluído em `check:ci`) |
| `composer run lint` | Lint PHP (`bin/composer` na frente do PATH se o Composer global não estiver instalado) |
| `composer run test` | Testes PHP |

## CI

O workflow `.github/workflows/ci.yml` executa `bun run check:ci` (PHP + Bun no runner).

## Git

Convencional Commits. Não commitar em `main` sem `check:ci` verde.