# Firmware

Detect firmware from `platformio.ini` or an ESP32 / PlatformIO layout.

## Aliases

Prefer an existing `Makefile` or PlatformIO commands. If no script host exists,
create a root `Makefile`.

- `check:fast`: firmware build or the focused check the repo already has
- `check:ci`: on `L0`, build on the runner when the toolchain exists; otherwise
  declare the CI subset. After a profile promotion to `L1` or `L2`, `check:ci`
  is the full existing validation chain, not build alone.
- `check:release`: profile rules; flashing stays local

Automatic proof is the build. Flash enters the local DoD only when the owner
confirms hardware is connected. Otherwise declare flash as a manual step.

Firmware stays `L0` until recurring use, users, production, money, or PII
appears.
