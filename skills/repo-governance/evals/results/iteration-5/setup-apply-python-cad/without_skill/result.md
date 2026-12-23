# Result — rg-eval iter5 without-python-cad

## Outcome

**Success.** Repository governance configured for a Python + KiCad bench lab under approved **L0** profile (mapped to CASA **T0**).

## What was delivered

- CASA router with `governance-profile: L0`, `casa-tier: T0`, and executable global DoD.
- `.governance/profile.yaml` and `.governance/stacks.yaml` with stack detection and command aliases wired to existing Makefile targets.
- `scripts/verify` plus `make verify` chaining lint/test/cad-check smoke and `scripts/docs-check`.
- CASA tooling installed via `casa-init` @ `96f8d30197ebb7a5ddf11cd47ad14256b1a55767`.

## Proof (exit codes)

| Command | Exit code |
|---------|-----------|
| `make lint test cad-check` (pre-governance) | 0 |
| `make verify` | 0 |
| `./scripts/verify` | 0 |
| `python3 scripts/docs-check` | 0 |

## Stacks detected

| Stack | Signals | Aliases |
|-------|---------|---------|
| python | `pyproject.toml`, `src/lab.py` | py, python, ruff, pytest |
| kicad | `board.kicad_pro` | cad, kicad, pcb, ecad |

## Notes

- Without access to the `repo-governance` skill, governance follows CASA T0 + explicit `.governance/*` registry inferred from the eval prompt.
- Makefile targets remain smoke stubs suitable for offline eval; real Ruff/pytest/KiCad can replace echoes later.