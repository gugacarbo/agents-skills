# AGENTS.md

```yaml
casa-repo-id: habit-tracker
casa-tier: T0
casa-version: "1.13"
governance-profile: L0
governance-stack: bun
```

> Repositório pessoal. Perfil L0: uso semanal, sem usuários externos nem dados de terceiros.

## Contexto

App de hábitos em Bun/TypeScript. Código em `src/`. Sem deploy público nem integrações sensíveis.

## Como rodar

```bash
bun install
bun run src/index.ts   # quando houver entrypoint CLI
```

## Definition of Done (validação)

| Comando | Quando |
| --- | --- |
| `bun run check:fast` | Antes de cada commit (hook) |
| `bun run check:ci` | CI em push/PR |
| `bun run check:release` | L0: no-op; reservado para release futuro |

Atalho equivalente ao gate de CI: `bun run verify`.

## Git

- Branch padrão: `master`
- Commits: mensagens curtas no imperativo
- Não adicionar CSpell, E2E bloqueante, coverage gate ou Storybook sem pedido explícito (teto L0)

## Gotchas

- `prepare` configura `core.hooksPath` para `scripts/hooks`; clones novos precisam de `bun install` uma vez.