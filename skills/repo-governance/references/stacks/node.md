# Node / npm

Detect Node when `package.json` exists and the lockfile is `package-lock.json`,
`pnpm-lock.yaml`, or `yarn.lock`. If `bun.lock` or `bun.lockb` exists, treat the repo as Bun.

## Aliases

Host: `package.json` scripts. Use the package manager that matches the lockfile
(`npm`, `pnpm`, or `yarn`).

- `check:fast`: lint + typecheck + focused tests from existing scripts
- `check:ci`: the full existing validation chain (lint, typecheck, tests, and
  build when present). Missing `build` does not justify a test-only alias.
- `check:release`: profile rules in `references/profiles.md`

Keep old names such as `verify`.
