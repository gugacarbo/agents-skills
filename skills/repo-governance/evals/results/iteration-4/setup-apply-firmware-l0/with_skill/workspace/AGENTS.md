# AGENTS.md

Protótipo de firmware de bancada (ESP32 / PlatformIO) — perfil **L0**.

## Contexto

Código experimental para o dono; sem outros usuários, produção, PII ou uso recorrente além do bancada.

## Como validar (DoD local)

Somente aliases que existem neste repositório:

```bash
make check:fast   # build focado (prova automática em L0)
make check:ci     # mesma prova de build enquanto o perfil for L0
```

Ambos devem sair com código 0.

## Flash / hardware

Sem placa conectada: **flash não entra no DoD**. Quando houver hardware, confirme e documente o comando manual (ex.: `pio run -t upload`).

## Hooks (L0)

- `.gitignore` cobre artefatos PlatformIO locais.
- `.githooks/pre-commit` roda **gitleaks** nos arquivos staged.

Após clonar:

```bash
git config core.hooksPath .githooks
```

## `check:release` (fora do DoD)

Em **L0**, `make check:release` é no-op (sai 0). Não faz parte do DoD local.

## CI

O workflow em `.github/workflows/ci.yml` chama `make check:ci` (build no runner). Subconjunto local e CI coincidem neste protótipo.