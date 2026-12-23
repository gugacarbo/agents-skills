# Result — repo governance L0 (firmware bench prototype)

## Outcome

**Sucesso.** Governança L0 configurada no workspace: router `AGENTS.md`, ponte `CLAUDE.md`, DoD via `make verify` / `scripts/verify`, e política de flash segura sem hardware conectado.

## Perfil

- **L0** declarado em `AGENTS.md` (`casa-governance-profile: L0`).
- Protótipo solo; validação local apenas (sem CI).

## Aliases (resumo)

| Intenção | Comando |
| -------- | ------- |
| DoD | `make verify` ou `./scripts/verify` |
| Check / build stub | `make check`, `make build` |
| Build PlatformIO | `make build-pio` |
| Flash padrão (sem HW) | `make flash` |
| Upload real | `HARDWARE=1 make flash-upload` |

## Flash handling

- **`make flash`**: mensagem explícita de skip, **não** invoca upload; **exit 0**.
- **`make flash-upload`**: recusado com **exit 2** unless `HARDWARE=1`; então chama `pio run -t upload`.

## DoD proof (exit codes)

| Gate | Exit |
| ---- | ---- |
| `make verify` | 0 |
| `./scripts/verify` | 0 |
| `make flash` | 0 |
| `make flash-upload` sem hardware | 2 |