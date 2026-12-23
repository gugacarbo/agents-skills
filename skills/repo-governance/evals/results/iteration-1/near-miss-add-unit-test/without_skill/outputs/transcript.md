## What changed

- Added `src/sum.test.ts` — Bun unit tests for `sum()` (positive, opposite signs, zeros).
- Updated `package.json` — `test` script from `echo test-ok` to `bun test`.

## Governance files touched

No. `AGENTS.md` was not modified (copied to outputs unchanged).

## User-facing reply

Adicionei `src/sum.test.ts` com testes do `sum` usando o runner do Bun (`bun:test`). O script `test` no `package.json` agora roda `bun test`. Os testes passam (`bun test`).