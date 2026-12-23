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

	test("keeps CASA out of scope except preserving an existing DoD block", () => {
		const skill = read("SKILL.md");
		expect(skill).toContain("install CASA, ADR, Spec, or `docs-check`");
		expect(skill).toContain("validate / DoD block");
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

	test("firmware check:fast is the documented exception to the profile table", () => {
		const profiles = read("references/profiles.md");
		const firmware = read("references/stacks/firmware.md");
		expect(profiles).toContain("Firmware");
		expect(profiles).toContain("check:fast");
		expect(firmware).toContain("firmware build");
		expect(read("SKILL.md")).toMatch(/Firmware\s+`check:fast`/);
	});

	test("detects nested manifests and keeps one root alias set", () => {
		const skill = read("SKILL.md");
		expect(skill).toMatch(/Git root and\s+in packages/);
		expect(skill).toContain("one root");
		expect(skill).toContain("Tauri");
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
		]);
		const fixtures = readdirSync(join(skillRoot, "evals/fixtures"));
		expect(fixtures.sort()).toEqual([
			"casa-bun",
			"l0-bun-prototype",
			"l1-bun-personal",
			"l1-node-personal",
			"l1-overgoverned",
			"near-miss-code",
		]);
	});
});
