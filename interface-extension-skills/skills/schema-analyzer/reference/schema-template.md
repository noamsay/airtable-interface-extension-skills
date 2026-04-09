# Schema Template

Use this exact format when generating `schema.md` for a project. Replace all bracketed placeholders with actual data from the MCP response.

## Size Rules

These rules prevent the schema from becoming too large for the context window:

- **Select options cap:** If a select field has **10 or fewer options**, list them inline (e.g., `Options: A, B, C`). If it has **more than 10**, write `[N options]` instead (e.g., `[47 options]`). Data-heavy selects (names, accounts, IDs) are never useful to enumerate.
- **Table descriptions:** In the Tables Overview, truncate descriptions to ~100 characters. The full description goes in the per-table section header.
- **No separate Views section.** Views can be pulled from MCP on demand if needed later.
- **No separate Constraints section.** Read-only status is already marked in per-table field tables.
- **No separate Select Field Options section.** Options are already inline in field Notes.

---

# [Base Name] — Schema Reference

**Base ID:** `[baseId]`
**Generated:** [YYYY-MM-DD]
**Tables:** [N] | **Total Fields:** [N] | **Linked Relationships:** [N]

---

## Tables Overview

| Table Name | Table ID | Fields | Primary Field | Description |
|------------|----------|--------|---------------|-------------|
| [Name] | `[tblXXX]` | [N] | [field name] | [truncated description or "—"] |

---

## [Table Name]

**Table ID:** `[tblXXX]`
**Description:** [full description or "No description"]
**Primary Field:** [field name]

### Fields

| Field Name | Field ID | Type | Read-Only | Notes |
|------------|----------|------|-----------|-------|
| [Name] | `[fldXXX]` | singleLineText | No | — |
| [Name] | `[fldXXX]` | singleSelect | No | Options: Option A, Option B, Option C |
| [Name] | `[fldXXX]` | singleSelect | No | [47 options] |
| [Name] | `[fldXXX]` | linkedRecord | No | Links to: **[Table Name]** (`[tblXXX]`) |
| [Name] | `[fldXXX]` | formula | **Yes** | Formula result |
| [Name] | `[fldXXX]` | rollup | **Yes** | Rollup from [Table] via [Field] |
| [Name] | `[fldXXX]` | lookup | **Yes** | Lookup from [Table].[Field] |
| [Name] | `[fldXXX]` | count | **Yes** | Count of [Table] |
| [Name] | `[fldXXX]` | createdTime | **Yes** | Auto-generated |
| [Name] | `[fldXXX]` | lastModifiedTime | **Yes** | Auto-generated |
| [Name] | `[fldXXX]` | autoNumber | **Yes** | Auto-generated |

> Repeat this section for every table in the base.

---

## Linked Record Relationships

Show every linked record field and what it connects. This is the most important section for extension development.

| From Table | Field Name | Field ID | To Table |
|------------|------------|----------|----------|
| [Table A] | [field] | `[fldXXX]` | [Table B] |
| [Table B] | [field] | `[fldYYY]` | [Table A] |

### Relationship Diagram

```
[Table A] —— [field name] ——> [Table B]
[Table B] —— [field name] ——> [Table C]
[Table A] —— [field name] ——> [Table C]
```
