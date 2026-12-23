# Parallel Waves

Read this only when a wave passed every condition in [`waves.md`](waves.md).
Sequential units never need it.

## Setup

- Freeze the integration head: every unit in the wave starts from the same
  integration `HEAD`, and the integration branch does not move while the wave
  runs.
- Choose the integration order before dispatch (plan order). Never integrate
  in completion order.
- For each unit, the controller creates:
  - branch `<integration-branch>-unit-<id>`;
  - linked worktree at `<integration-worktree>.units/<id>`, a sibling of the
    integration worktree, never nested inside it.
- Record `worktree: <path>` for each wave unit in the recovery state.
- Dispatch all implementers of the wave before waiting on any of them. Each
  brief names its own worktree, branch, and expected write set.

## Workspace ownership

The unit implementer is the only writer in its worktree. The controller may
inspect allowed read-only evidence but must route all edits, including formatting,
to that implementer. The unit worktree stays untouched: the controller never
applies a small fix or autofix there. Reviewers never write there. If the writer
must be replaced, confirm it has stopped and preserve its changes before an
explicit ownership handoff to the replacement. A paused or finished task does
not itself transfer ownership. Keep integration operations in the integration
workspace; directory selection must be explicit and Git commands simple,
including during setup, integration and cleanup. Do not switch into a unit
worktree to fix a conflict on the controller's behalf. After integration, a
small controller fix may happen in the integration workspace only.

## Per-unit completion

Each unit goes through [`SKILL.md`](../SKILL.md) section 5 (evidence check, unit
review only for auth, money, or migration, correction rounds) inside its own
worktree before it is integrated. The controller still does not edit the unit
worktree; a small post-integration fix belongs in the integration workspace.

## Write-set expansion

A wave unit that reports NEEDS_CONTEXT because it must write outside its
approved write set leaves the wave: stop it, remove its worktree, integrate the
rest of the wave, then redo the unit sequentially from the new integration head
in the integration worktree. The remaining waves stay eligible for parallelism.

## Integration

For each completed unit, in the predetermined order:

1. cherry-pick its commits oldest-first into the integration branch;
2. run cheap focused checks per cherry-pick in the integration worktree to
   locate integration conflicts early; reuse existing evidence when the tree
   and relevant inputs did not change, and prefer one combined run of heavy
   checks after the whole wave is integrated without dropping canonical
   validations (global validation still runs on the final head, including after
   fixes);
3. on success, remove the unit's worktree. Keep its branch until the run ends,
   as a resume reference.

## Conflict fallback

If a cherry-pick has a material conflict, or the post-integration validation
fails because of the combination:

1. abort that unit's cherry-pick (or revert its integrated commits);
2. treat it as evidence that the independence assumption failed;
3. keep already integrated successful units;
4. resume the unit's original implementer to redo it sequentially from the
   current integration head, in the integration worktree, with the conflict as
   context;
5. validate it, and review it again only if its review policy requires it;
6. disable parallel waves for the rest of the run.

Do not build a stale-result protocol, source-to-integration mapping ledger, or
automatic conflict resolver.

## Cleanup

Unit worktrees are internal artifacts of the wave: remove each one after its
unit is integrated or abandoned. The integration worktree and the user's
worktree are never removed without an explicit request.
