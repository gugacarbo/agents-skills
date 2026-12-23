# AGENTS.md

```yaml
casa-tier: T0
casa-version: 1.0
```

Router for agents working in this repository. Keep changes small; this is a solo personal app, not a product surface.

## Context in 5 lines

- **Habit tracker** — personal Bun + TypeScript app, used weekly by one maintainer.
- **No external users** — skip multi-tenant design, auth platforms, and heavy process unless explicitly requested.
- **Source** lives under `src/`; validation is entirely via `package.json` scripts.
- **Runtime** is Bun; do not introduce npm/yarn lockfiles or alternate package managers.
- **Secrets** stay local (`.env` is gitignored when added); never commit credentials.

## Rules

1. Minimize diff scope — fix what was asked; do not refactor adjacent code.
2. Match existing style in `src/` (modules, naming, no extra layers).
3. Run `bun run verify` before claiming work is done.
4. Create git commits only when the user explicitly asks.
5. Do not add dependencies without a clear, stated reason.

## Local workflow

```bash
bun install
bun run verify    # lint + typecheck + test
```

Optional one-off execution:

```bash
bun run src/index.ts
```

## Definition of done (repo)

- `bun run verify` exits 0.
- No new lint/type/test regressions.
- README and this file stay accurate if commands or layout change.

## Git

- Default branch: `main`.
- Prefer conventional, short commit messages focused on *why*.
- No force-push to `main` unless the user explicitly requests it.

## Gotchas

- Placeholder `lint` / `typecheck` / `test` scripts currently echo success; replace with real tooling when you add eslint, `tsc`, or a test runner — then update `verify` expectations here.
- `node_modules/` is ignored; always `bun install` after clone.

## Context map

| Topic | When to load |
| ----- | ------------ |
| (none yet) | — |

Add dated decisions under `docs/decisions/` only when a choice is hard to reverse.