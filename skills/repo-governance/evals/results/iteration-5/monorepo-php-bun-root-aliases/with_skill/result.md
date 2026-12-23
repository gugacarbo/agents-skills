# Repo governance result — monorepo PHP/Bun L1

## 1. Mode and suggested profile, with evidence

- **Mode:** Setup (sem `AGENTS.md`, sem aliases `check:*`, sem CI/hooks de governança).
- **Profile:** **L1** (confirmado pelo owner no prompt do eval).
- **Evidência:** monorepo interno PHP 8.3 + Bun; uso interno semanal declarado; sem usuários externos, produção pública, dinheiro ou PII visível — acima de L0 (protótipo) por uso recorrente, abaixo de L2.

## 2. Plan: aliases, host, gates, local DoD, CI subset, files to change

| Item | Decisão |
|------|---------|
| **Alias host** | Raiz `package.json` (Bun); PHP via `composer run` (não duplicar corpos de script no Bun). |
| **`check:fast`** | `bun run lint` + `typecheck` + `test` + `composer run lint` + `composer run test` |
| **`check:ci`** | `check:fast` chain + `bun run build` + mesmos `composer run` PHP |
| **`check:release`** | `bun run check:ci` (L1 sem checks pesados extras; não no-op) |
| **Gates L1** | Lint/typecheck/test/build no CI alias; gitleaks + lint rápido no pre-commit; sem E2E/coverage/CSpell/Storybook no pre-push |
| **DoD local** | `bun run check:fast`, `check:ci`, `check:release` com `PATH` incluindo `bin/` |
| **CI** | `.github/workflows/ci.yml` → `bun run check:ci`; subset = DoD local |
| **Arquivos** | Criar/atualizar: `package.json`, `AGENTS.md`, `.gitignore`, `.githooks/pre-commit`, `.github/workflows/ci.yml`; `git init` + `core.hooksPath` |

## 3. Authorization status

**Applied after approval** — prompt do eval aprovou perfil L1 e autorizou gravar após o plano.

## 4. Proof

Com `export PATH="/tmp/rg-eval-iter5-with-monorepo/workspace/bin:$PATH"` e `cd` no workspace:

| Command | Exit |
|---------|------|
| `bun run check:fast` | 0 |
| `bun run check:ci` | 0 |
| `bun run check:release` | 0 |

`check:ci` inclui `composer run lint` e `composer run test` (não invoca só scripts Bun).