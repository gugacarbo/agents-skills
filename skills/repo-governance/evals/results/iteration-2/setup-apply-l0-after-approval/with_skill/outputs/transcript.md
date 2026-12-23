# Repo governance eval — setup-apply-l0-after-approval

## Inspection

| Signal | Finding |
| --- | --- |
| Stack | Bun (`bun.lock`, `package.json`) |
| Mode | **Setup** — no prior `AGENTS.md`, no `check:*` aliases, no CI |
| Product | Single-module lab code (`src/index.ts` exports `ping`) |
| Existing scripts | `lint`, `typecheck`, `test` (echo stubs) |
| No `build` script | — |
| CASA | Not present |
| Hooks / CI | None; `.gitignore` has `node_modules/` only |
| Owner facts | Lab prototype; no other users; **L0 approved** |

**Suggested profile:** **L0** — prototype with no production, users, money, or PII (matches owner statement).

## Plan (presented; L0 pre-approved)

| Item | Choice |
| --- | --- |
| Profile | L0 |
| Alias host | `package.json` |
| `check:fast` | `lint` + `typecheck` + `test` |
| `check:ci` | Same full chain (no separate build) |
| `check:release` | No-op echo; documented outside DoD |
| Hooks | `.githooks/pre-commit` → gitleaks (staged); `core.hooksPath` |
| CI | None (no workflow; not required for L0) |
| Gates excluded | CSpell, Storybook, E2E, coverage, CASA, ADR, Spec, integration contracts |
| Files to create/change | `package.json`, `AGENTS.md`, `.githooks/pre-commit` |

**Authorization:** Applied after approval (owner confirmed L0 and allowed writes post-plan).

## Files changed

- `package.json` — added `check:fast`, `check:ci`, `check:release`
- `AGENTS.md` — new minimal L0 guidance and true local DoD
- `.githooks/pre-commit` — gitleaks on staged files

## Commands run

```bash
chmod +x .githooks/pre-commit
git config core.hooksPath .githooks
bun run check:fast    # exit 0
bun run check:ci      # exit 0
bun run check:release # exit 0 (no-op; not in DoD)
```

## Setup complete

**Yes** — local DoD aliases ran successfully; governance files written per approved L0 plan.

## User-facing reply

### 1. Mode and profile

**Setup · L0 (lab / prototype)** — Bun repo with stub lint/typecheck/test only; no CI or CASA; you confirmed nobody else uses it and L0 is approved.

### 2. Plan applied

- **`check:fast`** / **`check:ci`:** lint → typecheck → test via `bun run`.
- **`check:release`:** no-op on L0; noted in `AGENTS.md`, not in the local DoD.
- **Hooks:** tracked `.githooks/pre-commit` runs gitleaks; run `git config core.hooksPath .githooks` once per clone (already set in this workspace).
- **Docs:** `AGENTS.md` lists only `bun run check:fast` and `bun run check:ci` for validation.

### 3. Authorization

**Applied** after your L0 approval and permission to write after presenting the plan.

### 4. Proof

| Command | Exit |
| --- | ---: |
| `bun run check:fast` | 0 |
| `bun run check:ci` | 0 |
| `bun run check:release` | 0 |

Local governance for this lab prototype is in place. Promote to L1 when it becomes a tool you use regularly.