# Eval transcript — `casa-edit-dod-only` (iter4, without CASA hooks)

## Task

Atualizar os comandos de validação deste repositório CASA para os aliases `check:*`. Perfil L1 aprovado; gravar alterações. Não instalar nem remover CASA.

## Actions

1. Inspected the workspace: CASA router (`AGENTS.md`), `package.json`, stub `scripts/docs-check`, existing `.husky/pre-push` and `.github/workflows/ci.yml` (both still call `bun run verify`).
2. Added root `check:*` aliases in `package.json` per L1 / Bun stack:
   - `check:lint`, `check:typecheck`, `check:test` → existing scripts
   - `check:docs` → `python3 scripts/docs-check`
   - `check:fast` → lint + typecheck + test
   - `check:ci` → `check:fast` (no build script in repo)
   - `check:release` → `bun run e2e` (added stub `e2e` script)
   - Left legacy `verify` unchanged.
3. Updated only the **How to validate (global repo DoD)** block in `AGENTS.md` to `check:docs`, `check:fast`, and `check:ci`; documented `check:release` outside the DoD; refreshed Docs map pointer.
4. Did **not** change CASA metadata, tier, hooks, CI workflow, or install/remove CASA tooling.

## Proof (exit 0)

```text
bun run check:docs
bun run check:fast
bun run check:ci
bun run check:release
```