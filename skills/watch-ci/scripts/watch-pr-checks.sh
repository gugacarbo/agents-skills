#!/usr/bin/env bash
# watch-pr-checks.sh — wait for the checks of a pull request's head commit.
# Pins the PR and its head SHA at start, prints each failure as soon as it
# lands and every failure again at the end. Silent while checks are pending,
# so a background watcher does not flood the agent's context.
# Requires: gh (authenticated) and jq.
set -uo pipefail

usage() {
  cat << 'EOF'
Usage: watch-pr-checks.sh PR [options]

  PR               number, URL or branch (default: the current branch's PR;
                   pass it explicitly for a background watcher)
  --interval S     seconds between polls (default 20)
  --timeout S      stop waiting after S seconds (default 1800; 0 = one snapshot)
  --startup S      seconds to wait for the first checks to appear (default 180)
  --log-lines N    log lines shown per failing Actions job (default 40)
  --fail-fast      exit at the first failure instead of waiting for all checks
  --expected-sha S require this exact head SHA; exit 4 if the PR head differs

A verdict needs two consecutive identical snapshots with nothing pending, so
checks that register late are not missed. In watcher mode, one extra poll is
allowed past --timeout for that confirmation; after that, the deadline wins
even if the complete set keeps changing. A snapshot (--timeout 0) collects
exactly once; with no checks it reports no-checks only when the head commit is
older than --startup (checks may still register), else timeout.

Output lines (tab-separated):
  WATCH    pr=<url> sha=<head sha>
  FAIL     <bucket> <name> <link>      one per new failure, followed by
    | <log line>                       the tail of its job log
  RESULT   pass | fail | timeout | no-checks | head-changed | error
  FAILED   <bucket> <name> <link>      summary: every failed or cancelled check
  PENDING  <name>                      summary: checks still running

Exit: 0 pass, 1 failure, 2 timeout, 3 no checks or tool error, 4 PR head changed.
On head-changed no summary is printed: it would describe the old commit.
EOF
}

die() {
  printf 'RESULT\terror\t%s\n' "$1"
  exit 3
}

pr="" interval=20 timeout=1800 startup=180 log_lines=40 fail_fast=0 expected_sha=""
while (($#)); do
  case $1 in
    --interval | --timeout | --startup | --log-lines)
      (($# >= 2)) || die "$1 needs a value"
      [[ $2 =~ ^[0-9]+$ ]] || die "$1 needs a non-negative integer"
      case $1 in
        --interval) interval=$2 ;;
        --timeout) timeout=$2 ;;
        --startup) startup=$2 ;;
        --log-lines) log_lines=$2 ;;
      esac
      shift 2
      ;;
    --expected-sha)
      (($# >= 2)) || die "$1 needs a value"
      [[ $2 =~ ^[0-9a-fA-F]{7,64}$ ]] || die "$1 needs a hex SHA"
      expected_sha=$2
      shift 2
      ;;
    --fail-fast)
      fail_fast=1
      shift
      ;;
    -h | --help)
      usage
      exit 0
      ;;
    -*) die "unknown option $1 (see --help)" ;;
    *)
      pr=$1
      shift
      ;;
  esac
done

for tool in gh jq; do
  command -v "$tool" > /dev/null 2>&1 || die "$tool not found"
done

err_file=$(mktemp)
trap 'rm -f "$err_file"' EXIT
last_error() { tail -n 1 "$err_file"; }

pr_head() { # prints "<head sha> <pr url>"
  gh pr view ${pr:+"$pr"} --json headRefOid,url \
    --jq '.headRefOid + " " + .url' 2> "$err_file"
}

read -r sha url <<< "$(pr_head)"
[[ -n ${url:-} ]] || die "cannot resolve PR: $(last_error)"
[[ $url =~ ^https?://([^/]+)/([^/]+/[^/]+)/pull/[0-9]+ ]] \
  || die "unexpected PR URL $url"
host=${BASH_REMATCH[1]} repo=${BASH_REMATCH[2]}
pr=$url # pin: a branch switch in the checkout must not change the PR
if [[ -n $expected_sha && $expected_sha != "$sha" ]]; then
  printf 'HEAD_CHANGED\t%s\t%s\n' "$expected_sha" "$sha"
  printf 'RESULT\thead-changed\n'
  exit 4
fi
printf 'WATCH\tpr=%s\tsha=%s\n' "$url" "$sha"

# Normalize check runs and commit statuses of the pinned SHA to
# {name, app, started, bucket, link}; bucket is pending | pass | skipping |
# fail | cancel.
runs_jq='.check_runs[] | {name, app: (.app.slug // ""), started: .started_at,
	link: (.html_url // ""), bucket: (
	if .status != "completed" then "pending"
	elif .conclusion == "success" or .conclusion == "neutral" then "pass"
	elif .conclusion == "skipped" or .conclusion == "stale" then "skipping"
	elif .conclusion == "cancelled" then "cancel"
	else "fail" end)}'
status_jq='.statuses[] | {name: .context, app: "status", started: null,
	link: (.target_url // ""), bucket: (
	if .state == "pending" then "pending"
	elif .state == "success" then "pass"
	else "fail" end)}'
# A run cancelled because a newer run of the same check superseded it (for
# example concurrency cancel-in-progress) is not a failure.
dedup_jq='group_by(.name + "|" + .app) | map(. as $group | map(. as $run |
	select($run.bucket != "cancel" or ($group | any(
		.bucket != "cancel" and (.started // "~") >= ($run.started // "")) | not))))
	| add // []'

snapshot() {
  local runs statuses
  runs=$(gh api --hostname "$host" --paginate \
    "repos/$repo/commits/$sha/check-runs?per_page=100" \
    --jq "$runs_jq" 2> "$err_file") || return 1
  statuses=$(gh api --hostname "$host" --paginate \
    "repos/$repo/commits/$sha/status?per_page=100" \
    --jq "$status_jq" 2> "$err_file") || return 1
  printf '%s\n%s\n' "$runs" "$statuses" | jq -s -c "$dedup_jq"
}

fail_filter='.[] | select(.bucket == "fail" or .bucket == "cancel")'
json="[]"
reported=$'\n'

head_revalidated() {
  local current_line current
  current_line=$(pr_head) || return 1
  read -r current _ <<< "$current_line"
  [[ -n ${current:-} ]] || return 1
  if [[ $current != "$sha" ]]; then
    printf 'HEAD_CHANGED\t%s\t%s\n' "$sha" "$current"
    printf 'RESULT\thead-changed\n'
    exit 4
  fi
}

finish() { # $1=result $2=exit code
  if [[ $1 == pass || $1 == fail ]]; then
    head_revalidated || die "cannot read PR head: $(last_error)"
  fi
  printf 'RESULT\t%s\n' "$1"
  if [[ $1 != head-changed ]]; then
    jq -r "$fail_filter | [\"FAILED\", .bucket, .name, .link] | @tsv" <<< "$json"
    jq -r '.[] | select(.bucket == "pending") | ["PENDING", .name] | @tsv' <<< "$json"
  fi
  exit "$2"
}

head_age() { # seconds since the pinned head was committed; 0 when unknown
  local age
  age=$(gh api --hostname "$host" "repos/$repo/commits/$sha" \
    --jq '.commit.committer.date | fromdateiso8601 | now - . | floor' \
    < /dev/null 2> "$err_file")
  [[ $age =~ ^[0-9]+$ ]] && echo "$age" || echo 0
}

show_log() { # $1=check link; only GitHub Actions job links carry a log
  ((log_lines > 0)) || return 0
  [[ $1 =~ /actions/runs/[0-9]+/job/([0-9]+) ]] || return 0
  # The job endpoint serves the log as soon as the job ends, even while the
  # rest of its workflow run is still going (unlike `gh run view --log`).
  local log
  log=$(gh api --hostname "$host" \
    "repos/$repo/actions/jobs/${BASH_REMATCH[1]}/logs" < /dev/null 2> "$err_file" \
    | sed -E 's/^[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9:.]+Z //' \
    | tail -n "$log_lines" | cut -c1-300)
  if [[ -n $log ]]; then
    sed 's/^/  | /' <<< "$log"
  else
    printf '  | (log unavailable: %s)\n' "$(last_error)"
  fi
}

start=$SECONDS
errors=0 seen_ok=0 settled="" head_errors=0 grace_used=0
while :; do
  if ! current_line=$(pr_head); then
    head_errors=$((head_errors + 1))
    if ((timeout == 0 || head_errors >= 3)); then
      die "cannot read PR head: $(last_error)"
    fi
    if (((SECONDS - start) >= timeout)); then
      die "cannot read PR head: $(last_error)"
    fi
    sleep "$interval"
    continue
  fi
  head_errors=0
  read -r current _ <<< "$current_line"
  if [[ -z ${current:-} ]]; then
    die "cannot read PR head: $(last_error)"
  fi
  if [[ $current != "$sha" ]]; then
    printf 'HEAD_CHANGED\t%s\t%s\n' "$sha" "$current"
    finish head-changed 4
  fi

  elapsed=$((SECONDS - start))
  if ! snap=$(snapshot); then
    # Never judge "no checks" or "timeout" from a failed fetch.
    errors=$((errors + 1))
    if ((errors >= 3 || timeout == 0 || (elapsed >= timeout && !seen_ok))); then
      die "GitHub API failed: $(last_error)"
    fi
    ((elapsed >= timeout)) && finish timeout 2
    sleep "$interval"
    continue
  fi
  json=$snap errors=0 seen_ok=1

  if (($(jq length <<< "$json") == 0)); then
    ((elapsed >= startup)) && finish no-checks 3
    # A snapshot cannot wait for late checks: a head older than the startup
    # window that still has none will not get any.
    ((timeout == 0 && $(head_age) >= startup)) && finish no-checks 3
    ((elapsed >= timeout)) && finish timeout 2
    sleep "$interval"
    continue
  fi

  while IFS=$'\t' read -r bucket name link; do
    key="$link|$name"
    [[ $reported == *$'\n'"$key"$'\n'* ]] && continue
    reported+="$key"$'\n'
    printf 'FAIL\t%s\t%s\t%s\n' "$bucket" "$name" "$link"
    show_log "$link"
    ((fail_fast)) && finish fail 1
  done < <(jq -r "$fail_filter | [.bucket, .name, .link] | @tsv" <<< "$json")

  if ((timeout == 0)); then
    # Snapshot mode collects exactly once. A complete set is a verdict; any
    # pending check is a timeout result for this snapshot.
    if (($(jq '[.[] | select(.bucket == "pending")] | length' <<< "$json") > 0)); then
      finish timeout 2
    fi
    (($(jq "[$fail_filter] | length" <<< "$json") > 0)) && finish fail 1
    finish pass 0
  fi

  if (($(jq '[.[] | select(.bucket == "pending")] | length' <<< "$json") == 0)); then
    # Settle: same complete set twice in a row, so late checks are not missed.
    state=$(jq -c '[.[] | [.name, .bucket, .link]] | sort' <<< "$json")
    if [[ $state == "$settled" ]]; then
      (($(jq "[$fail_filter] | length" <<< "$json") > 0)) && finish fail 1
      finish pass 0
    fi
    if ((elapsed >= timeout)); then
      grace_used && finish timeout 2
      grace_used=1
    fi
    settled=$state
  else
    settled=""
    ((elapsed >= timeout)) && finish timeout 2
  fi
  sleep "$interval"
done
