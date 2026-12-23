# Result — governança L1 (acme-shop)

## Plano (executado)

1. **Contrato CASA T1 / perfil L1** — `AGENTS.md` com metadados (`casa-tier: T1`, `governance-profile: L1`), router enxuto, mapa de contexto e DoD apontando para `bun run verify`. `CLAUDE.md` como ponte `@AGENTS.md`.
2. **Registro de perfil** — `governance/profile.yaml` (L1 aprovado, stack PHP/Laravel-ecosystem + Bun, audiência interna, cadência semanal).
3. **Contexto lazy** — capítulos `docs/context/MONOREPO.md` e `docs/context/INFRA.md`; `apps/web/AGENTS.md` para o pacote front.
4. **Gate de qualidade** — `scripts/verify` orquestra `composer run lint|test` e todos os scripts Bun da raiz; `package.json` ganhou `verify` e `workspaces: ["apps/*"]`.
5. **Higiene** — `.gitignore` para marcadores `.php-*.ok`.

## DoD local

| Check | Status |
| ----- | ------ |
| `PATH=.../workspace/bin:$PATH bun run verify` | **pass** (exit 0, `verify-ok`) |

## Notas

- Shim `bin/composer` preservado; verify força `bin` no PATH.
- Laravel citado no contexto como evolução de `src/`; runtime atual permanece PHP mínimo + Bun stub scripts do fixture.