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
const catalogSection = readme.slice(readme.indexOf("## Skills incluídas"));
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

	test("keeps the isolation rule in AGENTS.md", () => {
		const agents = readFileSync(join(REPO_ROOT, "AGENTS.md"), "utf8");
		expect(agents).toContain(
			"Use um worktree quando houver WIP, trabalho em paralelo ou pedido explícito.",
		);
		expect(agents).not.toContain("using-git-worktrees");
	});
});
