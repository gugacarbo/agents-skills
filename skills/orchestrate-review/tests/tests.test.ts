import { describe, expect, test } from "bun:test";
import { existsSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

const skillRoot = resolve(import.meta.dir, "..");
const read = (path: string) => readFileSync(resolve(skillRoot, path), "utf8");

const runtimeFiles = [
	"SKILL.md",
	"references/modes.md",
	"references/model-policy.md",
	"references/start-message.md",
	"references/task-envelope.md",
	"reviewers/adversarial-reviewer.md",
	"reviewers/design-reviewer.md",
	"reviewers/general-reviewer.md",
	"reviewers/risk-reviewer.md",
];

const skill = read("SKILL.md");
const modes = read("references/modes.md");
const policy = read("references/model-policy.md");
const envelope = read("references/task-envelope.md");
const start = read("references/start-message.md");

describe("orchestrate-review layout", () => {
	test("runtime files exist and relative links resolve", () => {
		for (const path of runtimeFiles) {
			expect(existsSync(resolve(skillRoot, path))).toBe(true);
			const links = [...read(path).matchAll(/\]\(([^)#]+)\)/g)].map(
				(match) => match[1],
			);
			for (const link of links) {
				if (/^[a-z]+:/.test(link)) continue;
				expect(existsSync(resolve(skillRoot, dirname(path), link))).toBe(true);
			}
		}
	});
});

describe("approved issue 21 package", () => {
	test("Direct Mode requires the three closed gates", () => {
		expect(skill).toContain("Direct Mode");
		expect(skill).toContain("current session did not write");
		expect(skill).toContain("≤10 files or");
		expect(skill).toContain("≤400 lines");
		expect(skill).toContain("no critical risk");
		expect(skill).toContain("performs");
		expect(skill).toContain("General and stops, with no subagent");
		expect(modes).toContain("If any gate fails, dispatch an independent");
	});

	test("Risk waits for a named specialist risk from the primary or Direct Mode", () => {
		expect(skill).toContain("one primary reviewer first");
		expect(skill).toContain(
			"Add Risk only when that primary reviewer, or Direct Mode, names a concrete",
		);
		expect(skill).toContain(
			"Do not dispatch General and Risk in parallel at routing",
		);
		expect(skill).toContain(
			"mere presence of auth or async in the diff does not",
		);
		expect(read("reviewers/risk-reviewer.md")).toContain(
			"specialist risk named by the primary reviewer",
		);
	});

	test("CHANGES REQUIRED is limited to BLOCKER or HIGH on changed behavior", () => {
		expect(skill).toContain(
			"`CHANGES REQUIRED` only when a BLOCKER or HIGH exists on the changed behavior",
		);
		expect(skill).toContain(
			"MEDIUM and LOW, when requested or present, go to an issue or backlog and do not",
		);
		expect(skill).toContain("reopen review of the same HEAD");
	});

	test("LOW is incidental and omitted from the default report", () => {
		expect(skill).toContain("Do not spend extra");
		expect(skill).toContain("turns hunting LOW");
		expect(skill).toContain("The default report omits LOW");
		expect(envelope).toContain(
			"Omit LOW from the default return unless the request",
		);
		expect(read("reviewers/general-reviewer.md")).toContain("Do not hunt LOW");
	});

	test("complex General and Design use strong/medium; Risk and Adversarial stay high", () => {
		expect(policy).toContain(
			"| General or Design, complex cross-layer invariants | strong / medium            |",
		);
		expect(policy).toContain(
			"| Risk or Adversarial FINAL_PASS                    | strong / high              |",
		);
		expect(policy).not.toContain(
			"| General or Design, complex cross-layer invariants | strong / high              |",
		);
		expect(skill).toContain("When only one primary reviewer");
		expect(skill).toContain("does not pay a second Adversarial");
	});

	test("read-only Git may be grouped and the envelope carries stat and key paths", () => {
		expect(envelope).toContain("Grouped read-only Git commands are allowed");
		expect(envelope).toContain("DIFF STAT:");
		expect(envelope).toContain("KEY PATHS:");
		expect(envelope).toContain("Do not");
		expect(envelope).toContain("mutate Git");
		expect(envelope).not.toContain(
			"One simple Git command per invocation; no chains",
		);
		expect(skill).toContain("Grouped read-only Git");
		expect(skill).toContain("Git mutation stays forbidden");
	});

	test("same HEAD is reviewed again only on explicit request", () => {
		expect(skill).toContain(
			"the same HEAD does not receive another independent review unless",
		);
		expect(skill).toContain("the user explicitly requests one");
		expect(modes).toContain(
			"do not start another independent review of the same HEAD",
		);
	});

	test("Second Opinion uses one reviewer and a narrow scope", () => {
		expect(skill).toContain("Second Opinion");
		expect(skill).toContain("Do not run a broad General pass");
		expect(modes).toContain("Dispatch one reviewer");
		expect(modes).toContain("critical invariants, blind spots");
		expect(modes).toContain("untested assumptions");
		expect(start).toContain("Direct Mode does not use this dispatch table");
	});
});

describe("portable shared text", () => {
	test("published runtime files omit harness-specific tool names", () => {
		const forbidden = [
			"spawn_subagent",
			"update_plan",
			"wrap_up",
			"fork_turns",
		];
		for (const path of runtimeFiles) {
			const text = read(path);
			for (const name of forbidden) {
				expect(text).not.toContain(name);
			}
		}
		expect(envelope).toContain("map this envelope onto those fields");
		expect(envelope).toContain(
			"keep the read-only boundary in tool scope plus text",
		);
	});
});
