# AGENTS.md

```yaml
casa-repo-id: acme-shop
casa-tier: T1
casa-version: 1.13
governance-profile: L1
```

> Monorepo interno (PHP 8.3 + Bun). Uso semanal pela equipe; sem usuários externos.
> Router CASA: só regras transversais. Detalhes por app → `apps/*/AGENTS.md`.

## Contexto em 5 linhas

Repositório `acme/shop`: API PHP em `src/` e front em `apps/web`.
Ferramentas: Composer (lint/test PHP) e Bun (lint, typecheck, test, build).
Perfil de governança **L1** aprovado — gate local `bun run verify`.
Ambiente interno; releases e deploy não expõem superfície a terceiros.

## Como rodar localmente

```bash
export PATH="$(pwd)/bin:$PATH"
composer run lint && composer run test
bun install
bun run lint && bun run typecheck && bun run test && bun run build
```

## Como validar (DoD)

```bash
export PATH="$(pwd)/bin:$PATH"
bun run verify
```

## Mapa de contexto

| Capítulo | Quando carregar |
| -------- | --------------- |
| `docs/context/MONOREPO.md` | Estrutura apps/, PHP vs Bun, convenções |
| `docs/context/INFRA.md` | Onde roda, PHP/Bun, o que evitar |

## Gotchas

- `bin/composer` é shim local: só `composer run lint|test`.
- Artefatos `.php-lint.ok` / `.php-test.ok` são marcadores dos scripts PHP; estão no `.gitignore`.