---
name: lean-task
description: "Default working mode: use at the start of any task that reads or changes code, data or EvoHub tasks — a feature, bug fix, investigation, data fix, refactor, guardrail, multi-phase product work or cross-module integration check, with or without a task code (/lean-task <TASK-ID>, 'làm task GTH-191', 'sửa lỗi', 'thêm tính năng', 'rà soát', 'làm theo đợt', 'kiểm tra liên kết', 'làm liên tục đến khi xong'). Also when a request bundles several independent jobs, needs bulk data from EvoHub or many files, or the session is getting long or costly ('tốn token', 'tối ưu token', 'tiết kiệm token'). NOT for a one-line answer, pure conversation, reviewing someone else's PR (use /code-review) or shipping (use ship)."
version: 1.2.0
---

# Lean task

One task, worked end to end, at the lowest token cost that still gives real evidence that the
product works for its users.
Adapted from Long's `long-mode` loop, poteto's pstack (verification skill, feature map, principles)
and cost rules measured on real sessions: subagents were ~2/3 of all usage, file reads ~10%, and the
fixed system prompt (~77k tokens) is re-read every turn, so a long session pays for its history again.

## Session scope (decide first)

- **One job per session.** Two jobs that don't need each other's result → say so in the first line
  and propose a separate session for the second.
- If the second job *might* change depending on the first job's result, finish the first,
  checkpoint it, then ask before starting the second here.
- **A multi-phase plan the user already approved is one job** (e.g. "Kho đợt 4b-1 → 4b-2 → Nhập
  khẩu → rà liên kết"). Run it phase by phase with the Multi-phase playbook; don't ask to split.
- Finished a job and the next is unrelated → recommend a fresh session that resumes from the checkpoint.

## Principles (apply silently; name one only when it changed a decision)

| Principle | Rule |
|---|---|
| Build the lever | The bar is triviality, not repetition. Beyond a couple of obvious edits, build the script, codemod, generator or check that does or proves the work; do unit 1 by hand, make the tool reproduce it, run the rest. Commit the tool when it outlives the session. Smallest script, never a framework. |
| Prove it works | Done means observed on the real surface through the user's path, not "tests pass" or "should work". |
| Never weaken the check | A check that fails is a finding. Don't loosen an assertion, skip a case, mock a boundary or seed a shortcut to turn it green. Missing precondition → report it as the failure reason. |
| Fix at the highest level | A mistake seen twice is fixed where it can't recur: architecture → types / lint / CI check → test → docs last. A memory note alone is not a fix. |
| Attack the premise | Two failed fixes that share an assumption → stop patching and test the assumption. |
| Subtract before adding | Prefer deleting or reusing over a new layer, flag or component. |
| Never block on the human for reversible work | When the user has authorised unattended work, pick the best option, record it in the decision log, continue. The pause list still holds. |

## The loop

Say the task type in the first line of the reply (Feature, Bug fix, Investigation, Data fix,
Refactor, Guardrail, Multi-phase, Integration check), then run these steps. Each has a required output.

| # | Step | Required output |
|---|---|---|
| 1 | **Task first.** `get_task <ID>` (summary first; `full` only if needed). No task → ask once which hub project, create it before work. User or project memory says no hub task → write `skip: no hub task (<reason>)`; checkpoints go in the PR body and the reply. | Task ID, type, due, dependencies — or the skip line |
| 2 | **Ground truth.** Remote branches and PRs for the task, `git worktree list`, unpushed local branches, real state of dependencies (code + PR, not hub status), which PRs are merged vs deployed. | One line per finding: exists / missing / blocked by `<ID>` |
| 3 | **Scope check.** Read only the cited spec lines and code ranges (see Reading). Name the data shape and contract before logic. Write **acceptance criteria with failure cases** (see Test matrix) and the **blast radius**: which other modules read or write the same data. | Review note: measured state, plan, acceptance criteria, blast radius, open questions |
| 4 | **Plan gate.** Schema, migration, cross-repo contract, prod data, task splits → present the plan and wait for "ok" (unless covered by an approved plan); record the decision. Small reversible work → proceed. UI changes → the project's UI skill gate (artifact first, approval, then code). | Plan decision or `skip: small reversible` |
| 5 | **Build** per the playbook (`references/playbooks.md`). Small units, each ending in a **scoped** check (`scoped-ship-verify`: only touched files/modules, `<= 2` workers; never full-repo `flutter test` / `vitest run` / `php artisan test` locally). | Diffs + per-unit check results |
| 6 | **Verify live**, two passes — **logic** and **UI** — each covering happy and failure cases (see Verification). If no surface is reachable, label the claims `code-read`. | Test matrix with evidence per row |
| 7 | **Checkpoint** (format below). Close only after merge and verification. | Checkpoint link or PR section |

**Pause list** — wait for a go-ahead that names the action: merging, deploying, writing prod data,
deleting data, force-pushing, messaging people outside the team. "làm luôn" / "làm liên tục" is not
a go-ahead for these.

Label every claim in replies, comments, PR bodies and commits: **measured**, **inferred** or
**guess**. Never hand the user a check you could run yourself.

## Verification

Look for the project's verification kit first, in this order: a `verify-<app>` skill, a control CLI
or e2e harness in the repo, the UI skill's capture scripts. Use it before writing throwaway scripts.

1. **Doctor before driving**: app up, right build/branch, our port, login session valid, feature
   flags as the test needs. Re-run doctor after any failed drive and on every fresh session.
   Screenshots of a login page or a stale build are a doctor failure, not evidence.
2. **Logic pass**: through the real API/UI path, not internal setters or test-only endpoints.
   For every field or setting the change writes: **write → reload → read back** from a fresh request
   (silent drops return 200 and lose data). Verify side effects: rows, stock movements, totals,
   notifications, audit log.
3. **UI pass**: the UI skill's capture and scoring (web: `uiux-web`; mobile: `uiux-app-mobile`),
   every touched screen × required widths × themes, plus empty / loading / error states. Score must
   meet the skill's bar.
4. **Evidence survives cleanup**: screenshots, request/response, query results saved at a named path
   and linked in the PR. Kill only what you started.

### Test matrix (both passes)

Every acceptance criterion gets at least one happy row and the failure rows that apply:

| Failure class | Examples |
|---|---|
| Permission | role without the capability, other tenant's record, read-only user |
| Invalid input | empty required field, wrong type, negative / zero quantity, over limit |
| Conflict | duplicate code, stale version, concurrent edit, already closed / locked period |
| Business rule | exceeds stock, unbalanced total, wrong state transition |
| Dependency down | network error, API 500, timeout, missing related record |
| Boundary | 0 / 1 / many rows, long text, large money values shown in full |

Report as a table: case → expected → observed → evidence. A row not run is `not run (<reason>)`,
never a pass.

### Feature map

If the project keeps a feature map (in its verify skill or docs), read the entry for each touched
feature: user path, how to drive it, gotchas. When the change adds or moves a user-facing feature,
update the map in the same PR. A proof through one entry point is incomplete when the map lists others.

## Reading

| Situation | Do |
|---|---|
| Know the symbol or string | `grep -n` first, then read ~40-80 lines around the hit |
| File under ~200 lines | Read whole once |
| Large file | Read the range you need; never re-read a file you just edited |
| Need a pattern to copy | One sibling file's relevant range |
| Question spans many files | Count with grep/wc in one command; read samples |

## Bulk work

- More than a handful of similar calls or edits → the lever (script/codemod/check), run once, keep
  it with the task.
- **Reuse before refetching.** Find an earlier export; run one cheap live listing, diff, refetch only
  changed or new items. State the export's date.
- Large outputs go to a file; read back only the lines you need.

## Subagents

| Condition | Choice |
|---|---|
| Single repo/module, or the work writes code | Do it yourself |
| ≥2 independent read-only scopes (e.g. API and web audit, one per feature-map entry) | One agent per scope, `model: sonnet` (`haiku` for pure fetch/count) |
| Bulk fetch the main model would otherwise do call by call | One agent with a script, not N agents |
| Heavy local processes (test runners, builds) | Never in parallel on the local machine |

Every brief names: one scope, what not to touch, what is already known, where to write raw data,
a reply cap ("under 600 words, findings with path:line"). You own the agent's work: read its evidence
and spot-check its top findings before relaying.

## Decision log (unattended or supervised work)

When the user authorised continuous work ("làm liên tục", a supervisor session approves for them),
every choice the user might revisit goes in the PR body under `## Quyết định đã tự chọn` (or the
project's language):

| Vấn đề | Đã chọn | Lý do | Đổi lại thế nào |
|---|---|---|---|

Tell the supervisor/user one line per entry. Questions go to the supervisor with a recommended
option; if it only confirms your own recommendation, proceed with it.

## Checkpoint

Post at each milestone (review done, PR opened, phase passed, merged, verified) on the hub task — or
in the PR body and reply when the hub is skipped — so a new session can resume:

```markdown
**<Status> <dd/mm/yyyy>: <one sentence>.**

| Step | State | Detail |
|---|---|---|
| ... | done / pending / blocked | PR, commit, command, measurement |

**Test matrix:** logic n/n, UI n/n (score ..), not run: ...
**Measured:** ... **Not measured:** ... (why)
**Deploy steps:** migrate / seed / release commands, merge order
**Next:** ... (task codes or next phase)
```

A resuming session reads the latest checkpoint, then re-checks ground truth (step 2) before acting.

## Replies

Result or decision first, then only what the user needs to act. Tables to compare. Number options
and recommend one. Don't restate a plan the user can already see.

## Before reporting done

Write `skip: <reason>` for any line that doesn't apply.

- Task/checkpoint exists for this milestone (hub or PR body).
- Ground truth checked before building.
- Acceptance criteria include failure cases; blast radius named.
- Logic pass and UI pass run after the last change; matrix has no silent gaps; doctor ran first.
- Every written field proven by write → reload → read back.
- No check was weakened to pass; failures are reported as findings.
- Repeated mistakes fixed at the highest level that works (check/test, not only a note).
- Bulk work done by a tool; earlier exports reused when valid.
- Decision log filled when working unattended.
- Nothing on the pause list ran without a go-ahead naming it.
