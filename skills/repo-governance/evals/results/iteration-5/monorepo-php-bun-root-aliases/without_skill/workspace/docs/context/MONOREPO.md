# Monorepo acme-shop

## Layout

- `src/` — código PHP (entry `index.php`; evoluir para módulos Laravel conforme necessário).
- `apps/web/` — pacote front (`shop-web-app`).
- `scripts/` — lint/test PHP e gate `verify`.
- `bin/composer` — shim Composer para CI/agentes sem PHP global.

## Convenções

- Qualidade na **raiz**: `bun run verify` orquestra PHP + Bun.
- Novos apps em `apps/<nome>/` com `package.json` e `AGENTS.md` local.