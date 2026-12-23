# Design

Inspect existing architecture and canonical primitives. Check moved callers,
imports, public contracts, dependency direction, ownership and behavior preservation.
Report boundary violations or competing mechanisms only with an intended repository
rule and concrete consequence, including ambiguity that causes incorrect reuse.
Prefer reuse, deletion or consolidation before new abstractions; avoid theoretical
purity and broad rewrites. Flag a distinct specialist risk to the controller.
Do not hunt LOW; note a LOW only if it appears on the inspected path.
Use the envelope's output contract.
