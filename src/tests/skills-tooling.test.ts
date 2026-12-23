import { describe, expect, test } from "bun:test";
import { symlinkSync } from "node:fs";
import { join } from "node:path";
import {
	cleanup,
	ensureDir,
	expectExists,
	expectFailure,
	expectSuccess,
	makeTempDir,
	REPO_ROOT,
	run,
	write,
} from "./helpers";

const newSkill = join(REPO_ROOT, "scripts", "new-skill");
const skillsCheck = join(REPO_ROOT, "scripts", "skills-check");

function writeSkillWithLines(root: string, name: string, lines: number): void {
	const header = [
		"---",
		`name: ${name}`,
		"description: Use when testing the line ceiling. Do not use for production deploys.",
		"---",
		"",
	];
	const body = Array.from(
		{ length: Math.max(0, lines - header.length) },
		(_, i) => `Line ${i}`,
	);
	write(
		join(root, "skills", name, "SKILL.md"),
		`${[...header, ...body].join("\n")}\n`,
	);
}

describe("skill authoring tooling", () => {
	test("new-skill scaffolds a skill that passes skills-check", () => {
		const root = makeTempDir("new-skill-test");
		try {
			expectSuccess(
				run([
					"python3",
					newSkill,
					"sample-skill",
					"--description",
					"Use when testing the scaffold. Do not use for production deploys.",
					"--with-tests",
					"--root",
					root,
				]),
			);
			expectExists(join(root, "skills", "sample-skill", "SKILL.md"));
			expectExists(join(root, "skills", "sample-skill", "package.json"));
			expectExists(
				join(root, "skills", "sample-skill", "tests", "tests.test.ts"),
			);
			expectSuccess(run(["python3", skillsCheck, "--root", root]));
		} finally {
			cleanup(root);
		}
	});

	test("new-skill rejects names that are not kebab-case", () => {
		const root = makeTempDir("new-skill-invalid-test");
		try {
			expectFailure(
				run([
					"python3",
					newSkill,
					"Bad_Name",
					"--description",
					"x",
					"--root",
					root,
				]),
			);
		} finally {
			cleanup(root);
		}
	});

	test("new-skill rejects a description without a negative trigger", () => {
		const root = makeTempDir("new-skill-description-test");
		try {
			expectFailure(
				run([
					"python3",
					newSkill,
					"sample-skill",
					"--description",
					"Use when testing the scaffold.",
					"--root",
					root,
				]),
			);
		} finally {
			cleanup(root);
		}
	});

	test("skills-check reports invalid metadata and reserved directories", () => {
		const root = makeTempDir("skills-check-metadata-test");
		try {
			const skill = join(root, "skills", "sample");
			write(
				join(skill, "SKILL.md"),
				"---\nname: other\ndescription: Faz coisas e não está em inglês.\n---\n\nSee [guide](references/build/guide.md).\n",
			);
			write(join(skill, "references", "build", "guide.md"), "guide\n");

			const result = run(["python3", skillsCheck, "--root", root]);
			expect(result.exitCode & 32).toBe(32);
			expect(result.stdout).toContain("name 'other' difere do diretório");
			expect(result.stdout).toContain("deve ser escrita em inglês");
			expect(result.stdout).toContain("references/build: nome reservado");
		} finally {
			cleanup(root);
		}
	});

	test("skills-check ignores generated __pycache__ directories", () => {
		const root = makeTempDir("skills-check-pycache-test");
		try {
			const skill = join(root, "skills", "sample");
			write(
				join(skill, "SKILL.md"),
				"---\nname: sample\ndescription: Use when testing generated caches. Do not use for production deploys.\n---\n\nSee [tool](eval-viewer/tool.py).\n",
			);
			write(join(skill, "eval-viewer", "tool.py"), "print('ok')\n");
			write(
				join(skill, "eval-viewer", "__pycache__", "tool.pyc"), // cspell:disable-line
				"bytecode\n",
			);

			const result = run(["python3", skillsCheck, "--root", root]);
			expect(result.exitCode).toBe(0);
			expect(result.stdout).not.toContain("__pycache__");
		} finally {
			cleanup(root);
		}
	});

	test("skills-check fails on a SKILL.md over the default line ceiling", () => {
		const root = makeTempDir("skills-check-ceiling-test");
		try {
			const skill = join(root, "skills", "sample");
			const body = Array.from({ length: 160 }, (_, i) => `Line ${i}`).join(
				"\n",
			);
			write(
				join(skill, "SKILL.md"),
				`---\nname: sample\ndescription: Use when testing the line ceiling. Do not use for production deploys.\n---\n\n${body}\n`,
			);

			const result = run(["python3", skillsCheck, "--root", root]);
			expect(result.exitCode & 32).toBe(32);
			expect(result.stdout).toContain("SKILL.md com");
			expect(result.stdout).toContain("teto");
		} finally {
			cleanup(root);
		}
	});

	test("skills-check fails when create-pr exceeds the default ceiling", () => {
		const root = makeTempDir("skills-check-create-pr-ceiling-test");
		try {
			writeSkillWithLines(root, "create-pr", 151);
			const result = run(["python3", skillsCheck, "--root", root]);
			expect(result.exitCode & 32).toBe(32);
			expect(result.stdout).toContain("skills/create-pr/SKILL.md");
			expect(result.stdout).toContain("teto 150");
		} finally {
			cleanup(root);
		}
	});

	test("skills-check fails when test-driven-development exceeds 100 lines", () => {
		const root = makeTempDir("skills-check-tdd-ceiling-test");
		try {
			writeSkillWithLines(root, "test-driven-development", 101);
			const result = run(["python3", skillsCheck, "--root", root]);
			expect(result.exitCode & 32).toBe(32);
			expect(result.stdout).toContain("teto 100");
		} finally {
			cleanup(root);
		}
	});

	test("skills-check accepts test-driven-development at 100 lines", () => {
		const root = makeTempDir("skills-check-tdd-ok-test");
		try {
			writeSkillWithLines(root, "test-driven-development", 100);
			expectSuccess(run(["python3", skillsCheck, "--root", root]));
		} finally {
			cleanup(root);
		}
	});

	test("skills-check fails when orchestrate-implementation exceeds 200 lines", () => {
		const root = makeTempDir("skills-check-oi-ceiling-test");
		try {
			writeSkillWithLines(root, "orchestrate-implementation", 201);
			const result = run(["python3", skillsCheck, "--root", root]);
			expect(result.exitCode & 32).toBe(32);
			expect(result.stdout).toContain("teto 200");
		} finally {
			cleanup(root);
		}
	});

	test("skills-check accepts orchestrate-implementation at 200 lines", () => {
		const root = makeTempDir("skills-check-oi-ok-test");
		try {
			writeSkillWithLines(root, "orchestrate-implementation", 200);
			expectSuccess(run(["python3", skillsCheck, "--root", root]));
		} finally {
			cleanup(root);
		}
	});

	test("skills-check fails when create-pr description lacks a negative trigger", () => {
		const root = makeTempDir("skills-check-create-pr-description-test");
		try {
			write(
				join(root, "skills", "create-pr", "SKILL.md"),
				"---\nname: create-pr\ndescription: Use when preparing or opening a pull request.\n---\n\n# Create PR\n",
			);

			const result = run(["python3", skillsCheck, "--root", root]);
			expect(result.exitCode & 32).toBe(32);
			expect(result.stdout).toContain("quando não usar");
		} finally {
			cleanup(root);
		}
	});

	test("skills-check fails when a description is long or missing a negative trigger", () => {
		const root = makeTempDir("skills-check-description-test");
		try {
			write(
				join(root, "skills", "sample", "SKILL.md"),
				"---\nname: sample\ndescription: Use when testing a description that rambles past the short trigger budget with extra procedure words that belong in the body rather than in a catalog listing of skills.\n---\n\n# Sample\n",
			);

			const result = run(["python3", skillsCheck, "--root", root]);
			expect(result.exitCode & 32).toBe(32);
			expect(result.stdout).toContain("description");
		} finally {
			cleanup(root);
		}
	});

	test("skills-check fails when shared skill text names a harness-specific tool", () => {
		const root = makeTempDir("skills-check-portability-test");
		try {
			write(
				join(root, "skills", "sample", "SKILL.md"),
				"---\nname: sample\ndescription: Use when testing portability. Do not use for production deploys.\n---\n\nCall spawn_subagent to start work.\n",
			);

			const result = run(["python3", skillsCheck, "--root", root]);
			expect(result.exitCode & 32).toBe(32);
			expect(result.stdout).toContain("harness");
		} finally {
			cleanup(root);
		}
	});

	test("skills-check allows harness-specific names in references/*-<harness>.md", () => {
		const root = makeTempDir("skills-check-harness-ref-test");
		try {
			write(
				join(root, "skills", "sample", "SKILL.md"),
				"---\nname: sample\ndescription: Use when testing harness references. Do not use for production deploys.\n---\n\nRead [tools](references/tools-claude.md) only on that harness.\n",
			);
			write(
				join(root, "skills", "sample", "references", "tools-claude.md"),
				"Use spawn_subagent on this harness.\n",
			);

			expectSuccess(run(["python3", skillsCheck, "--root", root]));
		} finally {
			cleanup(root);
		}
	});

	test("skills-check fails on a broken symlink", () => {
		const root = makeTempDir("skills-check-symlink-test");
		try {
			write(
				join(root, "skills", "sample", "SKILL.md"),
				"---\nname: sample\ndescription: Use when testing broken links. Do not use for production deploys.\n---\n\n# Sample\n",
			);
			ensureDir(join(root, "skills", "sample", "references"));
			symlinkSync(
				"missing.md",
				join(root, "skills", "sample", "references", "gone.md"),
			);

			const result = run(["python3", skillsCheck, "--root", root]);
			expect(result.exitCode & 64).toBe(64);
			expect(result.stdout).toContain("SYMLINK");
		} finally {
			cleanup(root);
		}
	});

	test("skills-check fails when the same skill name diverges across harness trees", () => {
		const root = makeTempDir("skills-check-divergence-test");
		try {
			write(
				join(root, "skills", "sample", "SKILL.md"),
				"---\nname: sample\ndescription: Use when testing divergence. Do not use for production deploys.\n---\n\ncanonical\n",
			);
			write(
				join(root, ".claude", "skills", "sample", "SKILL.md"),
				"---\nname: sample\ndescription: Use when testing divergence. Do not use for production deploys.\n---\n\ncopy\n",
			);

			const result = run(["python3", skillsCheck, "--root", root]);
			expect(result.exitCode & 64).toBe(64);
			expect(result.stdout).toContain("DIVERGE");
		} finally {
			cleanup(root);
		}
	});

	test("skills-check accepts a harness tree that symlinks to the canonical skill", () => {
		const root = makeTempDir("skills-check-symlink-ok-test");
		try {
			write(
				join(root, "skills", "sample", "SKILL.md"),
				"---\nname: sample\ndescription: Use when testing canonical links. Do not use for production deploys.\n---\n\ncanonical\n",
			);
			ensureDir(join(root, ".claude", "skills"));
			symlinkSync(
				join(root, "skills", "sample"),
				join(root, ".claude", "skills", "sample"),
			);

			expectSuccess(run(["python3", skillsCheck, "--root", root]));
		} finally {
			cleanup(root);
		}
	});

	test("commit-changes and skill-master stay within the default line ceiling", () => {
		const result = run(["python3", skillsCheck, "--root", REPO_ROOT]);
		expect(result.stdout).not.toContain("skills/commit-changes/SKILL.md:");
		expect(result.stdout).not.toContain("skills/skill-master/SKILL.md:");
	});
});
