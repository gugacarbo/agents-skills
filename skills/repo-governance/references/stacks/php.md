# PHP / Laravel

Detect PHP from `composer.json`. Laravel apps usually already have Composer
scripts.

## Aliases

Host: `composer.json` scripts when present. Otherwise create a root `Makefile`.

- `check:fast`: existing lint / format / focused tests (`pint`, `phpstan`,
  `phpunit` filters) using commands the repo already has
- `check:ci`: the full existing validation chain (lint, typecheck or static
  analysis, tests, and build when present). Missing `build` does not justify a
  test-only alias.
- `check:release`: profile rules in `references/profiles.md`

When the root alias host is another manifest, call the Composer scripts with
`composer run <script>`. Do not copy Composer script bodies into that host.

Do not invent Sail, Pest, or Pint if the repo does not already use them and the
owner did not approve installing them.
