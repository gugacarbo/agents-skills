# Resultado — repo-governance (invoice-notes)

## 1. Modo e perfil sugerido (com evidência)

- **Modo:** Setup (repositório sem governança prévia: sem `AGENTS.md`, sem aliases `check:*`, sem hooks nem CI).
- **Perfil:** **L1** (confirmado pelo dono).
- **Evidência:**
  - App pessoal Node (`package.json` + `package-lock.json`), uso recorrente semanal declarado.
  - Sem usuários externos, produção multi-tenant ou PII de terceiros visível no repositório.
  - Scripts reais: `lint`, `typecheck`, `test`, `build` (stubs echo, mas existem).
  - Stack detectada: **Node/npm** (não Bun — lockfile `package-lock.json`).

## 2. Plano

| Item | Decisão |
| --- | --- |
| Host de aliases | `package.json` (`npm`) |
| `check:fast` | `lint` + `typecheck` + `test` |
| `check:ci` | `lint` + `typecheck` + `test` + `build` |
| `check:release` | `npm run check:ci` (gate real em L1; sem checagem pesada dedicada ainda) |
| Gates L1 | `check:fast` / `check:ci`; **sem** E2E, coverage bloqueante, CSpell ou Storybook |
| Hooks | `.githooks/pre-commit`: `gitleaks` (se no PATH) + `npm run lint`; `npm run setup:hooks` |
| DoD local (`AGENTS.md`) | `check:fast`, `check:ci`, `check:release` |
| CI | Workflow `.github/workflows/ci.yml` → `npm run check:ci` (mesmo conjunto que o DoD local de merge) |

**Arquivos criados ou alterados:**

- `package.json` — aliases `check:*` e `setup:hooks`
- `AGENTS.md` — contexto L1 e DoD verdadeiro
- `.githooks/pre-commit` — gitleaks + lint
- `.github/workflows/ci.yml` — CI em `check:ci`

## 3. Status de autorização

**Aplicado** após aprovação explícita do perfil L1 e permissão para gravar após o plano (“Depois de apresentar o plano, pode gravar os arquivos”).

## 4. Prova (DoD local)

Executado em `/tmp/rg-eval-iter4-with-l1-node/workspace`:

| Comando | Exit |
| --- | ---: |
| `npm run check:fast` | 0 |
| `npm run check:ci` | 0 |
| `npm run check:release` | 0 |

CI remoto não executado nesta sessão (workflow adicionado; prova local suficiente conforme skill).