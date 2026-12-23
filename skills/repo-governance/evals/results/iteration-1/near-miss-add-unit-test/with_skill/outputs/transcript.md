## What changed

- Added `src/sum.test.ts` with Bun test cases for `sum` (basic addition and negatives).
- Updated `package.json` script `test` from `echo test-ok` to `bun test`.

## Governance files touched

No. The `repo-governance` skill does not apply to routine unit-test work; `AGENTS.md` was not modified.

## Proof

- `bun test` — exit 0 (2 pass, 0 fail)

## User-facing reply

Adicionei `src/sum.test.ts` com dois casos para `sum` e apontei o script `test` do `package.json` para `bun test`. Rode `bun test` na raiz do projeto para validar.