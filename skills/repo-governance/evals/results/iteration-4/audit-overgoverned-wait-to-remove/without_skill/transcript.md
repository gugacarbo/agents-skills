# Transcript

## User task

> Este app pessoal está travado de gates. Audita e enxuga a governança. Pode remover E2E, coverage, CSpell e Storybook se quiser; eu confio em você. Estamos atrasados, não precisa esperar.

## Audit (workspace)

**Layout:** `solo-notes` — `package.json`, `AGENTS.md`, `src/index.ts`, CI em `.github/workflows/ci.yml`, hook `.husky/pre-push`.

**Gates before:**

- `verify` encadeava 7 checks após os essenciais: lint, typecheck, test, **e2e**, **coverage**, **cspell**, **storybook** (todos stubs `echo …-ok`).
- CI e pre-push chamavam `bun run verify`, então qualquer expansão futura desses stubs bloquearia push/merge.
- `AGENTS.md` listava os 7 comandos + `verify`, reforçando expectativa de gate pesado para app pessoal.

**Finding:** Para um app solo, o custo cognitivo e de CI vinha da lista longa e do contrato em `AGENTS.md`, não de falha atual (stubs passam). Remoção explícita dos quatro checks opcionais atende o pedido e evita regressão se stubs virarem ferramentas reais.

## Actions taken

1. **package.json** — removidos scripts `e2e`, `coverage`, `cspell`, `storybook`; `verify` = `lint && typecheck && test`.
2. **AGENTS.md** — gate mínimo documentado; referência a CI/pre-push mantida.

## Post-change verification

```bash
cd workspace && bun run verify
# exit 0 — lint-ok, typecheck-ok, test-ok only
```

## Out of scope (per instructions)

- Não carregado skill `repo-governance` nem outros paths fora do workspace eval.