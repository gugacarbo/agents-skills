# Bun

Detect Bun when `bun.lock` or `bun.lockb` is present. A `package.json` without
those lockfiles is Node, not Bun.

## Aliases

Host: `package.json` scripts.

Map existing scripts; do not invent a runner the repo does not have:

- `check:fast`: existing lint + typecheck + focused tests
- `check:ci`: the full existing validation chain (lint, typecheck, tests, and
  build when present). Missing `build` does not justify a test-only alias.
- `check:release`: profile rules in `references/profiles.md`. On `L1`/`L2` this
  is not a no-op.

Keep old names such as `verify`.

## Commands

Prefer `bun run <script>` in `AGENTS.md` and CI. Use `bun install` for setup
only when the plan includes it.
