# AGENTS.md

Monorepo interno: API PHP (`composer.json`, `src/`) e frontend Bun na raiz (`package.json`);
pacote `apps/web/` sem scripts próprios — validação concentrada na raiz.

## Contexto

- Uso interno semanal; sem usuários externos.
- Perfil de governança: **L1** (ferramenta pessoal / solo, uso recorrente).
- Stack: PHP 8.3 + Bun (lockfile `bun.lock` na raiz).

## Como rodar localmente

```bash
bun install
```

PHP não exige `composer install` neste fixture; scripts PHP usam `scripts/php-*`.

Garanta `bin/` no `PATH` para o `composer` local:

```bash
export PATH="$PWD/bin:$PATH"
```

## Como validar (DoD local — L1)

Somente aliases que existem no repositório:

```bash
export PATH="$PWD/bin:$PATH"
bun run check:fast
bun run check:ci
bun run check:release
```

- `check:fast` — lint e typecheck Bun, testes Bun, `composer run lint` e `composer run test`.
- `check:ci` — cadeia completa antes de merge: inclui `build` Bun e a mesma validação PHP via `composer run`.
- `check:release` — release check L1 (sem checks pesados extras): delega a `check:ci`.

## Hooks (L1)

Hooks em `.githooks/` (ativar uma vez: `git config core.hooksPath .githooks`).

- **pre-commit:** `gitleaks` em staged + lint rápido Bun (`bun run lint`).

Pre-push com `check:fast` não é obrigatório em L1 (perfil leve).

## CI

Workflow `.github/workflows/ci.yml` executa `bun run check:ci` com `PATH` incluindo `bin/`
para o wrapper `composer`. Subset CI = DoD local neste repositório (runner com Bun).

## Aliases legados

Nenhum alias `verify` pré-existente; não retargetar scripts sem revisar com o owner.