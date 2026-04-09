---
name: extension-builder
description: Generate a complete Airtable Interface Extension from an approved PRD, base schema, and mockup. Use at Stage 4 after the project has been initialized via CLI Manager (Stage 3), when the consultant says "let's build it" or "generate the code", or when iterating on previously generated extension code.
---

# Extension Builder

## Prerequisites
- Stage 3 (Project Setup) is complete — a project subdirectory exists with `.cursor/rules/` inside it
- Stage 2 (Requirements & Planning) is complete — `prd.md` exists with an approved Sign-Off Record
- `schema.md` exists at the workspace root (output of Stage 1)
- `mockups/mockup.html` exists (output of Stage 2)
- `status.md` shows Stage 3 as done and includes the project subdirectory name

## Step 1: Check Prerequisites

Read `status.md` to confirm Stage 3 is complete. Extract the project subdirectory name from `status.md`.

**Check for the project subdirectory:** The directory `<project-name>/` must exist with `.cursor/rules/` inside it (confirms `block init` was run in Stage 3).

If the project subdirectory is missing:
> "The project hasn't been initialized yet. We need to run the CLI setup first to create the project structure. Let's go back to Stage 3 — Project Setup."

**Check `prd.md`:** Open it and read the Sign-Off Record section (§8). The "Approved By" and "Approval Date" fields must have real values — not `[Pending]`.

If the PRD is not approved:
> "The PRD hasn't been signed off by the customer yet. I can't generate code until the requirements are locked. Let's finish the review process first — do you have feedback to incorporate, or is the customer ready to approve?"

**Check `schema.md`:** Must exist. If missing:
> "I need the base schema before I can generate code. Let's run Schema Discovery first — do you have the base ID?"

**Check `mockups/mockup.html`:** Must exist. If missing:
> "I need the visual mockup from the planning stage to guide the layout. Let's go back to Requirements & Planning to generate it."

**Check for existing code:** If `<project-name>/frontend/` already contains files beyond the hello world template:
> "You already have generated code for this project. Would you like to:
> 1. **Regenerate from scratch** — I'll rebuild everything from the current PRD
> 2. **Make a specific change** — describe what you need and I'll modify the existing code
>
> Which would you prefer?"

If the consultant wants to make a specific change, skip to Step 8.

## Step 2: Analyze Inputs & Plan Architecture

Read all inputs:
1. **`schema.md`** — base structure, table IDs, field IDs and types, relationships, read-only flags
2. **`prd.md`** — functional requirements, data model, UI specification, acceptance criteria
3. **`mockups/mockup.html`** — visual layout, component arrangement, navigation structure, sample data
4. **`design-spec.md`** (if exists) — color palette, typography, spacing, component styles, layout preferences

**Read the project's SDK guidance** — these files contain the authoritative SDK reference:
5. **`<project-name>/.cursor/rules/interface-extensions.mdc`** — full SDK guide (import paths, hooks, custom properties, CRUD, permissions, third-party libs, appearance rules)
6. **`<project-name>/tailwind.config.js`** — Airtable design tokens (colors, fonts, spacing, shadows, border-radius)
7. **`<project-name>/package.json`** — current dependency versions
8. **`<project-name>/frontend/index.js`** — entry point pattern
9. **`<project-name>/frontend/style.css`** — Tailwind setup

Also read our opinionated standards:
10. **`standards/coding-standards.md`** — file organization, naming, quality conventions
11. **`reference/sdk-patterns.md`** — performance, resiliency, and custom properties best practices
12. **`reference/field-type-handling.md`** — read/write value formats per field type

From the PRD, extract and organize:
- **Tables in scope** — which tables, read-only vs read-write access level for each
- **Fields per feature** — map each functional requirement to the specific field IDs it needs
- **UI layout** — overall layout type (split pane, tabbed, dashboard, etc.) from §4
- **Views** — each distinct view/page, its purpose, and its components
- **Interactions** — every user action and its expected behavior

From the mockup, extract:
- Visual arrangement and proportions (sidebar width, header height, content areas)
- Component hierarchy visible in the HTML structure
- Navigation pattern (tabs, sidebar, breadcrumbs)
- Sample data shape and density

Internally, plan the architecture:
- **Component hierarchy:** Entry point → App shell → Views/Pages → Feature components → Shared components
- **Data hooks:** Which tables need hooks, which fields each hook loads, whether to use a minimal field set for list views vs. a full field set for detail views
- **Custom properties:** Which tables and fields should be configurable via custom properties vs. hardcoded
- **Libraries needed:** Based on the PRD features, identify any React libraries to use (see `standards/coding-standards.md` §8)
- **Design approach:** If design-spec.md exists, plan how tokens map to Tailwind config extensions or custom CSS classes. If not, use the Airtable design tokens from `tailwind.config.js`.

Present a **non-technical** review to the consultant. Play devil's advocate — surface specific things that could go wrong or cause problems, and explain the mitigation plan for each. Frame each area as "Potential Concerns" with mitigations, not as a general description of the approach. Be specific to the actual extension being built — reference PRD features, schema tables, and mockup layout by name.

> "Before I generate the code, I want to flag some potential concerns in three areas and explain how I'll address each one:
>
> **User Experience**
>
> | Potential Concern | Mitigation Plan |
> |---|---|
> | [Specific UX risk — e.g., "The detail panel shows 12 fields, which could feel overwhelming and hard to scan"] | [How the code will address it — e.g., "I'll group related fields into sections with clear headings, and put less-used fields in a collapsible section"] |
> | [Another UX risk] | [Mitigation] |
> | ... | ... |
>
> **Performance**
>
> | Potential Concern | Mitigation Plan |
> |---|---|
> | [Specific performance risk — e.g., "The Projects table has ~2,000 records and loading all of them with cell values will be slow"] | [Mitigation — e.g., "I'll use useRecords with a minimal field set for the list view and only load full fields for the detail view"] |
> | ... | ... |
>
> **Resiliency**
>
> Surface concerns about what happens when the base schema changes after the extension is deployed, and how customers will need to manage those changes. Think about real-world scenarios:
>
> | Potential Concern | Mitigation Plan |
> |---|---|
> | [Schema change risk — e.g., "If the customer adds a new Status option, the extension's filter won't include it"] | [Mitigation — e.g., "I'll build the filter to dynamically read all Status options from the field configuration rather than hardcoding the list"] |
> | [Field deletion risk] | [Mitigation — e.g., "I'll use custom properties for table/field configuration and getFieldIfExists() with graceful fallbacks"] |
> | [Permission risk] | [Mitigation — e.g., "I'll check permissions before showing edit controls"] |
> | ... | ... |
>
> Does this all sound right, or would you like me to adjust the approach on any of these before I build it?"

Generate 2-4 concerns per area, tailored to the specific extension. Don't pad with generic concerns — every row should be specific to something in the PRD, schema, or mockup that could realistically cause a problem.

Wait for the consultant to confirm before proceeding. If they want adjustments, revise the plan and re-present.

## Step 3: Generate Code — Entry Point & App Shell

Write code directly into `<project-name>/frontend/`. The entry point is `frontend/index.js`.

**Generate `frontend/index.js`:**

Use the `initializeBlock({interface: ...})` pattern from the project's `.cursor/rules/`. The entry point renders the root App component.

```js
import {initializeBlock} from '@airtable/blocks/interface/ui';
import React, {Suspense} from 'react';
import {App} from './App';

initializeBlock({
    interface: () => (
        <Suspense fallback={<div className="flex items-center justify-center h-full"><div className="animate-spin h-6 w-6 border-2 border-blue-500 border-t-transparent rounded-full" /></div>}>
            <App />
        </Suspense>
    ),
});
```

**Generate `frontend/App.js`:**

The top-level app shell. Contents:
- `useBase()` to access the base
- Table lookups using `table.getFieldIfExists()` (never `getFieldById` or `getFieldByName`)
- Error state if any required table is missing (use HTML elements, not SDK components)
- Overall layout wrapper (from PRD §4 / mockup) using Tailwind classes
- Navigation state (if multi-view: `useState` for active tab/view)
- Route to view components based on navigation state
- Support both light and dark mode via `dark:` Tailwind prefixes

**Generate `frontend/types.js`:**

Derive table and field ID constants from `schema.md`. Follow the pattern in `standards/coding-standards.md` §4.

Key rules:
- Every table ID gets a named constant in `TABLE_IDS`
- Every field ID gets a named constant in `FIELD_IDS`, grouped by table
- Create field list constants for each view's `useRecords` calls
- Add comments noting linked record targets and computed (read-only) fields

**Update `<project-name>/package.json`:**

Read the existing `package.json` at the project root (created by `block init`). Add any additional libraries identified in Step 2 to `dependencies`. For example, if the extension uses date formatting, add `"date-fns": "^4.1.0"` to dependencies. The Extension Manager app runs `npm install` automatically when starting the dev server, so the consultant does not need to install packages manually.

## Step 4: Generate Data Hooks

Create `frontend/hooks/` directory. Generate one custom hook file per major data concern (typically one per table or one per feature area).

Follow the patterns in `reference/sdk-patterns.md` and the field type handling in `reference/field-type-handling.md`.

**Choose the right hook pattern for each data need:**

| Data need | Pattern | Why |
|-----------|---------|-----|
| List of records for browsing | `useRecords` with minimal `fields` | Only load name/status for list display |
| Table display with cell values | `useRecords` with `fields` option | Need cell data for rendering columns |
| Detail view for a selected record | `useRecords` + `.find(r => r.id === selectedId)` | Find selected record from result set |
| Aggregation / summary stats | `useRecords` with limited `fields` | Need values to compute totals |
| Linked records for a record | `selectLinkedRecordsFromCell` + `useLoadable` | Separate query for the relationship |

**Note:** The Interface Extensions SDK only provides `useRecords` — there is no `useRecordById` or `useRecordIds`. For detail views, load records with the full field set and find the selected record by ID from the result array.

**For each hook:**
- Import from `@airtable/blocks/interface/ui` and `@airtable/blocks/interface/models`
- Accept the table (or base) as a parameter
- Specify the exact field IDs from `types.js` in the `fields` option
- Return typed data that components can use directly
- Handle the null case (table not found, no records)

**For hooks that support write operations:**
- Include permission checks (`table.hasPermissionToCreateRecords()`, etc.)
- Return mutation functions alongside data (e.g., `{records, updateStatus, createRecord}`)
- Follow CRUD patterns in `reference/sdk-patterns.md` §2

## Step 5: Generate Feature Components

Create `frontend/components/` directory. Generate one component file per view defined in PRD §4.

**All UI is built with HTML elements + Tailwind CSS classes.** Do not use SDK UI components (Box, Button, Text, etc.) — they don't exist in Interface Extensions. Use the Airtable design tokens from `tailwind.config.js` via Tailwind utility classes.

**For each component:**
1. Import and use the data hooks from Step 4
2. Implement every interaction listed in PRD §4 for that view
3. **Build UI with standard HTML elements** styled with Tailwind:
   - `<div>`, `<section>`, `<nav>`, `<header>`, `<main>` for layout
   - `<button>` for actions
   - `<input>`, `<select>`, `<textarea>` for form controls
   - `<table>`, `<thead>`, `<tbody>`, `<tr>`, `<th>`, `<td>` for data tables
   - `<h1>` through `<h6>` for headings
   - `<p>`, `<span>` for text
4. **Use icons from `@phosphor-icons/react`** — import with `Icon` suffix (e.g., `CaretDown` → `import {CaretDown} from '@phosphor-icons/react'`)
5. **Support dark mode** — use `dark:` Tailwind prefixes for all visual properties (backgrounds, text colors, borders)
6. **Use established React libraries** for complex generic UI (per `standards/coding-standards.md` §8):
   - Sortable/paginated data tables → `@tanstack/react-table`
   - Date formatting → `date-fns`
   - Charts → `recharts`
   - Markdown rendering → `marked`
7. Handle all three states: loading, empty, error/missing data — using HTML elements
8. Follow the visual arrangement from the mockup for layout proportions and component positioning

**Inline editing pattern** (if the PRD requires editing fields in-place):
```
- Display mode: show the cell value with Tailwind-styled text
- Edit mode: toggle to an <input>/<select> on click or double-click
- On change: call updateRecordAsync, return to display mode
- Handle permission denial gracefully
```

## Step 6: Generate Shared Components & Utilities

Review the components from Step 5 for patterns that appear in two or more views. Extract shared components only when genuinely reused — do not pre-emptively abstract.

**Common candidates for extraction:**
- Filter bar component (if multiple views have the same filter UI)
- Data table component (if the same table structure appears in multiple tabs)
- Detail panel component (if the same record detail layout appears in multiple contexts)
- Status badge / status transition component (if status management appears in multiple views)

**Do NOT extract:**
- Components used in only one place — keep them in their feature file
- Tiny helpers that would be clearer inline
- Abstract "base" components that just pass props through

Update `frontend/types.js` with any additional constants needed by shared components.

Create `frontend/utils.js` only if there are genuine shared helper functions (e.g., a date formatter, a record filter function used by multiple hooks). Do not create it as an empty placeholder.

## Step 7: Apply Design Tokens

**If `design-spec.md` exists:**

Extend or override the Tailwind configuration in `<project-name>/tailwind.config.js` to add the customer's design tokens (colors, fonts, spacing). Alternatively, add custom CSS classes in `frontend/style.css` to supplement the Tailwind tokens.

Read the "Notes for Code Generation" section (§7) of the design spec for any special requirements (dark mode, asset paths, font loading considerations).

**If no `design-spec.md`:**

Use the Airtable design tokens that come pre-configured in `tailwind.config.js`. These provide a clean, professional appearance that matches the Airtable UI. No additional style files needed.

## Step 8: Validate & Iterate

### Initial validation (after first generation)

Walk through each acceptance criterion from PRD §7 and verify the generated code addresses it:

| # | Criterion | Status | File(s) |
|---|-----------|--------|---------|
| AC-1 | [from PRD] | Covered / Partial / Gap | [which file handles this] |
| AC-2 | ... | ... | ... |

Check for common issues (reference the checklist in `standards/coding-standards.md`):
- [ ] Every `useRecords` call includes a `fields` option
- [ ] Every component handles loading state (Suspense boundary or explicit check)
- [ ] Every component handles empty state (no records message)
- [ ] Fields looked up with `getFieldIfExists()` only (never `getFieldById` or `getFieldByName`)
- [ ] Permission checked before every write operation
- [ ] Computed fields excluded from edit forms
- [ ] All field references use IDs from `types.js`, not field names
- [ ] All user interactions from PRD §4 are implemented
- [ ] All components support dark mode with `dark:` Tailwind prefixes
- [ ] Custom properties used for table/field configuration where appropriate
- [ ] Imports use `@airtable/blocks/interface/ui` and `@airtable/blocks/interface/models`
- [ ] Icons use `@phosphor-icons/react`, not SDK Icon component
- [ ] Array field updates (linked records, multi-select, attachments, multi-collaborator) spread existing values before appending — never overwrite
- [ ] Field type comparisons use `FieldType` enum, not raw strings
- [ ] `getCustomProperties` function defined at module level, not inline
- [ ] Select option colors mapped dynamically from field config, not hardcoded

**Dev server instructions:**

> "Here's what I've generated. To see it running, go to the **Extension Manager app** and click **Dev Server** > **Start**. Once it's running, go to the interface in Airtable where you added the extension and click **Develop** to load the local version. The dev server supports live updates — when I make changes, they'll appear automatically."

Present a file summary to the consultant:

> "Here's what I've generated:
>
> | File | Purpose |
> |------|---------|
> | `frontend/index.js` | Entry point |
> | `frontend/App.js` | [layout description] |
> | `frontend/types.js` | Table and field ID constants |
> | `frontend/hooks/use-[name].js` | [data description] |
> | `frontend/components/[Name].js` | [feature description] |
> | ... | ... |
>
> **Acceptance criteria coverage:** All [N] criteria from the PRD are addressed.
> [Note any partial coverage or gaps that need customer clarification]
>
> The dev server will pick up changes live — no need to restart. If anything doesn't look right, just tell me what to change."

### Iteration (change requests)

When the consultant describes a change:

1. **Restate the change** to confirm understanding:
   > "Got it. You want to: [restate]. Is that right?"

2. **Identify affected files** — tell the consultant which files will change:
   > "I'll need to update [file list]."

3. **Make the modification** — update the relevant files in `<project-name>/frontend/`. Follow all the same standards (field limiting, permission checks, error states, dark mode).

4. **Re-validate** — check that the change doesn't break other acceptance criteria. If a change affects the data model (new fields, new tables), update `types.js` first.

5. **Summarize what changed:**
   > "Done. I updated [file list] to [description]. The changes should already be visible in Airtable — just check the extension."

**IMPORTANT: Do NOT tell the consultant to restart the dev server after code changes.** The dev server has hot reload — saved file changes are picked up automatically and appear in Airtable within seconds. The only time the dev server needs to be restarted is if it crashed or was stopped (the consultant can do this from the Extension Manager app).

Repeat until the consultant is satisfied.

## Step 9: Stage Transition

After the consultant confirms the code is ready:

1. **Update `status.md`:**
   ```
   - [x] Stage 4: Code Generation — completed [date]
     - Source: <project-name>/frontend/ ([N] files)
     - Libraries: [list any third-party libraries used beyond base SDK]
   ```

2. **Transition to the next stage:**
   > "Code generation is complete. Here's what we built:
   > - [N] source files in `<project-name>/frontend/`
   > - [Brief architecture summary — e.g., 'Tabbed layout with Overview and Detail views, using 2 custom data hooks']
   >
   > Next step is **QA & Deployment** — I'll generate a test checklist from the PRD, we'll verify everything works, and then publish the extension. Ready to continue?"

Do not auto-advance. Wait for the consultant to confirm.
