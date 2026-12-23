# AGENTS.md

Monorepo interno: PHP (`composer.json`, `src/`) + front Bun na raiz (`package.json`).
Pacote `apps/web/package.json` é placeholder sem scripts; validação fica na raiz.

Perfil de governança: **L1** (ferramenta interna, uso recorrente semanal, sem usuários externos).

## Contexto

- **Stack:** PHP 8.3 (Composer scripts) + Bun (`bun.lock` na raiz).
- **Risco:** uso interno; sem produção pública, PII em escala ou dinheiro no escopo atual.

## Como rodar localmente

```bash
bun install   # quando houver dependências JS
composer install   # quando houver dependências PHP
```

## Como validar (DoD local — L1)

Somente estes aliases existem no repositório:

```bash
bun run check:fast    # lint + typecheck + testes (PHP + Bun)
bun run check:ci      # validação completa antes de merge / CI
bun run check:release # checagens de release (hoje = mesma cadeia que check:ci)
```

Exit 0 em todos é o gate local.

## CI

Workflow: `.github/workflows/ci.yml` executa `bun run check:ci` em push/PR.
O runner instala PHP e Bun; o subset de CI equivale ao DoD local para este repo.

## Hooks (L1)

- **Commit:** gitleaks + lint leve (Composer + Bun).
- Instalação: `git config core.hooksPath scripts` (o diretório `scripts/` contém `pre-commit`).

## Gates fora do escopo (L1)

Sem CSpell, E2E, Storybook, cobertura bloqueante ou scan de secrets no CI até promoção a L2 ou pedido explícito.

## Mapa

| Caminho | Papel |
| --- | --- |
| `composer.json` | scripts PHP: `lint`, `test` (`composer run …`) |
| `package.json` | scripts Bun, espelhos `php:*` dos scripts Composer, aliases `check:*` na raiz |
| `apps/web/` | app web (scripts futuros) |
| `src/` | código PHP |