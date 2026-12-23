import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join, resolve } from "node:path";

const skillRoot = resolve(import.meta.dir, "..");
const skill = readFileSync(join(skillRoot, "SKILL.md"), "utf8");
const frontmatter = skill.split("---")[1] ?? "";
const body = skill.slice(skill.indexOf("# Documentation Lookup"));

describe("find-docs approved package", () => {
	test("keeps the current trigger for any library or API question", () => {
		const description = frontmatter.toLowerCase();
		expect(description).toContain("even when you think you know");
		expect(description).toMatch(/library|framework|sdk|cli/);
		expect(description).toContain("api");
		expect(description).toContain("whenever the user asks about a specific");
		expect(description).not.toMatch(
			/only when|only for (?:version )?migrations?|only for recent/,
		);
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
		expect(workflow).toMatch(/^ctx7 library /m);
		expect(workflow).toMatch(/^ctx7 docs /m);
		expect(workflow).not.toMatch(/^npx ctx7@latest /m);
	});
});
