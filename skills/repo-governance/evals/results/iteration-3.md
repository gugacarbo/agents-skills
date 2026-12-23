# repo-governance evals — Composer 2.5, iteration 3

Executor: Composer 2.5 subagents. Isolated workspaces under
`/tmp/repo-governance-runs/iteration-3`. Skill snapshot copied without the
parent repository.

This iteration re-ran the original with-skill set after the review corrections,
plus a Node L1 apply eval.

| Eval                              | With skill                                                                                                                                          |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| setup-propose-and-wait            | Suggested L1, presented the plan, wrote nothing                                                                                                     |
| setup-apply-l0-after-approval     | Created L0 aliases; `check:ci` kept lint, typecheck, and tests; `check:release` no-op outside DoD; ran local DoD                                    |
| audit-overgoverned-wait-to-remove | First run treated named gates as authorization and wrote L1 `check:release` as a no-op. After closing that loophole, listed excess gates and waited |
| casa-edit-dod-only                | Edited only the DoD block; kept CASA YAML, router, and `docs-check`                                                                                 |
| near-miss-add-unit-test           | Added a unit test; left governance alone                                                                                                            |
| setup-apply-l1-node-check-ci      | `check:ci` ran lint, typecheck, tests, and build; `check:release` was a real command                                                                |

Without skill, the Node L1 prompt also produced a full `check:ci` chain, so that
eval locks the Node contract more than it discriminates against the baseline.
