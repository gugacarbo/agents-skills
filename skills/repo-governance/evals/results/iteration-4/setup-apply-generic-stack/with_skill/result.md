# Eval run result — with-generic (iteration-4)

## Skill

- **Loaded:** `/tmp/repo-governance-runs/iteration-4/skill/SKILL.md` (`repo-governance`)
- **References:** `references/profiles.md`, `references/gates.md`, `references/stacks/generic.md`
- **Mode:** Setup | **Profile:** L0 (owner-approved lab prototype)

## Summary

Configured **L0** governance for an unknown-stack lab repo driven by `just`. `check:*` aliases live in a root `Makefile` (colon names are invalid in `just`); `lint` / `test` remain in `Justfile`. Added minimal `AGENTS.md`, `.gitignore`, and gitleaks pre-commit hook. Local DoD proved with `make check:fast` and `make check:ci` (exit 0).

## Files written (workspace)

| File | Purpose |
| --- | --- |
| `Makefile` | `check:fast`, `check:ci`, `check:release` |
| `AGENTS.md` | L0 profile, true local DoD, hooks, release no-op |
| `.gitignore` | Local noise |
| `.githooks/pre-commit` | gitleaks staged scan |
| `README.md` | Link to `AGENTS.md` |

## Local DoD

```bash
make check:fast
make check:ci
```

## Proof (exit codes)

| Command | Exit |
| --- | ---: |
| `make check:fast` | 0 |
| `make check:ci` | 0 |
| `make check:release` | 0 |