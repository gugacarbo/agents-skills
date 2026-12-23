# Firmware

Detect firmware from `platformio.ini` or an ESP32 / PlatformIO layout.

## Aliases

Prefer an existing `Makefile` or PlatformIO commands. If no script host exists,
create a root `Makefile`.

- `check:fast`: firmware build or the focused check the repo already has
- `check:ci`: build on the runner when the toolchain exists; otherwise declare
  the CI subset
- `check:release`: profile rules; flashing stays local

Automatic proof is the build. Flash enters the local DoD only when the owner
confirms hardware is connected. Otherwise declare flash as a manual step.

Firmware stays `L0` until recurring use, users, production, money, or PII
appears.
