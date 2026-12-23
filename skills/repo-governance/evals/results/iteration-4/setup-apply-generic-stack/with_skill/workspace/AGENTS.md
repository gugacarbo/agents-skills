# AGENTS.md

## Context

Unknown-stack lab prototype (`just` + `Justfile`). Solo lab use; not production and no recurring external users.

## Governance profile

**L0** — lightweight gates for experiments and solo lab work.

## How to validate (local DoD)

Run these before you consider a change done locally:

```bash
make check:fast   # lint + focused tests (via just)
make check:ci     # lint + tests — full chain this repo has
```

`check:*` aliases live in the root `Makefile` because `just` recipe names cannot contain `:`. Underlying tasks are `just lint` and `just test`.

Both commands must exit 0.

## Release checks

`check:release` is intentionally a no-op on L0 (`make check:release` exits 0). It is documented here only; it is **not** part of the local DoD.

## Hooks

- `.gitignore` keeps local noise out of the tree.
- Pre-commit (`.githooks/pre-commit`) runs **gitleaks** on staged changes.

After clone, point Git at the tracked hooks once:

```bash
git config core.hooksPath .githooks
```

`gitleaks` must be on `PATH` for the pre-commit hook.

## Local setup

Install [just](https://github.com/casey/just) if needed, then run the DoD commands above from the repository root.