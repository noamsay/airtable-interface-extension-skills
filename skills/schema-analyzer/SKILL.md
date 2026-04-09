---
name: schema-analyzer
description: Pull and structure an Airtable base schema into a reference document. Use when starting a new extension project (Stage 1), when the consultant provides a base ID or base URL, or when schema.md needs to be created or refreshed.
---

# Schema Analyzer

## Prerequisites
- Consultant has the base ID or base URL for the customer's base

## Step 1: Collect Input

Ask the consultant for the customer's base ID. Accept either:
- A raw base ID (starts with `app`, e.g. `appABC123def456`)
- An Airtable URL containing the base ID (extract the `app...` segment)

If the consultant doesn't have the base ID, explain:
> "You can find the base ID in the URL when you open the base in Airtable. It starts with 'app' — for example: airtable.com/**appABC123def456**/..."

## Step 2: Check MCP Access

Before pulling the schema, confirm the consultant can access the customer's base via the Airtable MCP connector:

> "Can you access this customer's base through the Airtable MCP connector in Cowork? If you're not sure, I can try pulling the schema now and we'll find out."

### If yes (or unsure — try MCP first):

Proceed to Step 3A (MCP path).

### If no (MCP is not available for this customer):

> "No problem — there's an easy workaround. You can pull the schema directly from the customer's base using a Scripting Extension. Here's how:
>
> 1. Open the customer's base in Airtable
> 2. Click **Extensions** (or **Apps**) in the toolbar
> 3. Add a **Scripting** extension (search for 'Scripting' if needed)
> 4. Delete any existing code in the script editor
> 5. Paste the script below
> 6. Click **Run**
> 7. Copy the entire JSON output and paste it here"

Provide the script from [reference/schema-script.js](reference/schema-script.js).

Proceed to Step 3B (Scripting Extension path).

## Step 3A: Pull Schema via MCP

Call the Airtable MCP tool to retrieve the full base schema:

```
Tool: list_tables
Input: {
  "baseId": "<baseId>",
  "detailLevel": "full"
}
```

This returns all tables, fields (with IDs, types, and options), views, and linked record references.

If the MCP call fails:
- Confirm the base ID is correct
- Confirm the MCP connector is configured (ask the consultant to check their Cowork MCP settings)
- If MCP cannot be configured for this customer's environment, fall back to the Scripting Extension path:
  > "It looks like MCP can't connect to this customer's base. No worries — let's use the Scripting Extension instead."
  Go to Step 2's "If no" path above.

If the MCP call succeeds, proceed to Step 4.

## Step 3B: Parse Scripting Extension Output

The consultant will paste a JSON object from the Scripting Extension. Validate the output:

- It should be valid JSON with a `tables` array
- Each table should have `id`, `name`, and `fields`
- Each field should have `id`, `name`, `type`, and optionally `options` and `description`

If the output looks truncated or malformed:
> "The output looks incomplete — it may have been cut off when copying. Can you try running the script again and make sure you copy the entire output? It should start with `{` and end with `}`."

If the output is valid, proceed to Step 4. The same schema.md template applies regardless of whether the data came from MCP or the Scripting Extension.

## Step 4: Generate schema.md

Transform the schema data (from either MCP or the Scripting Extension) into a structured reference document. Follow the template in [reference/schema-template.md](reference/schema-template.md) exactly.

Write the output to: `schema.md` at the workspace root

Key rules:
- **Always include field IDs** — the SDK requires them for `useRecords()` and `getCellValue()`
- **Flag computed fields** as read-only (formula, rollup, count, lookup, auto-number, created time, created by, last modified time, last modified by). The extension cannot write to these.
- **For linked record fields** — note the linked table name and ID so the relationship is clear
- **For select fields** — if 10 or fewer options, list them inline in the Notes column (e.g., `Options: A, B, C`). If more than 10 options, write `[N options]` instead. Never enumerate large data-driven lists (names, accounts, IDs).
- **For number/currency fields** — note precision and symbol if available
- **Keep it human-readable** — consultants will review this with customers. Use markdown tables, not raw JSON.

Size guardrails — the schema must stay compact for the context window:
- **No Views section.** View IDs are rarely needed and can be pulled later.
- **No Constraints & Notes section.** Read-only flags are already in the per-table field tables.
- **No Select Field Options section.** Select options are already inline in field Notes.
- **Truncate table descriptions** in the Tables Overview to ~100 characters. The full description goes in each table's header section.
- The output should be roughly **50 lines per table** on average. For a 30-table base, target ~1,500 lines total. If the output exceeds 2,000 lines, review for redundancy.

## Step 5: Validate and Summarize

After writing schema.md, confirm it exists and present a summary to the consultant:

> "Schema captured for **[Base Name]** (~[N] lines):
> - **[N] tables**: [list table names]
> - **[N] total fields** across all tables
> - **[N] linked record relationships**: [list key relationships]
>
> I've saved the full schema reference to `schema.md`. Take a look and let me know if anything looks off or if there are tables/fields I should note as particularly important for the extension."

## Step 6: Stage Transition

After the consultant confirms the schema looks good:

1. Update `status.md`:
   ```
   - [x] Stage 1: Schema Discovery — completed [date]
   ```

2. Transition to the next stage:
   > "Schema is locked in. Next step is **Requirements & Planning** — tell me what the customer wants this extension to do and I'll draft a PRD. Ready to continue?"

Do not auto-advance. Wait for the consultant to confirm.
