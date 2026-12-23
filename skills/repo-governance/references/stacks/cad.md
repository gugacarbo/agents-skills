# CAD

Detect CAD from FreeCAD, build123d, or KiCad project files.

## Aliases

Prefer an existing `Makefile` (`make check` or equivalent). If none exists,
create a root `Makefile` that calls the real local check.

Local DoD uses the CAD check the machine can run. CI may run only the subset
the runner can execute when the CAD toolchain is absent. Declare both sets in
`AGENTS.md`.

Keep one root alias set when another stack is also present.

Firmware and bench hardware stay `L0` until recurring use, users, production,
money, or PII appears.
