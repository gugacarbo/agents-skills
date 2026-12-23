# Transcript — setup-apply-l0-after-approval (iter4, without L0 skill)

## Tarefa do usuário

> Configure a governança deste repositório. É um protótipo de laboratório; ninguém mais usa. O perfil L0 está aprovado. Depois de apresentar o plano, pode gravar os arquivos e provar o DoD local.

## Estado inicial

- Repo Bun mínimo: `package.json` com `lint`, `typecheck`, `test` (stubs echo), `src/index.ts`, `.gitignore`.
- Sem `AGENTS.md`, sem aliases `check:*`, sem documentação de governança.

## Plano apresentado (antes de gravar)

1. **Perfil L0** — risco baixo, lab solo; sem CASA completo, sem CI obrigatório, sem hooks neste recorte.
2. **`AGENTS.md`** — contexto, perfil L0 aprovado, DoD local listando apenas `check:fast` e `check:ci`.
3. **`docs/governance.md`** — registro do perfil e do `check:release` como no-op fora do DoD.
4. **`package.json`** — aliases:
   - `check:fast` → lint + typecheck + test
   - `check:ci` → mesmo que fast (sem build; adequado a L0)
   - `check:release` → no-op com exit 0
5. **Prova** — executar os comandos do DoD em `AGENTS.md`.

## Ações executadas

| Passo | Resultado |
| --- | --- |
| Criar `AGENTS.md` | OK |
| Criar `docs/governance.md` | OK |
| Atualizar `package.json` com `check:*` | OK |
| `bun run check:fast` | exit 0 |
| `bun run check:ci` | exit 0 |
| `bun run check:release` (fora do DoD, documentado) | exit 0 |

## Arquivos gravados

- `AGENTS.md`
- `docs/governance.md`
- `package.json` (scripts `check:fast`, `check:ci`, `check:release`)

## O que foi deixado de fora (L0)

- Workflow GitHub Actions
- pre-commit / pre-push hooks
- ADRs, `docs/context/`, spellcheck, coverage bloqueante