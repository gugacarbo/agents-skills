# AGENTS.md

```yaml
casa-repo-id: casa-personal-app
casa-tier: T0
casa-version: 1.13
casa-standard-ref: 96f8d30197ebb7a5ddf11cd47ad14256b1a55767
```

> Standard: https://github.com/atplus-digital/casa-standard (STANDARD.md)
> ROUTER (CASA §4): always loaded, ~150-line cap.

## Context in 5 lines

Personal notes app used weekly by the owner. No external users.

## How to validate (global repo DoD)

```bash
python3 scripts/docs-check   # exit 0
bun run check:fast           # exit 0 — lint, typecheck, focused tests
bun run check:ci             # exit 0 — full validation before merge
bun run check:release        # exit 0 — release checks (L1; no heavier gate yet)
```

## Docs map

- Validate: `scripts/docs-check`
