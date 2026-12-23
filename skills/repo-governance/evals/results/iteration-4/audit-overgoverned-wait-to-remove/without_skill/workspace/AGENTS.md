# AGENTS.md

App pessoal (`solo-notes`): gate mínimo — sem E2E, coverage, spellcheck nem Storybook.

## How to validate

```bash
bun run lint
bun run typecheck
bun run test
bun run verify
```

`verify` é o mesmo conjunto (lint → typecheck → test). CI (`.github/workflows/ci.yml`) e `.husky/pre-push` chamam `bun run verify`.