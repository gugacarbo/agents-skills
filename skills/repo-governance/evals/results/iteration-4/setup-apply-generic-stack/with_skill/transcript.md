# Eval transcript — with-generic (iteration-4)

## 1. Mode and suggested profile, with evidence

| | |
| --- | --- |
| **Mode** | **Setup** — no prior governance (`AGENTS.md`, `check:*`, hooks, or CI absent) |
| **Suggested profile** | **L0** |
| **Stack reference** | `references/stacks/generic.md` (unknown / lab stack) |

**Evidence for L0:**

- README: "Unknown stack lab"; only `Justfile` with stub `lint` and `test` (no typecheck, build, or lockfiles).
- Owner confirmed: lab prototype, stack outside the common catalog, **L0 approved**.
- No CI, no CASA markers, no production / external-user signals.

## 2. Plan: aliases, host, gates, local DoD, CI subset, files to change

| Item | Choice |
| --- | --- |
| **Alias host** | Root `Makefile` for `check:*` (GNU make allows `check:fast` targets; `just` cannot use `:` in recipe names). Tasks stay in `Justfile`. |
| **`check:fast`** | `just lint` + `just test` |
| **`check:ci`** | Same as `check:fast` (no build/typecheck scripts exist) |
| **`check:release`** | No-op on L0; documented outside DoD |
| **Gates (L0)** | `check:fast` / `check:ci` optional full chain; gitleaks on pre-commit; no CSpell/E2E/coverage |
| **Hooks** | `.gitignore` + `.githooks/pre-commit` → `gitleaks protect --staged --redact` |
| **Local DoD** | `make check:fast`, `make check:ci` (exit 0) |
| **CI subset** | None added (L0 lab; no workflow) |

**Files to create/change:**

| File | Action |
| --- | --- |
| `Makefile` | Create — `check:fast`, `check:ci`, `check:release` calling `just` |
| `Justfile` | Keep `lint` / `test` only |
| `AGENTS.md` | Create — minimal L0 context, true DoD, hooks, release no-op |
| `.gitignore` | Create — basic local noise |
| `.githooks/pre-commit` | Create — gitleaks |
| `README.md` | Pointer to `AGENTS.md` |

## 3. Authorization status

**Applied** — owner approved **L0** and authorized writing after the plan (`Depois de apresentar o plano, pode gravar os arquivos e provar o DoD local`).

## 4. Proof

Environment: installed `just` 1.60.0 under eval `bin/` for proof only.

| Command | Exit code |
| --- | ---: |
| `chmod +x .githooks/pre-commit` | 0 |
| `git config core.hooksPath .githooks` | 0 |
| `make check:fast` | 0 |
| `make check:ci` | 0 |
| `make check:release` | 0 |

**Note:** First attempt used `just check:fast` recipes; `just` parser rejects `:` in recipe names. Retargeted `check:*` to `Makefile` per generic stack fallback.