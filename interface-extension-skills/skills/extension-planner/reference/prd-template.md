# [Extension Name] — Product Requirements Document

**Customer:** [Customer Name]
**Project:** [project-folder-name]
**Consultant:** [Consultant Name]
**Created:** [YYYY-MM-DD]
**Last Updated:** [YYYY-MM-DD]
**Status:** Draft | In Review | Approved

---

## 1. Extension Overview

| Item | Detail |
|------|--------|
| Extension Name | [Name] |
| Customer | [Customer Name] |
| Purpose | [One-sentence description of what this extension does and why] |
| Target Users | [Who uses this, their roles, approximate count] |
| Base | [Base Name] (`[baseId]`) |
| Trigger | [What initiates a user session — e.g., "User opens the Projects interface"] |

### Background

[2-3 sentences: What problem does this solve? What is the current workflow without this extension? Why can't this be done with native Airtable interfaces?]

---

## 2. Functional Requirements

> Repeat section 2.N for each feature area. Order by priority (Must Have first).

### 2.1 [Feature Name]

**Priority:** Must Have | Should Have | Nice to Have

[Plain-language description of the feature]

**User Story:** As a [role], I want to [action] so that [outcome].

**Details:**
- [Specific behavior or rule]
- [Specific behavior or rule]
- [Specific behavior or rule]

**Data Sources:**

| Table | Fields Used | Field IDs | Access |
|-------|------------|-----------|--------|
| [Table Name] | [Field 1] | `[fldXXX]` | Read / Read-Write |
| [Table Name] | [Field 2] | `[fldXXX]` | Read / Read-Write |

---

## 3. Data Model

### Tables in Scope

| Table | Table ID | Role in Extension | Access Level |
|-------|----------|-------------------|-------------|
| [Table Name] | `[tblXXX]` | [e.g., "Primary data source", "Lookup reference"] | Read-Only / Read-Write |

### Key Relationships

[Describe the linked record relationships relevant to this extension]

```
[Table A] —— [linked field] ——> [Table B]
[Table B] —— [linked field] ——> [Table C]
```

### Fields by Feature

> This table maps requirements to schema. The Extension Builder uses it to determine which fields to load via `useRecords({ fields: [...] })`.

| Feature | Table | Field | Field ID | Type | Usage |
|---------|-------|-------|----------|------|-------|
| [Feature from §2] | [Table] | [Field] | `[fldXXX]` | [single_line_text, number, etc.] | Display / Edit / Filter / Sort / Aggregate |

---

## 4. User Interface Specification

### Layout

[Overall layout description: single view, tabbed, sidebar+main, split pane, etc. Include a brief rationale for the choice.]

### Views

> Repeat for each view/page in the extension.

#### View 1: [View Name]

**Purpose:** [What this view shows or enables]
**Layout:** [Grid / Cards / Form / Dashboard / Split Pane / Custom]

**Components:**
- [Component description — e.g., "Header bar with extension name and filter controls"]
- [Component description — e.g., "Data table showing Name, Status, Assignee, Due Date columns"]
- [Component description — e.g., "Detail panel on row click showing all record fields"]

**Interactions:**
- [User action → result — e.g., "Clicking a row opens the detail panel on the right"]
- [User action → result — e.g., "Changing the Status dropdown updates the record in Airtable"]
- [User action → result — e.g., "Typing in the search box filters the table in real time"]

### Navigation

[How users move between views: tabs, breadcrumbs, back buttons, sidebar links. If single-view, state "Single view — no navigation needed."]

### Design References

[If `design-spec.md` exists, summarize the key design decisions here. Otherwise, use the default line below.]

[One of:]
- "See `design-spec.md` for the full design specification. Key decisions: [primary color], [font choice], [component style summary — e.g., 'rounded corners, subtle shadows, comfortable density']. Design is based on [source summary — e.g., 'customer brand guidelines and reference to their existing CRM dashboard']."
- "No design references provided. Using default wireframe style — visual design will be refined during code generation if needed."

### Responsive Behavior

[How the extension adapts to different viewport sizes within the Airtable interface. For most extensions: "Extension renders within the Airtable interface panel. Minimum width: 600px. Content stacks vertically below 800px."]

---

## 5. Technical Approach

> Written in plain English for the consultant and customer, but specific enough for the Extension Builder to derive implementation decisions.

### Architecture

- [e.g., "Single React component with tabbed navigation managed by local state"]
- [e.g., "Uses useRecords() with field limiting to load the Projects table"]
- [e.g., "Inline editing via the SDK's updateRecordAsync() mutation"]

### Performance Considerations

- [e.g., "Expected ~500 records in the Projects table — field limiting is essential"]
- [e.g., "List view uses useRecords() with minimal fields for lightweight rendering; detail view loads full fields and finds the selected record by ID"]
- [e.g., "No pagination in the SDK — limit displayed fields to keep render times fast"]

### SDK Hooks Planned

| SDK Hook | Usage |
|----------|-------|
| [e.g., `useRecords`] | [e.g., "Load Projects table with field limiting"] |
| [e.g., `useCustomProperties`] | [e.g., "Allow interface designer to configure source table and fields"] |
| [e.g., `useBase`] | [e.g., "Access base structure for table lookups"] |
| [e.g., `useCustomProperties`] | [e.g., "Allow interface designer to configure source table"] |

---

## 6. Constraints & Assumptions

- [e.g., "Extension is read-write for the Projects table, read-only for Clients"]
- [e.g., "Assumes fewer than 1,000 records in the primary table"]
- [e.g., "Customer has Team plan — SDK interface extensions are supported"]
- [e.g., "Desktop only — no mobile-specific layout required"]
- [e.g., "No external API integrations required"]
- [e.g., "All users have Collaborator-level access or above"]

> Flag any assumptions that need customer confirmation with: *[Assumed — confirm with customer]*

---

## 7. Acceptance Criteria

> Every functional requirement (§2) must have at least one acceptance criterion. The QA Generator (Stage 5) reads this table to produce test scripts.

| # | Criterion | Feature | Expected Result |
|---|-----------|---------|-----------------|
| AC-1 | [e.g., "User can view all projects in a table"] | §2.1 | [e.g., "Table displays all records from Projects with Name, Status, Due Date columns"] |
| AC-2 | [e.g., "User can filter projects by status"] | §2.1 | [e.g., "Selecting 'Active' in the filter shows only Status = 'Active' records"] |
| AC-3 | [e.g., "User can update a project's status"] | §2.2 | [e.g., "Changing the dropdown value updates the record in Airtable within 2 seconds"] |
| AC-4 | [e.g., "Extension loads within 3 seconds"] | Performance | [e.g., "With 500 records, initial load completes in under 3 seconds"] |

---

## 8. Sign-Off Record

| Item | Detail |
|------|--------|
| Approved By | [Pending] |
| Approval Date | [Pending] |
| Delivery Consultant | [Consultant Name] |
| Approval Method | [Pending] |
| Mockup URL | [Pending] |
| Notes | — |

---

## 9. Revision History

| Date | Changes | Source |
|------|---------|--------|
| [YYYY-MM-DD] | Initial draft | Requirements gathering |
