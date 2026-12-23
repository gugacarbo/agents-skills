# Habit tracker

Personal habit-tracking app (Bun + TypeScript). Solo maintainer; no production SLA.

## Setup

```bash
bun install
bun run verify
```

## Scripts

| Script | Purpose |
| ------ | ------- |
| `bun run verify` | Lint, typecheck, and test (CI uses the same) |
| `bun run lint` | Lint placeholder — wire eslint when needed |
| `bun run typecheck` | `tsc --noEmit` |
| `bun run test` | Test placeholder — wire bun test when needed |

Agents: see [AGENTS.md](./AGENTS.md) for repository rules and workflow.