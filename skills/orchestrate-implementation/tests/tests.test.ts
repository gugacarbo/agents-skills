import { describe, expect, test } from "bun:test";
import { existsSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

const skillRoot = resolve(import.meta.dir, "..");
const read = (path: string) => readFileSync(resolve(skillRoot, path), "utf8");

const primaryFiles = [
	"SKILL.md",
	"references/parallel-waves.md",
	"references/recovery-state.md",
	"references/waves.md",
	"references/harness-mapping.md",
	"references/implementer-prompt.md",
	"references/generic-reviewer-prompt.md",
];

const skill = read("SKILL.md");

/** Splits markdown into fenced-code text and prose text. */
const splitFences = (markdown: string) => {
	const parts = markdown.split("```");
	return {
		code: parts.filter((_, index) => index % 2 === 1).join("\n"),
		prose: parts.filter((_, index) => index % 2 === 0).join("\n"),
	};
};

const placeholders = (text: string) =>
	new Set(text.match(/<[A-Z][A-Z0-9_]+>/g) ?? []);

/** Returns the body of a `## <heading>` section, up to the next `## `. */
const section = (markdown: string, heading: string) => {
	const start = markdown.indexOf(`\n## ${heading}`);
	expect(start).toBeGreaterThan(-1);
	const end = markdown.indexOf("\n## ", start + 1);
	return markdown.slice(start, end === -1 ? undefined : end);
};

describe("structure: cross-file consistency", () => {
	test("every relative markdown link resolves", () => {
		for (const path of primaryFiles) {
			const links = [...read(path).matchAll(/\]\(([^)#]+)\)/g)].map(
				(match) => match[1],
			);
			for (const link of links) {
				if (/^[a-z]+:/.test(link)) continue;
				expect(existsSync(resolve(skillRoot, dirname(path), link))).toBe(true);
			}
		}
	});

	test("placeholders named in prose exist in the prompt templates", () => {
		for (const path of [
			"references/implementer-prompt.md",
			"references/generic-reviewer-prompt.md",
		]) {
			const { code, prose } = splitFences(read(path));
			const defined = placeholders(code);
			expect(defined.size).toBeGreaterThan(0);
			for (const name of placeholders(prose)) {
				expect(defined.has(name)).toBe(true);
			}
		}
	});

	test("prompt templates carry a model and effort field", () => {
		for (const path of [
			"references/implementer-prompt.md",
			"references/generic-reviewer-prompt.md",
		]) {
			const { code } = splitFences(read(path));
			expect(code).toMatch(/model: <[A-Z_]+_MODEL>/);
			expect(code).toMatch(/effort: <[A-Z_]+_EFFORT>/);
		}
	});

	test("every implementer status is handled by the controller", () => {
		const statusLine = read("references/implementer-prompt.md").match(
			/Status: ([A-Z_| ]+)/,
		);
		expect(statusLine).not.toBeNull();
		const statuses = (statusLine?.[1] ?? "").split("|").map((s) => s.trim());
		expect(statuses.length).toBe(4);
		const dispatch = section(skill, "4. Dispatch implementers");
		for (const status of statuses) {
			expect(dispatch).toContain(`**${status}**`);
		}
	});

	test("the configuration block only has run-shape keys", () => {
		const config = skill.match(/```yaml\n([\s\S]*?)```/);
		expect(config).not.toBeNull();
		const keys = (config?.[1] ?? "")
			.split("\n")
			.filter(Boolean)
			.map((line) => line.split(":")[0].trim());
		expect(keys).toEqual(["parallel", "worktree", "max_fix_rounds"]);
		for (const path of primaryFiles) {
			expect(read(path)).not.toMatch(/task_review|final_review/);
		}
	});

	test("recovery-state review values match the documented set", () => {
		const state = read("references/recovery-state.md");
		const declared = state.match(/`review` is one of `([^`]+)`/);
		expect(declared).not.toBeNull();
		const allowed = new Set(
			(declared?.[1] ?? "").split("|").map((value) => value.trim()),
		);
		const used = [...state.matchAll(/^\s+review: (\S+)$/gm)].map((m) => m[1]);
		expect(used.length).toBeGreaterThan(0);
		for (const value of used) expect(allowed.has(value)).toBe(true);
		expect(allowed.has("deferred-to-final")).toBe(true);
		expect(skill).toContain(
			"[`recovery-state.md`](references/recovery-state.md)",
		);
		expect(skill).not.toContain("### Persist");
	});

	test("deferred-finding categories agree between controller and reviewer", () => {
		const categories = (text: string) => {
			const match = text.match(
				/category:?\s\(?`?(correctness \| tests \| maintainability \| style \| pre-existing)/,
			);
			return match?.[1];
		};
		const controller = categories(read("references/recovery-state.md"));
		expect(controller).toBeDefined();
		expect(categories(read("references/generic-reviewer-prompt.md"))).toBe(
			controller,
		);
	});

	test("the three model roles appear in the roles table and the preflight", () => {
		const models = section(skill, "Models");
		const preflight = section(skill, "Preflight");
		for (const role of ["implement", "task review", "final review"]) {
			expect(models).toContain(`| ${role}`);
			expect(preflight).toContain(`${role}: <model / effort>`);
		}
	});

	test("every deferred-finding reason is assigned by the finding gate", () => {
		const state = read("references/recovery-state.md");
		const declared = state.match(/reason\s\(`([^`]+)`\)/);
		expect(declared).not.toBeNull();
		const gate = skill.slice(skill.indexOf("### Finding gate"));
		expect(gate.length).toBeGreaterThan(0);
		for (const reason of (declared?.[1] ?? "").split("|")) {
			expect(gate).toContain(reason.trim());
		}
	});

	test("resume and wave exits are routed", () => {
		expect(section(skill, "1. Resolve the workspace")).toContain(
			"git worktree list",
		);
		expect(read("references/parallel-waves.md")).toContain(
			"## Write-set expansion",
		);
		expect(skill).toContain("[`waves.md`](references/waves.md)");
	});

	test("parallel mechanics live only in parallel-waves.md", () => {
		expect(skill).toContain(
			"[`parallel-waves.md`](references/parallel-waves.md)",
		);
		expect(skill).not.toContain("cherry-pick");
		expect(read("references/parallel-waves.md")).toContain("cherry-pick");
	});
});

describe("contract: core invariants", () => {
	test("activates only on explicit invocation", () => {
		expect(skill).toContain("Use only when the user explicitly invokes");
	});

	test("controller may make small integration fixes", () => {
		expect(skill).toContain("about 20 lines in 1–2 files");
		expect(skill).toContain("integration workspace");
		expect(skill).not.toContain(
			"controller never writes or corrects implementation code",
		);
	});

	test("unit worktree stays untouched", () => {
		expect(skill).toContain("Never edit a subagent-owned worktree");
		expect(read("references/parallel-waves.md")).toContain(
			"unit worktree stays untouched",
		);
	});

	test("unit review is off except high risk", () => {
		expect(skill).toMatch(/unit review:\s*off/i);
		expect(skill).toContain("auth, money, or migration");
		expect(skill).toContain("A large diff alone does not open unit review");
		expect(skill).not.toContain("400+");
		expect(skill).not.toContain(
			"DONE_WITH_CONCERNS` — continue to section 5; the unit gets its own review",
		);
	});

	test("worktree only for WIP, parallel work, or explicit request", () => {
		const workspace = section(skill, "1. Resolve the workspace");
		expect(workspace).toContain("WIP");
		expect(workspace).toContain("parallel");
		expect(workspace).toContain("explicit request");
		expect(workspace).toContain("current checkout");
		expect(skill).not.toContain("Default to isolation");
		expect(skill).not.toContain("using-git-worktrees");
	});

	test("shared skill text omits harness-specific tool names", () => {
		for (const path of primaryFiles) {
			const text = read(path);
			expect(text).not.toContain("spawn_subagent");
			expect(text).not.toContain("fork_turns");
		}
	});

	test("never dispatches with an unapproved model", () => {
		expect(skill).toContain(
			"Never dispatch a subagent with an unapproved model",
		);
		expect(skill).toContain("`auto`, `inherit`");
		expect(skill).toContain("Do not save proposals between runs");
	});

	test("never publishes without an explicit request", () => {
		expect(skill).toContain(
			"Nothing leaves the session without an explicit request",
		);
		expect(skill).toContain("Do not merge, push, create a PR");
	});
});

describe("maintenance", () => {
	test("primary files stay focused", () => {
		const skillLines = skill.split("\n").length;
		expect(skillLines).toBeGreaterThanOrEqual(150);
		expect(skillLines).toBeLessThanOrEqual(200);
		for (const path of primaryFiles) {
			if (path === "SKILL.md") continue;
			const lines = read(path).split("\n").length;
			expect(lines).toBeLessThanOrEqual(200);
		}
	});

	test("removed orchestration framework stays removed", () => {
		for (const path of [
			"task-reviewer-prompt.md",
			"re-review-prompt.md",
			"references/controller-setup.md",
			"references/controller-task-loop.md",
			"references/controller-finish.md",
			"references/code-reviewer.md",
			"scripts/plan-workspace",
			"scripts/task-brief",
			"scripts/review-package",
		]) {
			expect(existsSync(resolve(skillRoot, path))).toBe(false);
		}
	});

	test("eval catalog covers the behavior contract", async () => {
		const catalog = await Bun.file(
			resolve(skillRoot, "evals/evals.json"),
		).json();
		expect(catalog.skill_name).toBe("orchestrate-implementation");
		const ids = catalog.evals.map(
			(evaluation: { id: number }) => evaluation.id,
		);
		expect(new Set(ids).size).toBe(ids.length);
		const names = new Set(
			catalog.evals.map((evaluation: { name: string }) => evaluation.name),
		);
		for (const name of [
			"safe-parallel-units",
			"uncertain-parallelism-serializes",
			"unit-review-fix-rounds",
			"final-review-fix-routing",
			"approved-model-default",
			"missing-model-proposal",
			"clean-checkout-stays-in-place",
			"wip-uses-worktree",
			"reuse-linked-worktree",
			"task-grouping-by-graph",
			"small-units-not-parallel",
			"integration-conflict-disables-parallel",
			"no-automatic-publication",
			"risk-based-review-skips-low-risk",
			"validation-evidence-not-rerun",
			"unsupported-finding-downgraded",
			"refactor-is-non-blocking",
			"no-final-review-keeps-risk-selection",
			"blocked-unit-becomes-blocker",
			"deferred-findings-controller-summary",
			"single-unit-one-review",
			"single-unit-serious-risk-keeps-independence",
			"ci-watch-with-wake",
			"ci-without-wake-no-polling",
			"quota-429-recovery",
			"native-model-default-no-reapproval",
			"requested-vs-confirmed-model",
			"controller-small-fix",
			"large-diff-skips-unit-review",
		]) {
			expect(names.has(name)).toBe(true);
		}
	});
});

describe("portable subagent boundaries", () => {
	test("every dispatched prompt includes tool and workspace restrictions", () => {
		for (const file of [
			"references/implementer-prompt.md",
			"references/generic-reviewer-prompt.md",
		]) {
			const templates = read(file).split("prompt: |").slice(1);
			expect(templates.length).toBeGreaterThan(0);
			for (const template of templates) {
				expect(template).toContain("controller-only");
				expect(template).toContain("update_plan");
				expect(template).toContain("wrap_up");
				expect(template).toContain("working-directory");
				expect(template).toContain("one simple Git command");
				expect(template).toContain("Do not bypass");
				expect(template).toContain("<WORKTREE>");
			}
		}
	});

	test("controller ownership applies even to autofixes and replacements", () => {
		expect(skill).toContain("Never edit a subagent-owned worktree");
		expect(skill).toContain("no active writer");
		expect(read("references/parallel-waves.md")).toContain(
			"explicit ownership handoff",
		);
	});

	test("issue #15 efficiency and delegation invariants are documented", () => {
		expect(section(skill, "4. Dispatch implementers")).toContain(
			"[`harness-mapping.md`](references/harness-mapping.md)",
		);
		expect(skill).toContain("### Single-unit plans");
		expect(skill).toContain("ONE comprehensive review");
		expect(skill).toContain("`429`/capacity failure");
		expect(skill).toContain("requested/unconfirmed");
		expect(section(skill, "10. Finish")).toContain("Run metrics:");
		expect(skill).toContain("never loop on shell output polling");
		for (const file of [
			"references/implementer-prompt.md",
			"references/generic-reviewer-prompt.md",
		]) {
			expect(read(file)).toContain("requested/unconfirmed");
		}
	});
});
