import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join, resolve } from "node:path";

const skillRoot = resolve(import.meta.dir, "..");
const skill = readFileSync(join(skillRoot, "SKILL.md"), "utf8");
const frontmatter = skill.split("---")[1] ?? "";
const body = skill.slice(skill.indexOf("# Documentation Lookup"));
const description = frontmatter
	.replace(/^[\s\S]*description:\s*(?:>-\n)?/, "")
	.replace(/\nname:[\s\S]*$/, "")
	.replace(/\s+/g, " ")
	.trim();

describe("find-docs approved package", () => {
	test("keeps the broad trigger and rewrites the description as trigger only", () => {
		const text = description.toLowerCase();
		expect(text).toContain("even when you think you know");
		expect(text).toMatch(/library|framework|sdk|cli/);
		expect(text).toContain("api");
		expect(text).toMatch(/use when|use for/);
		expect(text).toMatch(/do not use|don't use/);
		expect(text).not.toMatch(
			/only when|only for (?:version )?migrations?|only for recent/,
		);
		expect(text).not.toMatch(/\bctx7\b|\bbunx\b|\bnpx\b/);
		expect(description.split(/\s+/).length).toBeLessThanOrEqual(45);
		expect(description.split(/\s+/).length).toBeGreaterThanOrEqual(25);
	});

	test("SKILL.md stays within about 150 lines", () => {
		const lineCount = skill.endsWith("\n")
			? skill.split("\n").length - 1
			: skill.split("\n").length;
		expect(lineCount).toBeLessThanOrEqual(150);
	});

	test("prefers local ctx7 or bunx and uses npx only as fallback", () => {
		expect(body).toMatch(
			/local(?:ly installed)? `ctx7`|`ctx7` (?:already )?on `PATH`/i,
		);
		expect(body).toContain("bunx");
		expect(body).toMatch(/npx ctx7@latest/);
		expect(body.toLowerCase()).toContain("fallback");
		expect(body).not.toMatch(
			/Run commands with `npx ctx7@latest` so setup always uses the latest CLI/,
		);

		const runnerBlock = body.slice(0, body.indexOf("## Workflow"));
		const localIdx = runnerBlock.search(/`ctx7`/);
		const bunxIdx = runnerBlock.indexOf("bunx");
		const npxIdx = runnerBlock.indexOf("npx ctx7@latest");
		expect(localIdx).toBeGreaterThanOrEqual(0);
		expect(bunxIdx).toBeGreaterThan(localIdx);
		expect(npxIdx).toBeGreaterThan(bunxIdx);
	});

	test("workflow examples follow the chosen runner instead of defaulting to npx", () => {
		const workflow = body.slice(body.indexOf("## Workflow"));
		expect(workflow).toMatch(/ctx7 library /);
		expect(workflow).toMatch(/ctx7 docs /);
		expect(workflow).not.toMatch(/^npx ctx7@latest /m);
	});
});
