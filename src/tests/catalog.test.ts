import { describe, expect, test } from "bun:test";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { REPO_ROOT } from "./helpers";

const skillsRoot = join(REPO_ROOT, "skills");
const publishedSkills = readdirSync(skillsRoot, { withFileTypes: true })
	.filter((entry) => entry.isDirectory())
	.map((entry) => entry.name)
	.filter((name) => existsSync(join(skillsRoot, name, "SKILL.md")));

const readme = readFileSync(join(REPO_ROOT, "README.md"), "utf8");
const catalogStart = readme.indexOf("## Skills incluídas");
const catalogSection = readme.slice(
	catalogStart,
	readme.indexOf("\n## ", catalogStart + 1),
);
const catalogNames = [...catalogSection.matchAll(/^\|\s*`([^`]+)`\s*\|/gm)].map(
	(match) => match[1],
);

describe("published skill catalog", () => {
	test("omits using-git-worktrees from source, README, and installer inputs", () => {
		expect(publishedSkills).not.toContain("using-git-worktrees");
		expect(existsSync(join(skillsRoot, "using-git-worktrees"))).toBe(false);
		expect(readme).not.toContain("using-git-worktrees");
		expect(catalogNames.length).toBeGreaterThan(0);
		for (const name of catalogNames) {
			expect(publishedSkills).toContain(name);
		}
	});

	test("lists every published skill once with owner, source and review date", () => {
		expect([...catalogNames].sort()).toEqual([...publishedSkills].sort());

		const rows = catalogSection
			.split("\n")
			.filter((line) => /^\|\s*`/.test(line))
			.map((line) =>
				line
					.split("|")
					.slice(1, -1)
					.map((cell) => cell.trim()),
			);
		for (const [skill, , owner, source, reviewed] of rows) {
			const name = skill?.replaceAll("`", "");
			expect(owner).toMatch(/^@[\w-]+$/);
			expect(source).toBe(`[skills/${name}](skills/${name}/SKILL.md)`);
			expect(reviewed).toMatch(/^\d{4}-\d{2}-\d{2}$/);
			expect(Number.isNaN(Date.parse(reviewed ?? ""))).toBe(false);
		}
	});

	test("keeps the isolation rule in AGENTS.md", () => {
		const agents = readFileSync(join(REPO_ROOT, "AGENTS.md"), "utf8");
		expect(agents).toContain(
			"Use um worktree quando houver WIP, trabalho em paralelo ou pedido explícito.",
		);
		expect(agents).not.toContain("using-git-worktrees");
	});
});
