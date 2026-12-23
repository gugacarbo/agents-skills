# Python

Detect Python from `pyproject.toml`, `requirements.txt`, or `setup.cfg`.

## Aliases

If `pyproject.toml` or another native manifest already exposes scripts, add
`check:*` there. If a `Makefile` or `justfile` already owns the commands, add
the aliases there. Otherwise create a root `Makefile`.

Map existing tools only (`ruff`, `mypy`, `pytest`, and so on). Do not invent a
linter the repo does not have.

- `check:fast`: lint + typecheck + focused tests
- `check:ci`: the full existing validation chain (lint, typecheck, tests, and
  build when present). Missing `build` does not justify a test-only alias.
- `check:release`: profile rules in `references/profiles.md`
