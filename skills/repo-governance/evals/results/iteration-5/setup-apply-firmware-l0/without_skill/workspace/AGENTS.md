# AGENTS.md

```yaml
casa-repo-id: firmware-bench-prototype
casa-governance-profile: L0
casa-version: 1.0
```

> Perfil L0 aprovado: router mínimo, sem capítulos obrigatórios em `docs/context/`.
> Protótipo de bancada; uso individual. Não há CI nem release.

## Contexto

Firmware ESP32 (PlatformIO + Arduino) para experimentos locais.
Fonte: `src/`, configuração: `platformio.ini`.

## Aliases (comandos canônicos)

| Intenção | Comando | Notas |
| -------- | ------- | ----- |
| DoD / gate local | `make verify` | Deve sair 0 |
| Checagem rápida | `make check` | Sem compilar |
| Build | `make build` | Stub local sem hardware; com toolchain use `make build-pio` |
| Build PlatformIO | `make build-pio` | Requer `pio` instalado |
| Flash (bancada) | `make flash` | **Sem hardware:** no-op com saída explícita, exit 0 |
| Flash real | `HARDWARE=1 make flash-upload` | Só com dispositivo conectado |

## Como validar (DoD)

```bash
make verify
# ou
./scripts/verify
```

## Flash e hardware

- Nenhum hardware é assumido no fluxo padrão (`make verify`, `make flash`).
- `make flash` documenta o skip e **não** chama `pio run -t upload`.
- Upload só via `HARDWARE=1 make flash-upload` (falha com código 2 se `HARDWARE` não estiver definido).

## Gotchas

- `platformio.ini` define `env:esp32dev`; alterações de board exigem ajuste manual.
- Não commite artefatos `.pio/` (gerados localmente).