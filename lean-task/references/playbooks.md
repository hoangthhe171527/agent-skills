# Playbooks

Read only the section for the task type. Adapted from `long-mode` (branch `longtn`) and pstack.

## Feature

New or changed behaviour users can see.

1. Spec before code: data shape, API contract (routes, payloads, errors), every repo it touches
   (api, web, mobile, docs). Acceptance criteria from the task, each with its failure rows (SKILL.md
   Test matrix); if missing, write them and get approval.
2. Blast radius: list modules that read or write the same data (e.g. stock → orders, KPI, payroll,
   finance) and what each expects. Add one integration row per consumer to the matrix.
3. Options that differ in size or cost → table with a recommendation, then ask (or decide and log it
   when working unattended).
4. UI → the project's UI skill: artifact of the current screen vs proposal, drawn from real code,
   approved before code.
5. API and contract first, then consumers. Migrations and backfills are safe to run twice and to
   resume after a crash. A new field: update every layer that carries it (model, validation,
   resource, client type, form, contract test) — check the project's list of write paths.
6. Small units, each ending with a test at the boundary users see (HTTP test for API, component or
   e2e for web, widget test for mobile).
7. Logic pass + UI pass, happy and failure rows, on the roles the task names.
8. Review your own diff with `/code-review`, fix, re-run the affected matrix rows.
9. One PR per repo, linked to each other and the task; merge order, deploy steps, decision log.

**Reply:** what changes for users, contract, test matrix result, PRs and merge order, manual steps,
open decisions.

## UI change

Visual or interaction change with no new behaviour.

1. UI skill gate: logo / brand pack, layout pattern for the surface, artifact "current | proposal"
   from real code, approval.
2. Apply with the project's shared components and tokens; no one-off colours or spacing.
3. Capture every touched screen × widths × themes (light/dark) × states (empty, loading, error,
   long data); score against the skill; fix until it meets the bar.
4. Web and mobile stay consistent where the project says the app follows the web.

**Reply:** before/after captures, score, components touched.

## Multi-phase

An approved plan split into phases (đợt).

1. Copy the phase list into the todo tool with each phase's done predicate.
2. Per phase: run the Feature (or UI change) playbook → logic pass + UI pass → PR → checkpoint.
3. **Gate:** the next phase starts only when the current phase's matrix has no failing or silently
   skipped rows. A finding outside the phase's scope → note it under Next, don't widen the phase.
4. Stack PRs on the previous phase's branch when they depend on it; state the dependency in each PR.
5. Don't merge unless the user named merging. Report one line to the user/supervisor per PR opened
   and per phase passed.
6. At the end, run the Integration check across everything the phases touched.

## Integration check

Do modules that share data agree? (e.g. Việc ↔ Kho ↔ KPI ↔ Nhân sự ↔ Đơn hàng ↔ Tài chính.)

1. Draw the data flow: which module writes each shared entity / number, which reads it, through
   which route, event or job. Save it as a table (writer → entity → reader → path).
2. For each edge, one live scenario: act in the writer, then read in the reader from a fresh request
   (counts, money, status, permissions, tenant). Include one failure row per edge (rollback,
   cancel, permission denied, deleted record).
3. Check the numbers reconcile: totals in one module equal the sum in the other; no double counting
   on retry; cancellations reverse every side effect.
4. Findings: broken edge → Bug fix playbook (one PR per root cause); missing edge → Feature, with
   the plan gate.
5. Turn every edge you proved into a contract or integration test so it stays proved.

**Reply:** flow table with pass/fail per edge, findings with evidence, PRs, edges not testable and why.

## Bug fix

1. Reproduce on the surface it was reported on; stay read-only on prod. A hole found by reading code:
   write the exploit as a request matrix (role × route), show it on the base branch, rerun on the fix.
2. Read the code at the deployed version, not a stale checkout.
3. List hypotheses; rule each out with evidence until one survives. Two failed fixes on one
   assumption → test the assumption.
4. Failing test first when cheap; fix at the root, for the whole class of input. Second time this
   class appears → add a check (lint, contract test, CI) so it can't come back.
5. Verify on the same surface; measure damaged records (repair is a separate Data fix).

**Reply:** symptom, root cause with evidence, fix, before/after repro, scope of damaged data.

## Investigation

1. Check existing notes, docs, feature map and earlier exports first.
2. Read code at the deployed version and real data. Fan out read-only agents only per the Subagents table.
3. Answer with `path:line` and evidence labels; for a decision, an options table with a recommendation.
4. Change no code. Name the playbook a fix would need and wait.

**Reply:** answer first, then evidence, then open questions.

## Data fix

1. Measure the affected records with a read-only query; save the query.
2. Back up first and say where. Write the fix as an idempotent, resumable script with `--dry-run`.
3. Dry run → show counts → wait for a go-ahead naming the environment → run → read rows back.
4. If prod commands must be typed by hand, wrap the steps in one named command the operator can type.

**Reply:** records affected, backup location, before/after counts, script path.

## Refactor

1. Pin behaviour with tests at the public boundary before moving code.
2. Move in small steps; tests green after each. Migrate callers, then delete the old API.
3. No behaviour change in the same PR.

## Guardrail

1. Measure the full scope with the real tool (route list, lint, AST query); save current violations.
2. Split them: legitimate exceptions (allowlist with reasons), known holes with a task (temporary
   allowlist with the task code), new holes (list for the user before creating tasks).
3. One rule for the whole class; prove it fails on a sample violation; run it in CI (or the
   project's local CI script when remote CI is off).
