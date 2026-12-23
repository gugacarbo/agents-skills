# AGENTS.md

```yaml
casa-tier: L0
casa-repo-id: unknown-stack-lab
casa-version: 1.0
casa-profile: L0-approved
```

> Perfil **L0** (laboratório): router mínimo. Stack fora do catálogo comum; validação só via `Makefile`.

## Contexto

Protótipo de laboratório sem stack catalogada. Não há runtime de pacote nem CI obrigatória neste perfil; o DoD local é `make verify`.

## Como validar (DoD)

```bash
make lint
make test
make verify   # gate completo local (lint + test)
```

Saída esperada: linhas `lint-ok` e `test-ok`; `verify` termina com exit 0.

## Regras para agentes

- Não inventar toolchain (npm, bun, cargo, etc.) — só o que o `Makefile` expõe.
- Mudanças de governança mantêm o perfil L0: sem adicionar camadas de build não pedidas.
- Artefatos gerados não versionados neste protótipo.

## Gotchas

- Este repositório é isolado de eval; não há dependências externas além de `make`.