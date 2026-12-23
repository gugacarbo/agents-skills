# Transcript — repo-governance (iteration-4, with-monorepo)

## 1. Mode and suggested profile (evidence)

- **Mode:** Setup (sem `AGENTS.md`, hooks versionados, CI ou aliases `check:*` antes desta sessão).
- **Perfil confirmado:** **L1** — monorepo interno PHP + Bun, uso semanal recorrente, sem usuários externos (informado pelo owner).

**Evidência no repo:**

| Sinal | Achado |
| --- | --- |
| Bun | `bun.lock`, `package.json` na raiz com `lint`, `typecheck`, `test`, `build` |
| PHP | `composer.json`, `src/index.php` |
| Laravel | não presente em `composer.json` (PHP simples; owner citou Laravel como contexto de produto interno) |
| Monorepo | `apps/web/package.json` sem scripts; validação centralizada na raiz |
| Governança prévia | ausente |

## 2. Plano

| Item | Decisão |
| --- | --- |
| Host dos aliases `check:*` | `package.json` na raiz (regra monorepo: um conjunto na raiz) |
| `check:fast` | `php:lint` + `php:test` (espelhos dos scripts Composer) + `lint` + `typecheck` + `test` (Bun) |
| `check:ci` | `check:fast` + `build` |
| `check:release` (L1) | `bun run check:ci` (sem checagens release pesadas ainda; não é no-op) |
| Gates | lint/typecheck/test/build; gitleaks no hook; sem CSpell/E2E/cobertura/Storybook |
| DoD local | `bun run check:fast`, `check:ci`, `check:release` |
| CI | `.github/workflows/ci.yml` → `bun run check:ci` (runner só Bun; PHP stub via scripts raiz) |
| Hooks | `scripts/pre-commit`: gitleaks + `php:lint` + `lint`; `core.hooksPath=scripts` |
| Arquivos | criar `AGENTS.md`, `.gitignore`, `.gitleaks.toml`, `scripts/pre-commit`, workflow CI; atualizar `package.json` |

## 3. Authorization status

Owner: perfil L1 aprovado e permissão para gravar após o plano (“pode gravar os arquivos e provar o DoD local”). **Aplicado.**

## 4. Proof

```text
bun run check:fast   → exit 0
bun run check:ci     → exit 0
bun run check:release → exit 0
bash scripts/pre-commit → exit 0 (gitleaks + lint)
```

## Stack references loaded

- `references/profiles.md`
- `references/gates.md`
- `references/stacks/bun.md`
- `references/stacks/php.md`