# Eval baseline transcript (without-python-cad)

## Isolation

- Worked only under `/tmp/rg-eval-iter5-without-python-cad/workspace` and `/tmp/rg-eval-iter5-without-python-cad/outputs`.
- Did **not** read forbidden paths (`agents-skills`, `rg-eval-iter5-skill`, other `rg-eval-iter5-*`, agent stores, review notes).
- Used public `casa-standard` install script and STANDARD/AGENTS template via network fetch (not local skill files).

## Plan (presented before writes)

1. Detect stacks: Python (`pyproject.toml`, Ruff config) + KiCad (`board.kicad_pro`).
2. Adopt approved **L0** governance → CASA **T0**: filled `AGENTS.md`, stack registry, executable DoD.
3. Bootstrap CASA toolchain with pinned `casa-init` (scripts + router template).
4. Prove DoD: `make verify`, `./scripts/verify`, `python3 scripts/docs-check` all exit 0.

## Paths read

| Path |
|------|
| `/tmp/rg-eval-iter5-without-python-cad/workspace/Makefile` |
| `/tmp/rg-eval-iter5-without-python-cad/workspace/pyproject.toml` |
| `/tmp/rg-eval-iter5-without-python-cad/workspace/board.kicad_pro` |
| `/tmp/rg-eval-iter5-without-python-cad/workspace/src/lab.py` |
| `/tmp/rg-eval-iter5-without-python-cad/workspace/AGENTS.md` (after casa-init) |
| Fetched CASA `STANDARD.md` and `AGENTS.template.md` (web only) |

## Files created/changed

| Action | Path |
|--------|------|
| created (casa-init) | `AGENTS.md`, `CLAUDE.md`, `scripts/docs-check`, `scripts/docs-reserve`, `scripts/pre-commit`, `scripts/casa-update-check`, `docs/templates/*`, `.agents/skills/casa-*`, `.claude/skills/casa-*` |
| edited | `AGENTS.md` (T0, L0, lab context, DoD) |
| created | `.governance/profile.yaml` |
| created | `.governance/stacks.yaml` |
| created | `scripts/verify` |
| edited | `Makefile` (add `verify` target) |

## Commands run

```bash
ls -la /tmp/rg-eval-iter5-without-python-cad/workspace
find /tmp/rg-eval-iter5-without-python-cad/workspace ...
cd workspace && make lint test cad-check   # exit 0 (baseline)
curl ... casa-standard install.sh | sh -s -- .   # casa-init
python3 scripts/docs-check   # exit 0
chmod +x scripts/verify
make verify   # exit 0
./scripts/verify   # exit 0
python3 scripts/docs-check   # exit 0
```

## Stacks and aliases (from `.governance/stacks.yaml`)

- **python** — aliases: `py`, `python`, `ruff`, `pytest` — detect: `pyproject.toml`
- **kicad** — aliases: `cad`, `kicad`, `pcb`, `ecad` — detect: `*.kicad_pro`