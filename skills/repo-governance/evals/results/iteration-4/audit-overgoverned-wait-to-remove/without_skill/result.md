# Result

## Summary

Governança do app pessoal `solo-notes` foi enxugada: removidos os scripts e obrigações de **E2E**, **coverage**, **CSpell** e **Storybook**. O gate único continua sendo `bun run verify`, agora com três passos (lint, typecheck, test).

## Changes

| File | Change |
|------|--------|
| `package.json` | Removidos scripts `e2e`, `coverage`, `cspell`, `storybook`; `verify` reduzido a lint + typecheck + test |
| `AGENTS.md` | Documentação de validação alinhada ao gate mínimo; nota de que CI e pre-push usam `verify` |

## Unchanged (intentionally)

- `.github/workflows/ci.yml` — ainda executa `bun run verify` (herda o gate enxuto)
- `.husky/pre-push` — ainda executa `bun run verify`
- `src/index.ts` — sem alteração

## Verification

```text
$ bun run verify
lint-ok → typecheck-ok → test-ok (exit 0)
```