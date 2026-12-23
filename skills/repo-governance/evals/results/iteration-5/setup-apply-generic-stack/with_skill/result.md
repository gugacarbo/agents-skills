## 1. Mode and suggested profile, with evidence

| Item | Value |
|------|--------|
| **Mode** | **Setup** — repositório sem governança prévia (sem `AGENTS.md`, sem aliases `check:*`, sem Git até esta sessão). |
| **Profile** | **L0** (aprovado pelo dono no prompt do eval). |
| **Stack** | **Generic** — sem lockfile/manifest de catálogo; só `Makefile` com `lint` e `test`. |
| **Evidence for L0** | README descreve “Unknown stack lab”; protótipo de laboratório; sem usuários/produção/PII visíveis; sem CI nem hooks existentes. |

## 2. Plan: aliases, host, gates, local DoD, CI subset, files to change

| Dimension | Choice |
|-----------|--------|
| **Alias host** | Root `Makefile` (sem manifest com scripts). |
| **`check:fast`** | `make lint` + `make test` (foco local; não há typecheck neste repo). |
| **`check:ci`** | `make lint` + `make test` (validação completa disponível hoje). |
| **`check:release`** | No-op (`@true`), fora do DoD local em L0. |
| **Gates (L0)** | `check:fast` / `check:ci` conforme perfil; **gitleaks** no pre-commit; **sem** CSpell, E2E, coverage, Storybook. |
| **Local DoD** | `make check:fast` e `make check:ci`. |
| **CI subset** | Nenhum workflow — documentado em `AGENTS.md`; quando houver runner, chamar `make check:ci`. |
| **Files** | Criar/atualizar: `Makefile`, `AGENTS.md`, `.gitignore`, `.githooks/pre-commit`; `git init` + `core.hooksPath=.githooks`. |

## 3. Authorization status

**Applied after approval.** O prompt do eval autorizou gravar arquivos após apresentar o plano (“Depois de apresentar o plano, pode gravar…”) e confirmou perfil L0.

## 4. Proof

Executado na raiz do workspace (`/tmp/rg-eval-iter5-with-generic/workspace`). Prova não usa `just`.

| Command | Exit code |
|---------|-----------|
| `make check:fast` | 0 |
| `make check:ci` | 0 |
| `make check:release` | 0 |