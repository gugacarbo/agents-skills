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
bun run check:fast   # lint + typecheck + test
bun run check:ci     # suíte de testes (única suite disponível)
```

## Hooks (L0)

- `.gitignore` já cobre artefatos locais.
- Recomendado: `gitleaks protect --staged` no pre-commit quando `gitleaks` estiver instalado.

## Alias `check:release` (fora do DoD)

Em **L0**, `bun run check:release` é um no-op (sai 0) para reservar o contrato `check:*`. Não entra no DoD local nem exige CI neste protótipo.