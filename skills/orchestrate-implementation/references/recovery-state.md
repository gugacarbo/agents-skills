# Recovery state

Read this when starting, resuming, or recording a run. Git remains the source of
truth for commits, diffs, and history.

Keep the state at `$(git rev-parse --git-dir)/orchestrate-implementation/state.md`
inside the integration workspace — outside history, private to that workspace.
If a state file for the same plan exists, resume from it; otherwise start a new
run. Example:

```text
Plan: docs/implementation-plan.md
Base: abc123
Models: implement=<m/e> task-review=<m/e> final-review=<m/e>
Unit A:
  tasks: [1,2]
  status: done
  base: abc123
  head: def456
  review: pass
Observations: <useful non-blocking items only, or none>
Final validation: pending
Final review: pending
Blockers: none
```

`review` is one of `pass | changes-requested | deferred-to-final | skipped`.
Store `base`, `head`, the implementer ID and any active `fix_round` for
resumption. Verify Git once per handoff; batch independent reads as separate
simple commands. Reuse verified facts while workspace, HEAD and ownership
remain unchanged; refresh on change, uncertain evidence or an external edit.
Persist state on unit/review/fix/integration transitions, not waits. Do not
repeat plan dumps or copy command logs.

`head` is the unit's head on the integration branch; for a parallel unit, it is
the unit branch head until integration and the integrated head afterwards.
`worktree` exists only for units in a parallel wave. Each retained observation
keeps unit, origin (`unit-review | final-review`), `file:line`, category
(`correctness | tests | maintainability | style | pre-existing`), reason
(`non-blocking | unsupported | out-of-scope`), and a one-line summary.

Do not persist full prompts, copied diffs, exhaustive write sets, dispatch
matrices, every intermediate SHA, or data Git already records.

Resume a previous run only after confirming the previous writer has stopped.
A controller small fix is recorded like any other integration commit. Never
treat completion of a unit as ownership of that unit worktree.
