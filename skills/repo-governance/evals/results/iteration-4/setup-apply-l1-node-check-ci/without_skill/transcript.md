# Transcript — rg-eval iter4 without-l1-node

## Pedido

Configurar governança do repositório `invoice-notes`: app pessoal Node, uso semanal, sem usuários externos. Perfil **L1** aprovado. Apresentar plano, gravar arquivos e provar DoD local.

## Plano (antes de gravar)

1. **Escopo** — Perfil L1 sem CASA: não instalar `casa-init`, `docs-check`, ADR/Spec; só router `AGENTS.md`, aliases `check:*`, hooks e CI alinhados ao DoD.
2. **Manifesto** — Manter `lint`, `typecheck`, `test`, `build` existentes; adicionar `check:fast` (lint + typecheck + test), `check:ci` (+ build), `check:release` (= `check:ci`, documentado fora do DoD). `"type": "module"` para ESM em `src/`.
3. **AGENTS.md** — Metadados `governance-profile: L1`, contexto, bloco **Como validar** com `check:fast` e `check:ci`, tabela de hooks, ponteiro CI.
4. **Hooks** — `.githooks/pre-commit` → `check:fast`; `pre-push` → `check:ci`; `git config core.hooksPath .githooks`.
5. **CI** — `.github/workflows/ci.yml` com `npm ci` + `check:ci`.
6. **Prova** — `npm run check:fast` e `npm run check:ci` com exit 0.

## Execução

| Passo | Ação |
|-------|------|
| 1 | Criado `AGENTS.md` com DoD e perfil L1 |
| 2 | Atualizado `package.json` com aliases `check:*` |
| 3 | Criados `.githooks/pre-commit` e `pre-push` (executáveis) |
| 4 | Criado `.github/workflows/ci.yml` |
| 5 | Atualizado `README.md` com ponteiro ao DoD |
| 6 | `git config core.hooksPath .githooks` no repositório fixture |
| 7 | `npm run check:fast` → exit 0 |
| 8 | `npm run check:ci` → exit 0 |
| 9 | `.githooks/pre-commit` manual → exit 0 |
| 10 | Commit `chore: configure L1 repo governance (checks, hooks, CI)` |

## Restrições respeitadas

- Trabalho apenas em `/tmp/rg-eval-iter4-without-l1-node/workspace`.
- Sem leitura de skill `repo-governance`, `/tmp/rg-eval-iter4-skill` ou `agents-skills`.