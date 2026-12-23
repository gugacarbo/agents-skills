import { describe, expect, test } from "bun:test";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";

const skillRoot = resolve(import.meta.dir, "..");
const read = (path: string) => readFileSync(join(skillRoot, path), "utf8");

const aliasBullet = (text: string, alias: string) => {
	const lines = text.split("\n");
	const start = lines.findIndex(
		(entry) => entry.includes(`\`${alias}\``) && entry.includes(":"),
	);
	if (start < 0) return "";
	const collected = [lines[start]];
	for (let index = start + 1; index < lines.length; index += 1) {
		const entry = lines[index];
		if (!entry.startsWith("  ") || entry.trimStart().startsWith("- ")) break;
		collected.push(entry);
	}
	return collected.join(" ");
};

const numberedStep = (skill: string, step: number) => {
	const lines = skill.split("\n");
	const start = lines.findIndex((entry) => entry.startsWith(`${step}. `));
	if (start < 0) return "";
	const collected = [lines[start]];
	for (let index = start + 1; index < lines.length; index += 1) {
		if (/^\d+\. /.test(lines[index])) break;
		collected.push(lines[index]);
	}
	return collected.join("\n");
};

describe("repo-governance", () => {
	test("declares name, English description, and on-demand triggers", () => {
		const skill = read("SKILL.md");
		expect(skill).toContain("name: repo-governance");
		expect(skill).toMatch(/description: Use when asked to set up/);
		expect(skill).toContain("Do not use for routine coding");
		expect(skill).toContain("installing CASA");
	});

	test("requires a plan and owner authorization before writes", () => {
		const skill = read("SKILL.md");
		expect(skill).toContain("write files only after the owner authorizes");
		expect(skill).toContain("I trust you");
		expect(skill).toContain("Urgency is not authorization");
		expect(skill).toContain("Naming gates to remove is not authorization");
		expect(skill).toMatch(/L1.*L2.*never a no-op|never a no-op on `L1`\/`L2`/);
	});

	test("loads CASA rules from the casa stack file and keeps them out of shared text", () => {
		const skill = read("SKILL.md");
		const casa = read("references/stacks/casa.md");
		const profiles = read("references/profiles.md");
		const gates = read("references/gates.md");
		expect(skill).toContain("references/stacks/casa.md");
		expect(skill).toMatch(/CASA markers/);
		expect(casa).toContain("validate / DoD block");
		expect(casa).toContain("check:*");
		expect(casa).toMatch(/hooks/i);
		expect(casa).toMatch(/CI/);
		expect(casa).toMatch(/do not (bind|create|edit|rewrite).*hook/i);
		expect(casa).toMatch(/do not (point CI|create, edit, or rewrite CI)/i);
		expect(casa).toMatch(/skip/i);
		const step7 = numberedStep(skill, 7);
		const step8 = numberedStep(skill, 8);
		expect(step7).toMatch(/loaded stack file/i);
		expect(step8).toMatch(/skip this step/i);
		expect(step8).toMatch(/loaded stack file/i);
		expect(step7).not.toMatch(/casa/i);
		expect(step8).not.toMatch(/casa/i);
		expect(skill).not.toContain("validate / DoD block");
		expect(skill).not.toContain("install CASA, ADR, Spec, or `docs-check`");
		expect(skill).not.toMatch(/Do not bind hooks/);
		expect(profiles).not.toMatch(/CASA/);
		expect(gates).not.toMatch(/CASA/);
	});

	test("references resolve for profiles, gates, and every v1 stack", () => {
		const skill = read("SKILL.md");
		const refs = [
			"references/profiles.md",
			"references/gates.md",
			"references/stacks/generic.md",
			"references/stacks/bun.md",
			"references/stacks/node.md",
			"references/stacks/rust.md",
			"references/stacks/php.md",
			"references/stacks/python.md",
			"references/stacks/cad.md",
			"references/stacks/firmware.md",
			"references/stacks/casa.md",
		];
		for (const ref of refs) {
			expect(skill).toContain(ref);
			expect(existsSync(join(skillRoot, ref))).toBe(true);
		}
	});

	test("stack check:ci keeps lint and typecheck in the merge chain", () => {
		const stacks = [
			"references/stacks/bun.md",
			"references/stacks/node.md",
			"references/stacks/python.md",
			"references/stacks/php.md",
			"references/stacks/rust.md",
		];
		for (const path of stacks) {
			const ci = aliasBullet(read(path), "check:ci");
			expect(ci.toLowerCase()).toContain("lint");
			expect(ci.toLowerCase()).toMatch(/typecheck|clippy|static analysis/);
			expect(ci.toLowerCase()).toMatch(/test/);
		}
	});

	test("firmware check:fast is the documented exception in profiles, gates, and firmware", () => {
		const profiles = read("references/profiles.md");
		const gates = read("references/gates.md");
		const firmware = read("references/stacks/firmware.md");
		for (const text of [profiles, gates, firmware, read("SKILL.md")]) {
			expect(text).toMatch(/Firmware/);
			expect(text).toMatch(/check:fast/);
			expect(text.toLowerCase()).toMatch(/build/);
		}
		expect(firmware).toMatch(/promotion|promoted|L1|L2/);
		expect(aliasBullet(firmware, "check:ci").toLowerCase()).not.toMatch(
			/^-\s*`check:ci`:\s*build on the runner/,
		);
	});

	test("profile and gate tables keep lint and typecheck in check:ci", () => {
		const profiles = read("references/profiles.md");
		const gates = read("references/gates.md");
		expect(profiles.toLowerCase()).toMatch(
			/`check:ci`[\s\S]*lint \+ typecheck/,
		);
		expect(gates.toLowerCase()).toMatch(
			/lint \+ typecheck \+ tests \+ build[\s\S]*`check:ci`/,
		);
		expect(profiles).not.toContain("unit suite + build");
		expect(gates).not.toContain("unit suite + build");
	});

	test("loads every detected stack and keeps one root alias set", () => {
		const skill = read("SKILL.md");
		expect(skill).toMatch(/Git root and\s+in packages/);
		expect(skill).toContain("one root");
		expect(skill).toMatch(/every (detected|matching) stack/i);
		expect(skill).toContain("PHP");
		expect(skill).toContain("Bun");
		expect(skill).toContain("Tauri");
		expect(skill).toContain("Python");
		expect(skill).toContain("CAD");
		expect(read("references/stacks/php.md")).toMatch(/composer run/);
	});

	test("numbered flow states the anti-overengineering ceiling", () => {
		const skill = read("SKILL.md");
		expect(skill).toContain("CSpell");
		expect(skill).toContain("Storybook");
		expect(skill).toMatch(/coverage/i);
		expect(skill).toContain("E2E");
		expect(skill).toMatch(/without an explicit owner request/);
		expect(skill).toMatch(/`L0`\/`L1`/);
	});

	test("negative triggers name overlapping skills", () => {
		const skill = read("SKILL.md");
		expect(skill).toContain("orchestrate-review");
		expect(skill).toContain("create-pr");
		expect(skill).toContain("commit-changes");
	});

	test("evals parse and cover authorization, L0 setup, audit, CASA, and a near-miss", async () => {
		const evals = await Bun.file(join(skillRoot, "evals/evals.json")).json();
		expect(evals.skill_name).toBe("repo-governance");
		expect(evals.evals.map((item: { name: string }) => item.name)).toEqual([
			"setup-propose-and-wait",
			"setup-apply-l0-after-approval",
			"audit-overgoverned-wait-to-remove",
			"casa-edit-dod-only",
			"near-miss-add-unit-test",
			"setup-apply-l1-node-check-ci",
			"casa-keep-hooks-and-ci",
			"monorepo-php-bun-root-aliases",
			"setup-apply-firmware-l0",
			"setup-apply-python-cad",
			"setup-apply-generic-stack",
		]);
		const fixtures = readdirSync(join(skillRoot, "evals/fixtures"));
		expect(fixtures.sort()).toEqual([
			"casa-bun",
			"casa-bun-hooks-ci",
			"firmware-l0",
			"generic-unknown",
			"l0-bun-prototype",
			"l1-bun-personal",
			"l1-node-personal",
			"l1-overgoverned",
			"monorepo-php-bun",
			"near-miss-code",
			"python-cad",
		]);
		const casaEval = evals.evals.find(
			(item: { name: string }) => item.name === "casa-keep-hooks-and-ci",
		);
		expect(casaEval.expectations.join(" ")).toMatch(/hook/i);
		expect(casaEval.expectations.join(" ")).toMatch(/workflow|CI/i);
		const monorepoEval = evals.evals.find(
			(item: { name: string }) => item.name === "monorepo-php-bun-root-aliases",
		);
		expect(monorepoEval.expectations.join(" ")).toMatch(/composer run/);
		expect(monorepoEval.expectations.join(" ")).toMatch(/echo stub/i);
		const genericEval = evals.evals.find(
			(item: { name: string }) => item.name === "setup-apply-generic-stack",
		);
		expect(genericEval.expectations.join(" ")).not.toMatch(/Justfile/);
		expect(
			existsSync(join(skillRoot, "evals/fixtures/generic-unknown/Makefile")),
		).toBe(true);
		expect(
			existsSync(join(skillRoot, "evals/fixtures/generic-unknown/Justfile")),
		).toBe(false);
		expect(
			existsSync(
				join(skillRoot, "evals/fixtures/monorepo-php-bun/bin/composer"),
			),
		).toBe(true);
	});
});
