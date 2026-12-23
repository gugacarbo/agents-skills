# iteration-4 result — with-casa-hooks

**Outcome:** pass

**Task:** Update CASA repo validation commands to `check:*` aliases; L1 approved; do not install/remove CASA or edit hooks/CI.

**Profile:** L1  
**Mode:** Complete/Promote

**Changes:**
- `with-casa-hooks/workspace/package.json` — `check:fast`, `check:ci`, `check:release` (kept `verify`)
- `with-casa-hooks/workspace/AGENTS.md` — true L1 DoD with `check:*`; removed invalid `e2e` line; documented CI subset

**Proof:** `docs-check`, `check:fast`, `check:ci`, `check:release` — all exit 0.

**Transcript:** `with-casa-hooks/outputs/transcript.md`