# AGENTS.md

Protótipo de laboratório em Bun — perfil **L0** (lab/protótipo, risco baixo).

## Contexto

Código experimental para o dono; sem usuários externos, produção ou dados sensíveis.

## Como rodar localmente

```bash
bun install
```

## Como validar (DoD local)

Somente aliases que existem e rodam de verdade neste repositório:

```bash
bun run check:fast   # exit 0
bun run check:ci     # exit 0
```

Equivalente explícito de `check:fast` / `check:ci` aqui: `lint`, `typecheck`, `test`.

## Alias `check:release` (fora do DoD)

Em **L0**, `bun run check:release` é um no-op (sai 0) para reservar o nome do contrato `check:*`. Não entra no DoD local nem exige CI neste protótipo.