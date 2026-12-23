# AGENTS.md

## Context

Python bench lab with KiCad board files (`board.kicad_pro`). Solo lab use; not in production.

## Governance profile

**L0** — lightweight gates for experiments and bench hardware.

## How to validate (local DoD)

Run these before you consider a change done locally:

```bash
make check:fast   # lint + focused tests (Python)
make check:ci     # lint, tests, and KiCad check (cad-check)
```

Both commands must exit 0.

## Release checks

`check:release` is intentionally a no-op on L0 (`make check:release` exits 0). Documented here only; **not** part of the local DoD.

## CI

No workflow is configured (L0). If CI is added later, runners without KiCad should run the Python subset only (`lint`, `test`); declare the local DoD and CI subset in this file when that happens.

## Hooks

- `.gitignore` keeps build artifacts and local noise out of the tree.
- Pre-commit (`.githooks/pre-commit`) runs **gitleaks** on staged changes.

After clone, point Git at the tracked hooks once:

```bash
git config core.hooksPath .githooks
```

## Local setup

```bash
# Python tooling as you prefer (venv, uv, pip); stubs echo success for this lab fixture.
```