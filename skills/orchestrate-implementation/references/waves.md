# Parallel waves and capacity

Read this before opening a parallel wave. Sequential runs do not need it.
A qualifying wave then follows the parallel-wave setup, integration, and
cleanup reference linked from SKILL.md.

A wave runs in parallel only when all of these are clearly true:

1. **No dependency conflict.** Units do not depend on results from each other.
2. **No write-set conflict.** Expected write sets are known well enough and do
   not materially overlap.
3. **No interface conflict.** One unit does not alter an interface that another
   unit in the same wave alters or depends on in a conflicting way.
4. **No shared mutable resource.** Units do not share relevant mutable state
   such as a database, migration stream, lockfile, codegen output, port, fixture,
   local service, generated manifest, or external mutable resource.
5. **Worth it.** The wave has 2–3 units and each is substantial. Small units
   cost more in worktree setup, integration, and revalidation than they save;
   group them into one unit instead.

If any condition is uncertain, execute sequentially. `parallel: off` or
"rode sequencialmente" disables waves entirely. Bound dispatches by available
capacity, including controllers. If full, wait for a completion/capacity event;
do not retry spawns, list agents or repeat preflight on every timeout. Refresh
capacity when an event indicates it may have changed.

On `429`/capacity failure, suspend new dispatches temporarily, verify whether
the agent was actually created or had effects before re-dispatching, and resume
from its checkpoint when possible. A retry after failure is not independent
corroboration; never auto-escalate the model or repeat completed investigation.

A qualifying parallel wave is parallel work: the controller uses an integration
worktree for the run, and each unit in the wave gets its own worktree. Sequential
units share the integration workspace. The unit worktree stays untouched by the
controller.
