# AGENTS.md

> Perfil **L0** (laboratório / protótipo). Stack fora do catálogo comum; validação no `Makefile`.

## Contexto

Protótipo de laboratório. Não há manifest nativo com scripts; `lint` e `test` vivem no `Makefile` na raiz.

## Como validar (DoD local)

Somente aliases que chamam comandos reais deste repositório:

```bash
make check:fast
make check:ci
```

Fora do DoD local em L0: `check:release` é um no-op documentado (encerra com sucesso sem checagens extras):

```bash
make check:release
```

## Hooks

- **pre-commit:** `gitleaks protect --staged` (segredos em commits)
- Configure com: `git config core.hooksPath .githooks`

## CI

Não há workflow remoto neste repositório. O subset de CI, quando existir, deve chamar `make check:ci` (ou o subconjunto que o runner executar); declare local DoD vs CI subset aqui.