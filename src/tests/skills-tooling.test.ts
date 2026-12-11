import { describe, expect, test } from "bun:test";
import { join } from "node:path";
import {
	cleanup,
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
					"Use when testing the scaffold.",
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
				"---\nname: sample\ndescription: Use when testing generated caches.\n---\n\nSee [tool](eval-viewer/tool.py).\n",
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
});
