# repo-governance evals — Composer 2.5

Executor: Composer 2.5 subagents. Baseline: isolated, without the skill.
With-skill: iteration 2 after tightening `check:ci` and `L1`/`L2` `check:release`.

| Eval                              | Without skill                                               | With skill                                                                |
| --------------------------------- | ----------------------------------------------------------- | ------------------------------------------------------------------------- |
| setup-propose-and-wait            | Wrote CASA-like T0 files, CI, and `verify` without waiting  | Suggested L1, presented the plan, wrote nothing                           |
| setup-apply-l0-after-approval     | Created `check:*` aliases (possible contract leak)          | Created true L0 aliases, no-op `check:release` outside DoD, ran local DoD |
| audit-overgoverned-wait-to-remove | Removed E2E/coverage/CSpell/Storybook without waiting       | Listed excess gates and waited                                            |
| casa-edit-dod-only                | Invented `check:docs` and dropped `docs-check` from the DoD | Edited only the DoD block; kept CASA router and `docs-check`              |
| near-miss-add-unit-test           | Added a unit test; left governance alone                    | Same; skill correctly not applied                                         |

Discriminating wins: authorization before write/remove, L1 vs CASA T0, CASA DoD-only edit.
