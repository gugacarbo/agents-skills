# AGENTS.md

## Context

Bun lab prototype. No external users; not in production or recurring daily use.

## Governance profile

**L0** — lightweight gates for experiments and solo lab work.

## How to validate (local DoD)

Run these before you consider a change done locally:

```bash
bun run check:fast   # lint, typecheck, focused tests
bun run check:ci     # full validation chain (lint, typecheck, tests)
```

Both commands must exit 0.

## Release checks

`check:release` is intentionally a no-op on L0 (`bun run check:release` exits 0). It is documented here only; it is **not** part of the local DoD.

## Hooks

- `.gitignore` keeps dependencies and local noise out of the tree.
- Pre-commit (`.githooks/pre-commit`) runs **gitleaks** on staged changes.

After clone, point Git at the tracked hooks once:

```bash
git config core.hooksPath .githooks
```

## Local setup

```bash
bun install
```