import { afterEach, describe, expect, test } from "bun:test";
import {
	chmodSync,
	existsSync,
	mkdtempSync,
	readFileSync,
	rmSync,
	writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const skillRoot = resolve(import.meta.dir, "..");
const script = join(skillRoot, "scripts/watch-pr-checks.sh");
const read = (path: string) => readFileSync(join(skillRoot, path), "utf8");

const SHA = "a".repeat(40);
const OTHER_SHA = "b".repeat(40);
const PR_URL = "https://github.com/acme/app/pull/7";
const job = (id: number) =>
	`https://github.com/acme/app/actions/runs/1/job/${id}`;

type Run = {
	name: string;
	status?: string;
	conclusion?: string;
	id?: number;
	started?: string;
};
type Poll = { runs?: Run[]; statuses?: { context: string; state: string }[] };

/**
 * Fake `gh`. Each check-runs call advances to the next poll fixture (the last
 * one repeats) and the status call of the same poll reads the same fixture.
 * `pr view` answers line N of `shas` on its Nth call (the last one repeats).
 */
const FAKE_GH = `#!/usr/bin/env bash
D=$FAKE_GH_DIR
echo "$*" >>"$D/calls"
next() { # $1=counter name, $2=max
	local n; n=$(cat "$D/$1.n" 2>/dev/null || echo 1)
	echo $((n + 1)) >"$D/$1.n"
	((n > $2)) && n=$2
	echo "$n"
}
jq_filter() { while (($#)); do [[ $1 == --jq ]] && { echo "$2"; return; }; shift; done; }
case "$1 $2" in
"pr view")
	prv=$(cat "$D/headcount.n" 2>/dev/null || echo 0); prv=$((prv + 1)); echo $prv >"$D/headcount.n"
	if [[ -f "$D/pr_fail_after" ]]; then lim=$(cat "$D/pr_fail_after"); if ((prv > lim)); then echo "HTTP 502: Bad Gateway" >&2; exit 1; fi; fi
	sha=$(sed -n "$(next sha "$(wc -l <"$D/shas")")p" "$D/shas")
	echo "$sha ${PR_URL}" ;;
"api --hostname")
	[[ -e $D/api_fail ]] && { echo "HTTP 502: Bad Gateway" >&2; exit 1; }
	case "$*" in
	*check-runs*)
		if [[ -e "$D/cycle_polls" ]]; then
			n=$(cat "$D/poll.n" 2>/dev/null || echo 0); n=$((n % $(cat "$D/polls") + 1)); echo $((n + 1)) >"$D/poll.n"; echo "$n" >"$D/cur"
		else
			next poll "$(cat "$D/polls")" >"$D/cur"
		fi
		jq -c "$(jq_filter "$@")" "$D/runs.$(cat "$D/cur")" ;;
	*/status*) jq -c "$(jq_filter "$@")" "$D/status.$(cat "$D/cur")" ;;
	*/commits/*)
		echo "{\\"commit\\":{\\"committer\\":{\\"date\\":\\"$(cat "$D/head_date" 2>/dev/null || echo 2026-01-01T00:00:00Z)\\"}}}" | jq -r "$(jq_filter "$@")" ;;
	*/actions/jobs/*/logs)
		id=\${4#*/actions/jobs/}; id=\${id%/logs}
		[[ -e $D/log.$id ]] || { echo "HTTP 404: Not Found" >&2; exit 1; }
		cat "$D/log.$id" ;;
	esac ;;
*) echo "fake gh: unsupported $*" >&2; exit 1 ;;
esac
`;

let dirs: string[] = [];
afterEach(() => {
	for (const dir of dirs) rmSync(dir, { recursive: true, force: true });
	dirs = [];
});

const setup = (
	polls: Poll[],
	opts: {
		shas?: string[];
		logs?: Record<number, string>;
		apiFail?: boolean;
		prFailAfter?: number;
		cyclePolls?: boolean;
		headDate?: string;
	} = {},
) => {
	const dir = mkdtempSync(join(tmpdir(), "watch-ci-"));
	dirs.push(dir);
	writeFileSync(join(dir, "gh"), FAKE_GH);
	chmodSync(join(dir, "gh"), 0o755);
	writeFileSync(join(dir, "shas"), `${(opts.shas ?? [SHA]).join("\n")}\n`);
	writeFileSync(join(dir, "polls"), String(polls.length));
	if (opts.apiFail) writeFileSync(join(dir, "api_fail"), "");
	if (opts.prFailAfter !== undefined)
		writeFileSync(join(dir, "pr_fail_after"), String(opts.prFailAfter));
	if (opts.cyclePolls) writeFileSync(join(dir, "cycle_polls"), "");
	if (opts.headDate) writeFileSync(join(dir, "head_date"), opts.headDate);
	polls.forEach((poll, index) => {
		const runs = (poll.runs ?? []).map((run) => ({
			name: run.name,
			status: run.status ?? "completed",
			conclusion: run.conclusion ?? null,
			started_at: run.started ?? "2026-01-01T00:00:00Z",
			app: { slug: "github-actions" },
			html_url: job(run.id ?? 0),
		}));
		const statuses = (poll.statuses ?? []).map((s) => ({
			...s,
			target_url: `https://ci.example/${s.context}`,
		}));
		writeFileSync(
			join(dir, `runs.${index + 1}`),
			JSON.stringify({ check_runs: runs }),
		);
		writeFileSync(
			join(dir, `status.${index + 1}`),
			JSON.stringify({ statuses }),
		);
	});
	for (const [id, log] of Object.entries(opts.logs ?? {})) {
		writeFileSync(join(dir, `log.${id}`), log);
	}
	return dir;
};

const watch = (dir: string, ...args: string[]) => {
	const interval = args.includes("--interval") ? [] : ["--interval", "0"];
	const result = Bun.spawnSync(["bash", script, "7", ...interval, ...args], {
		env: {
			...process.env,
			PATH: `${dir}:${process.env.PATH}`,
			FAKE_GH_DIR: dir,
		},
	});
	const stdout = result.stdout.toString();
	const calls = existsSync(join(dir, "calls"))
		? readFileSync(join(dir, "calls"), "utf8")
		: "";
	return {
		code: result.exitCode,
		stdout,
		lines: stdout.trim().split("\n"),
		calls,
		polls: calls.match(/check-runs/g)?.length ?? 0,
	};
};

const lineIndex = (lines: string[], prefix: string) =>
	lines.findIndex((line) => line.startsWith(prefix));

describe("verdicts", () => {
	test("all checks green exits 0 with RESULT pass", () => {
		const dir = setup([
			{ runs: [{ name: "test", conclusion: "success", id: 1 }] },
		]);
		const { code, lines } = watch(dir);
		expect(code).toBe(0);
		expect(lines[0]).toBe(`WATCH\tpr=${PR_URL}\tsha=${SHA}`);
		expect(lines).toContain("RESULT\tpass");
		expect(lines.some((line) => line.startsWith("FAIL"))).toBe(false);
	});

	test("a verdict needs a second identical snapshot", () => {
		const dir = setup([
			{ runs: [{ name: "fast", conclusion: "success", id: 1 }] },
			{
				runs: [
					{ name: "fast", conclusion: "success", id: 1 },
					{ name: "late", conclusion: "failure", id: 2 },
				],
			},
		]);
		const { code, lines, polls } = watch(dir);
		expect(code).toBe(1);
		expect(lines).toContain(`FAILED\tfail\tlate\t${job(2)}`);
		expect(polls).toBe(3);
	});

	test("skipped and neutral runs count as passing", () => {
		const dir = setup([
			{
				runs: [
					{ name: "docs", conclusion: "skipped", id: 1 },
					{ name: "lint", conclusion: "neutral", id: 2 },
				],
			},
		]);
		expect(watch(dir).code).toBe(0);
	});

	test("a pending commit status keeps the watcher waiting", () => {
		const dir = setup([
			{ statuses: [{ context: "deploy", state: "pending" }] },
			{ statuses: [{ context: "deploy", state: "success" }] },
		]);
		const { code, polls } = watch(dir);
		expect(code).toBe(0);
		expect(polls).toBeGreaterThanOrEqual(2);
	});

	test("failing status and a cancelled run with no newer run are failures", () => {
		const dir = setup([
			{
				runs: [{ name: "build", conclusion: "cancelled", id: 3 }],
				statuses: [{ context: "vercel", state: "error" }],
			},
		]);
		const { code, lines } = watch(dir);
		expect(code).toBe(1);
		expect(lines).toContain(`FAILED\tcancel\tbuild\t${job(3)}`);
		expect(lines).toContain("FAILED\tfail\tvercel\thttps://ci.example/vercel");
	});

	test("a run cancelled by a newer run of the same check is ignored", () => {
		const dir = setup([
			{
				runs: [
					{
						name: "test",
						conclusion: "cancelled",
						id: 1,
						started: "2026-01-01T00:00:00Z",
					},
					{
						name: "test",
						conclusion: "success",
						id: 2,
						started: "2026-01-01T00:05:00Z",
					},
				],
			},
		]);
		const { code, lines } = watch(dir);
		expect(code).toBe(0);
		expect(lines.some((line) => line.startsWith("FAIL"))).toBe(false);
	});
});

describe("failure reporting", () => {
	test("reports each failure once as it lands and all of them at the end", () => {
		const dir = setup(
			[
				{
					runs: [
						{ name: "lint", conclusion: "failure", id: 11 },
						{ name: "test", status: "in_progress", id: 12 },
					],
				},
				{
					runs: [
						{ name: "lint", conclusion: "failure", id: 11 },
						{ name: "test", conclusion: "failure", id: 12 },
					],
					statuses: [{ context: "deploy", state: "success" }],
				},
			],
			{ logs: { 11: "2026-01-01T00:00:01.1234567Z boom: lint error\n" } },
		);
		const { code, lines, stdout, calls } = watch(dir);
		expect(code).toBe(1);
		expect(stdout.match(/^FAIL\tfail\tlint/gm)?.length).toBe(1);
		expect(lineIndex(lines, "FAIL\tfail\tlint")).toBeLessThan(
			lineIndex(lines, "FAIL\tfail\ttest"),
		);
		expect(lines).toContain("  | boom: lint error");
		expect(calls).toContain("repos/acme/app/actions/jobs/11/logs");
		const result = lineIndex(lines, "RESULT\tfail");
		expect(lines.slice(result + 1)).toEqual([
			`FAILED\tfail\tlint\t${job(11)}`,
			`FAILED\tfail\ttest\t${job(12)}`,
		]);
	});

	test("a missing log is reported, not silently dropped", () => {
		const dir = setup([
			{ runs: [{ name: "lint", conclusion: "failure", id: 11 }] },
		]);
		const { lines } = watch(dir);
		expect(lines).toContain("  | (log unavailable: HTTP 404: Not Found)");
	});

	test("--log-lines 0 prints no log", () => {
		const dir = setup(
			[{ runs: [{ name: "lint", conclusion: "failure", id: 11 }] }],
			{ logs: { 11: "boom\n" } },
		);
		const { stdout, calls } = watch(dir, "--log-lines", "0");
		expect(stdout).not.toContain("  | ");
		expect(calls).not.toContain("actions/jobs");
	});

	test("--fail-fast stops at the first failure and lists what is pending", () => {
		const dir = setup([
			{
				runs: [
					{ name: "lint", conclusion: "failure", id: 11 },
					{ name: "test", status: "queued", id: 12 },
				],
			},
		]);
		const { code, lines, polls } = watch(dir, "--fail-fast");
		expect(code).toBe(1);
		expect(lines).toContain("RESULT\tfail");
		expect(lines).toContain("PENDING\ttest");
		expect(polls).toBe(1);
	});
});

describe("pinning, timeouts and errors", () => {
	test("pins the PR resolved at start instead of the current branch", () => {
		const dir = setup([
			{ runs: [{ name: "test", conclusion: "success", id: 1 }] },
		]);
		const views = watch(dir)
			.calls.split("\n")
			.filter((call) => call.startsWith("pr view"));
		expect(views[0]).toStartWith("pr view 7 ");
		expect(views.length).toBeGreaterThan(1);
		for (const call of views.slice(1)) {
			expect(call).toStartWith(`pr view ${PR_URL} `);
		}
	});

	test("a push after some polls ends with head-changed and no stale summary", () => {
		const dir = setup(
			[
				{
					runs: [
						{ name: "lint", conclusion: "failure", id: 11 },
						{ name: "test", status: "queued", id: 12 },
					],
				},
			],
			{ shas: [SHA, SHA, SHA, OTHER_SHA] },
		);
		const { code, lines } = watch(dir, "--log-lines", "0");
		expect(code).toBe(4);
		expect(lines).toContain(`HEAD_CHANGED\t${SHA}\t${OTHER_SHA}`);
		expect(lines.at(-1)).toBe("RESULT\thead-changed");
	});

	test("--timeout 0 is a single snapshot that exits 2 while pending", () => {
		const dir = setup([{ runs: [{ name: "test", status: "in_progress" }] }]);
		const { code, lines, polls } = watch(dir, "--timeout", "0");
		expect(code).toBe(2);
		expect(lines).toContain("RESULT\ttimeout");
		expect(lines).toContain("PENDING\ttest");
		expect(polls).toBe(1);
	});

	test("--timeout 0 returns a finished snapshot without a second poll", () => {
		const dir = setup([{ runs: [{ name: "test", conclusion: "success" }] }]);
		const { code, lines, polls } = watch(dir, "--timeout", "0");
		expect(code).toBe(0);
		expect(lines).toContain("RESULT\tpass");
		expect(polls).toBe(1);
	});

	test("--timeout 0 does not chase a changing terminal set", () => {
		const dir = setup(
			[
				{ runs: [{ name: "test", conclusion: "success" }] },
				{
					runs: [
						{ name: "test", conclusion: "success" },
						{ name: "late", conclusion: "success" },
					],
				},
			],
			{ cyclePolls: true },
		);
		const { code, lines, polls } = watch(dir, "--timeout", "0");
		expect(code).toBe(0);
		expect(lines).toContain("RESULT\tpass");
		expect(polls).toBe(1);
	});

	test("--expected-sha rejects a watcher armed against a newer head", () => {
		const dir = setup([{ runs: [{ name: "test", status: "in_progress" }] }]);
		const { code, lines } = watch(dir, "--expected-sha", OTHER_SHA);
		expect(code).toBe(4);
		expect(lines).toContain(`HEAD_CHANGED\t${OTHER_SHA}\t${SHA}`);
		expect(lines.at(-1)).toBe("RESULT\thead-changed");
	});

	test("an unreadable head head recheck cannot produce a stale pass", () => {
		const dir = setup([{ runs: [{ name: "test", conclusion: "success" }] }], {
			prFailAfter: 1,
		});
		const { code, lines } = watch(dir);
		expect(code).toBe(3);
		expect(lines).not.toContain("RESULT\tpass");
		expect(lines.at(-1)).toStartWith("RESULT\terror\tcannot read PR head");
	});

	test("a commit status failure on a later page is not a pass", () => {
		const statuses = Array.from({ length: 101 }, (_, index) => ({
			context: `status-${index}`,
			state: index === 100 ? "error" : "success",
		}));
		const dir = setup([{ statuses }]);
		const { code, lines, calls } = watch(dir);
		expect(code).toBe(1);
		expect(lines).toContain("RESULT\tfail");
		expect(calls).toContain("--paginate repos/acme/app/commits/");
		expect(calls).toContain("/status?per_page=100");
	});

	test("a finite timeout expires after several polls", () => {
		const dir = setup([{ runs: [{ name: "test", status: "in_progress" }] }]);
		const { code, polls } = watch(dir, "--timeout", "1", "--interval", "1");
		expect(code).toBe(2);
		expect(polls).toBeGreaterThanOrEqual(2);
	});

	test("checks that appear within the startup window are watched", () => {
		const dir = setup([
			{},
			{ runs: [{ name: "test", conclusion: "success", id: 1 }] },
		]);
		expect(watch(dir).code).toBe(0);
	});

	test("no checks after the startup window exits 3", () => {
		const dir = setup([{}]);
		const { code, lines } = watch(dir, "--startup", "0");
		expect(code).toBe(3);
		expect(lines).toContain("RESULT\tno-checks");
	});

	test("a snapshot of an old head with no checks exits 3", () => {
		const dir = setup([{}]);
		const { code, lines } = watch(dir, "--timeout", "0");
		expect(code).toBe(3);
		expect(lines).toContain("RESULT\tno-checks");
	});

	test("a snapshot of a fresh head with no checks is a timeout", () => {
		const dir = setup([{}], { headDate: new Date().toISOString() });
		const { code, lines } = watch(dir, "--timeout", "0");
		expect(code).toBe(2);
		expect(lines).toContain("RESULT\ttimeout");
	});

	test("an API failure in a snapshot is an error, not a timeout", () => {
		const dir = setup([{}], { apiFail: true });
		const { code, lines } = watch(dir, "--timeout", "0");
		expect(code).toBe(3);
		expect(lines.at(-1)).toBe(
			"RESULT\terror\tGitHub API failed: HTTP 502: Bad Gateway",
		);
	});

	test("repeated API failures in a watcher end with an error", () => {
		const dir = setup([{}], { apiFail: true });
		const { code, lines } = watch(dir, "--startup", "0");
		expect(code).toBe(3);
		expect(lines.at(-1)).toStartWith("RESULT\terror\tGitHub API failed");
	});

	test("an unresolvable PR is an error", () => {
		const dir = setup([{}], { shas: [""] });
		const { code, lines } = watch(dir);
		expect(code).toBe(3);
		expect(lines[0]).toStartWith("RESULT\terror\tcannot resolve PR");
	});

	test("an invalid option is a tool error, not a CI failure", () => {
		const dir = setup([{}]);
		const { code, lines } = watch(dir, "--interval", "soon");
		expect(code).toBe(3);
		expect(lines[0]).toStartWith("RESULT\terror");
	});
});

describe("skill contract", () => {
	const skill = read("SKILL.md");
	const usage = read("scripts/watch-pr-checks.sh");

	test("frontmatter names the skill and states when to use it", () => {
		expect(skill).toMatch(/^---\nname: watch-ci\ndescription: Use when /);
	});

	test("every exit code in the script is handled in SKILL.md", () => {
		const codes = [
			[0, "pass", "0 pass"],
			[1, "fail", "1 failure"],
			[2, "timeout", "2 timeout"],
			[3, "no-checks", "3 no checks"],
			[4, "head-changed", "4 PR head changed"],
		] as const;
		for (const [code, result, documented] of codes) {
			expect(usage).toContain(documented);
			expect(skill).toMatch(new RegExp(`\\| ${code}\\s+\\| \`${result}`));
		}
	});

	test("native monitoring takes precedence over the script", () => {
		expect(skill).toContain("Native monitoring first");
		expect(read("harness-mapping.md")).toMatch(/\| Native PR\/CI monitor/);
	});

	test("relative links resolve", () => {
		for (const path of ["SKILL.md", "harness-mapping.md"]) {
			for (const [, link] of read(path).matchAll(/\]\(([^)#]+)\)/g)) {
				if (/^[a-z]+:/.test(link)) continue;
				expect(existsSync(join(skillRoot, link))).toBe(true);
			}
		}
	});

	test("evals parse and cover the discipline scenarios", async () => {
		const evals = await Bun.file(join(skillRoot, "evals/evals.json")).json();
		expect(evals.skill_name).toBe("watch-ci");
		expect(evals.evals.length).toBeGreaterThanOrEqual(7);
	});
});
