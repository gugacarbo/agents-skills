# Transcript — iteration-4 / without-monorepo-clean

## Pedido

Configurar governança do monorepo PHP/Laravel + Bun interno semanal (perfil **L1** aprovado), apresentar plano, gravar arquivos e provar o DoD local.

## Plano (antes da gravação)

1. **Perfil L1** — hook `check:fast`, DoD em `AGENTS.md` com `check:fast` + `check:ci`, CI com o mesmo subconjunto que `check:ci`, alias `check:release` presente mas fora do DoD.
2. **Monorepo, aliases na raiz** — `package.json` na raiz (lockfile Bun) concentra `check:fast` / `check:ci` / `check:release`, encadeando scripts Bun e `composer run` para PHP.
3. **`AGENTS.md`** — contexto do repo, tabela de scripts e bloco “Como validar”.
4. **Enforcement** — `scripts/pre-commit` → `bun run check:fast`; `.github/workflows/ci.yml` → `bun run check:ci` com Bun + PHP 8.3.
5. **Prova** — executar localmente os aliases declarados no DoD.

## Execução

- Criados: `AGENTS.md`, `.github/workflows/ci.yml`, `scripts/pre-commit`, `bin/composer` (fallback quando não há PHP/Composer no PATH; evita recursão ao encadear `composer run`).
- Atualizado: `package.json` com `workspaces`, aliases `check:*` e encadeamento PHP+Bun.
- Hook: symlink `.git/hooks/pre-commit` → `scripts/pre-commit`.

## Prova do DoD

```text
$ cd workspace && bun run check:fast && bun run check:ci && .git/hooks/pre-commit
→ bun lint/typecheck/test + php-lint-ok/php-test-ok + bun-build-ok (via check:ci)
→ exit 0
```

Commit local: `chore: configure L1 repo governance (check aliases, AGENTS, CI, hook)`.