---
name: qa-generator
description: Generate an interactive QA checklist, run a quick smoke test, and guide the consultant through testing and publishing. Use at Stage 5 after code generation is complete (Stage 4), when the consultant says "let's test it" or "run QA", or when verifying fixes after code changes.
---

# QA Generator

## Prerequisites
- Stage 4 (Code Generation) is complete — extension code exists in `<project-name>/frontend/`
- `prd.md` exists with an approved Sign-Off Record
- `status.md` shows Stage 4 as done and includes the project subdirectory name

## Step 1: Check Prerequisites

Read `status.md` to confirm Stage 4 is complete. Extract the project subdirectory name from `status.md`.

If Stage 4 is not marked done:
> "The extension code needs to be generated before we can run QA. Let's finish Code Generation first — want to pick up where we left off?"

If `qa-checklist.html` already exists, ask:
> "You already have a QA checklist for this project. Would you like to:
> 1. **Resume testing** — open the checklist and continue where you left off
> 2. **Regenerate** — rebuild the checklist from the current PRD (useful if requirements changed)
>
> Which would you prefer?"

If resuming, skip to Step 5.

## Step 2: Analyze PRD

Read `prd.md` and extract:

1. **Acceptance Criteria** (§7) — these are the primary test cases. Each `AC-N` becomes a functional test.
2. **Functional Requirements** (§2) — supplement the acceptance criteria with any behaviors described in the Details bullets that don't have an explicit AC entry.
3. **Data Model** (§3) — identify which tables are read-write vs. read-only. Write operations need data integrity tests.
4. **UI Specification** (§4) — identify views, navigation, and interactions. Each interaction becomes a UI test.
5. **Constraints & Assumptions** (§6) — identify performance expectations, record volume, and permission assumptions.

Organize the test cases into categories:

| Category | Source | What It Tests |
|----------|--------|---------------|
| Functional | §7 Acceptance Criteria | Core features work as specified |
| Data Integrity | §3 write operations | Writes persist correctly to Airtable |
| Edge Cases | Inferred from §2 and §3 | Empty states, missing data, boundary conditions |
| Error Handling | Inferred from §6 | Permission errors, deleted records, missing tables/fields |
| Performance | §6 constraints | Load time, responsiveness with expected data volume |
| Navigation & Layout | §4 UI spec | Views render correctly, navigation works, responsive behavior |

Identify **3-5 smoke test cases** — the most critical functional tests that, if they fail, indicate fundamental issues. These are typically: "does the extension load," "does the primary data display," and "does the main interaction work." Mark these as smoke tests.

## Step 3: Generate Interactive QA Checklist

Generate `qa-checklist.html` — a self-contained interactive HTML file the consultant opens in their browser (or in Cowork) to work through testing at their own pace.

Write the output to: `qa-checklist.html` at the workspace root

### HTML checklist requirements

The checklist must be a **single self-contained HTML file** with Tailwind CDN (same pattern as mockups). Include:

**Header section:**
- Extension name, project name, date generated
- Progress bar showing completion (e.g., "12/20 tests complete")
- Summary counts: Passed, Failed, Skipped, Remaining
- Overall status indicator (In Progress / Passed / Failed)

**Smoke Test section (highlighted at top):**
- 3-5 critical tests marked as smoke tests, visually distinct (e.g., highlighted border or background)
- These are the tests Claude walks through interactively in Step 4

**Test categories (collapsible sections):**
- Functional, Data Integrity, Edge Cases, Error Handling, Performance, Navigation & Layout
- Each section is collapsible — click the header to expand/collapse
- **Do not use `max-height` or `overflow: hidden` on section containers.** Sections must grow to fit all their test cases — use `display: none` / `display: block` toggling for collapse behavior, not height animation.

**Each test case includes:**
- Test ID, name, priority (Must Pass / Should Pass), source (AC reference)
- Numbered steps written in consultant-friendly language ("Click X", "Look for Y")
- Expected result
- **Pass / Fail / Skip buttons** — clicking one sets the status and visually updates the row
- **Notes textarea** — for describing failures or adding context
- Visual indicator: green check for pass, red X for fail, gray dash for skip

**Functionality (via inline JavaScript):**
- Clicking Pass/Fail/Skip updates the test status and the progress bar/summary counts
- State persists via `localStorage` so the consultant can close and reopen without losing progress
- A "Copy Results" button at the bottom that copies a text summary of all results to clipboard (for pasting back to Claude)
- Collapsible sections default to expanded for the current working category

**Style:**
- Clean, professional appearance using Tailwind
- Support dark mode with `dark:` prefixes (in case Cowork renders in dark mode)
- Must Pass tests have a subtle visual distinction from Should Pass tests

### Test case content rules

- **Every acceptance criterion gets a test case.** AC-1 → TC-1, AC-2 → TC-2, etc. Do not skip any.
- **Steps must be consultant-friendly.** Write as "Click X", "Look for Y", "Type Z" — not technical descriptions.
- **Expected results must be specific.** "The table shows data" is too vague. "The table shows all records from the Projects table with Name, Status, and Due Date columns" is testable.
- **Edge case tests are mandatory.** Every extension gets at least: empty state test, permission error handling, and a load time check.
- **Data integrity tests verify round-trips.** For any write operation: change a value in the extension → verify it changed in the Airtable base → change it back.

Also generate `qa-checklist.md` (markdown version) using the template in [reference/qa-checklist-template.md](reference/qa-checklist-template.md) as a permanent record. The HTML file is for interactive testing; the markdown file is the archival record.

## Step 4: Smoke Test

Before handing off the full checklist, run a quick interactive smoke test in the conversation. This catches fundamental issues before the consultant spends time on the full checklist.

First, make sure the extension is running:

> "Before we test, make sure the dev server is running. If it's not, go to the **Extension Manager app** and click **Dev Server** > **Start**. Then open the extension in Airtable (click **Develop** in the properties panel). Let me know when you can see it."

Once the extension is running, walk through the 3-5 smoke test cases interactively:

> "Let's do a quick smoke test — just [N] checks to make sure the basics are working. Then I'll hand you a full interactive checklist you can work through at your own pace."

For each smoke test, present it and wait for the result:

> **Smoke Test [N]/[Total]: [Test Name]**
> 1. [Step 1]
> 2. [Step 2]
>
> **Does it work?** (yes / no)

### If all smoke tests pass:

> "Smoke test passed — the core features are working. I've generated an interactive QA checklist with **[N] total test cases** you can work through at your own pace:
>
> Open `qa-checklist.html` to get started. It has checkboxes, pass/fail buttons, and tracks your progress automatically. When you're done — or if anything fails — come back and let me know. I'll fix any issues and we can re-test just those items.
>
> The [N] smoke tests we just ran are already marked as passed in the checklist."

Update the smoke test statuses in both `qa-checklist.html` and `qa-checklist.md`.

### If a smoke test fails:

> "That's a fundamental issue — let me fix it before we go further."

Diagnose and fix the code issue in `<project-name>/frontend/`. Then re-test the failed smoke test. Do not hand off the full checklist until all smoke tests pass.

## Step 5: Self-Serve Testing

The consultant works through `qa-checklist.html` independently. They come back to Claude when:

- **A test fails** and they need a fix
- **They're done** and want to review results
- **They have questions** about a test case

### When the consultant reports a failure:

1. **Get details:** Ask what they saw vs. what was expected. The checklist's "Copy Results" button may provide a summary.

2. **Diagnose the issue:**
   - **Code bug** — behavior doesn't match the PRD
   - **Data mismatch** — field IDs or table structure doesn't match schema.md
   - **Missing feature** — functionality wasn't implemented
   - **Environment issue** — not a code problem (stale cache, wrong base, permissions)

3. **For code bugs and missing features:** Fix the code in `<project-name>/frontend/`:
   > "I've fixed that. The changes should already be visible in Airtable — check the extension and re-test that item. No need to restart the dev server."

4. **For environment issues:** Provide troubleshooting steps without code changes.

Update `qa-checklist.md` with the failure and fix details.

### When the consultant reports they're done:

Ask them to use the "Copy Results" button in the checklist and paste the summary. Review the results and proceed to Step 6.

## Step 6: Review Results & Publish

When testing is complete, review the results.

### If all Must Pass tests passed:

> "All required tests passed! Let's publish the extension so it's available beyond development mode.
>
> Go to the **Extension Manager app** and click **Publish**. Enter a release message like **'Initial release'** or **'v1 — [extension name]'** and click **Publish**. The app will stop the dev server automatically if it's running.
>
> Let me know when it says the release is complete."

After the consultant confirms:
> "The extension is now published! It will load the published version automatically — no more development mode needed. Anyone in your organization can add it to their interfaces."

### If Must Pass tests failed:

> "There are [N] required tests still failing: [list]. Let me fix those before we can publish."

Fix the issues, then ask the consultant to re-test just those items in the checklist. Repeat until all Must Pass tests pass.

### If only Should Pass tests failed:

> "[N] 'Should Pass' tests are still failing: [list]. These aren't blockers, but the customer might notice. Do you want to:
> 1. **Fix them** before publishing
> 2. **Accept and publish** — we'll note them as known issues
>
> What would you prefer?"

## Step 7: Stage Transition

After the consultant confirms QA is complete and the extension is published:

1. **Finalize `qa-checklist.md`** — ensure all results are recorded and the summary is up to date.

2. **Update `status.md`:**
   ```
   - [x] Stage 5: QA & Deployment — completed [date]
     - QA Checklist: qa-checklist.html (interactive), qa-checklist.md (record)
     - Results: [N] passed, [N] failed (fixed), [N] skipped
     - Extension published to Airtable organization
     - Known issues: [list any accepted Should Pass failures, or "None"]
   ```

3. **Transition to the next stage:**
   > "QA is complete and the extension is published. Here's the summary:
   > - **[N] tests passed** across [N] categories
   > - **Extension published** to the organization
   > - **[any known issues or "No known issues"]**
   >
   > Next step is **GitHub & Customer Handoff** — I'll set up a GitHub repo with the code and a README so the customer has everything they need. Ready to continue?"

Do not auto-advance. Wait for the consultant to confirm.
