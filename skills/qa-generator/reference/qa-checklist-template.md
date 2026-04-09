# [Extension Name] — QA Checklist

**Project:** [project-folder-name]
**PRD Version:** [date of last PRD update]
**Generated:** [YYYY-MM-DD]
**Tested By:** [Consultant Name]

---

## Summary

| Category | Total | Passed | Failed | Skipped |
|----------|-------|--------|--------|---------|
| Functional | — | — | — | — |
| Data Integrity | — | — | — | — |
| Edge Cases | — | — | — | — |
| Error Handling | — | — | — | — |
| Performance | — | — | — | — |
| Navigation & Layout | — | — | — | — |
| **Total** | **—** | **—** | **—** | **—** |

**Overall Result:** PENDING | PASSED | PASSED WITH KNOWN ISSUES | FAILED

**Known Issues:** [List any accepted Should Pass failures, or "None"]

---

## Functional Tests

> Derived from PRD §7 Acceptance Criteria. Each AC maps to a test case.

### TC-1: [Test name — mirrors AC-1]

| Field | Value |
|-------|-------|
| **Source** | AC-1 / §2.N |
| **Priority** | Must Pass |
| **Status** | PENDING / PASS / FAIL / SKIP |

**Steps:**
1. [Specific user action — e.g., "Open the extension in the Airtable interface"]
2. [Specific user action — e.g., "Look at the main table view"]
3. [Observation to verify — e.g., "Check that the table displays Name, Status, and Due Date columns"]

**Expected Result:** [Specific, testable outcome from the acceptance criterion]

**Actual Result:** [Filled in during testing — what the consultant actually saw]

**Notes:** [Any context, screenshots, error messages]

---

> Repeat TC-N for each acceptance criterion in PRD §7.

---

## Data Integrity Tests

> One test per write operation defined in the PRD. Verifies that changes made in the extension persist to the Airtable base.

### TC-DI-1: [Write operation name — e.g., "Update project status"]

| Field | Value |
|-------|-------|
| **Source** | §2.N — [Feature Name] |
| **Priority** | Must Pass |
| **Status** | PENDING / PASS / FAIL / SKIP |

**Steps:**
1. [Open the extension]
2. [Make a change — e.g., "Change the Status of any project from 'Active' to 'On Hold'"]
3. [Verify in extension — e.g., "Confirm the extension shows the updated status"]
4. [Verify in Airtable — e.g., "Open the Projects table in Airtable (outside the extension). Find the same record and confirm the Status field shows 'On Hold'"]
5. [Restore — e.g., "Change the status back to 'Active' so test data stays clean"]

**Expected Result:** The change appears both in the extension and in the Airtable base within a few seconds.

**Actual Result:**

**Notes:**

---

## Edge Case Tests

> Standard edge cases that apply to every extension. Add project-specific edge cases based on the PRD.

### TC-EC-1: Empty State

| Field | Value |
|-------|-------|
| **Source** | Standard |
| **Priority** | Must Pass |
| **Status** | PENDING / PASS / FAIL / SKIP |

**Steps:**
1. Create a filtered view in the Airtable base that shows zero records (or use a test view with no data)
2. Open the extension using this view
3. Observe what the extension displays

**Expected Result:** The extension shows a clear empty state message (e.g., "No records found") — not a blank screen or an error.

**Actual Result:**

**Notes:**

---

### TC-EC-2: Large Dataset

| Field | Value |
|-------|-------|
| **Source** | §6 Constraints |
| **Priority** | Should Pass |
| **Status** | PENDING / PASS / FAIL / SKIP |

**Steps:**
1. Ensure the primary table has at least [expected record count from §6] records
2. Open the extension
3. Observe load time and responsiveness

**Expected Result:** Extension loads within a reasonable time (under 5 seconds) and scrolling/filtering remains responsive.

**Actual Result:**

**Notes:**

---

### TC-EC-3: Special Characters in Data

| Field | Value |
|-------|-------|
| **Source** | Standard |
| **Priority** | Should Pass |
| **Status** | PENDING / PASS / FAIL / SKIP |

**Steps:**
1. Find or create a record with special characters in text fields (e.g., `O'Brien & Co.`, `<script>test</script>`, `"Quoted Name"`, emoji 🏢)
2. Open the extension and navigate to that record
3. Observe how the data is displayed

**Expected Result:** Special characters display correctly without breaking the layout or causing errors.

**Actual Result:**

**Notes:**

---

## Error Handling Tests

### TC-EH-1: Permission Check

| Field | Value |
|-------|-------|
| **Source** | Standard |
| **Priority** | Must Pass |
| **Status** | PENDING / PASS / FAIL / SKIP |

**Steps:**
1. Open the extension as a user with read-only access to the base (or the lowest permission level available)
2. Attempt to perform a write operation (if the extension supports writes)
3. Observe the response

**Expected Result:** The extension either hides write controls for read-only users or shows a clear error message explaining insufficient permissions — not an unhandled error or crash.

**Actual Result:**

**Notes:** [If all users have the same permission level, note "Skipped — all users have [permission level] access" and mark SKIP]

---

### TC-EH-2: Deleted or Renamed Field

| Field | Value |
|-------|-------|
| **Source** | Standard |
| **Priority** | Should Pass |
| **Status** | PENDING / PASS / FAIL / SKIP |

**Steps:**
1. In the Airtable base, temporarily rename a field that the extension uses (e.g., rename "Status" to "Status_old")
2. Open or refresh the extension
3. Observe the behavior
4. **Restore the field name** after testing

**Expected Result:** The extension handles the missing field gracefully — shows a fallback message or omits the column rather than crashing. (Note: the extension references fields by ID, so a rename alone should not break it. This test verifies resiliency.)

**Actual Result:**

**Notes:**

---

## Performance Tests

### TC-PF-1: Initial Load Time

| Field | Value |
|-------|-------|
| **Source** | §6 Constraints |
| **Priority** | Must Pass |
| **Status** | PENDING / PASS / FAIL / SKIP |

**Steps:**
1. Close and reopen the interface containing the extension
2. Observe how long it takes for the extension to display content (not just a loading spinner)

**Expected Result:** Extension displays content within 3-5 seconds with a normal dataset.

**Actual Result:**

**Notes:** [Record approximate load time]

---

## Navigation & Layout Tests

### TC-NL-1: View Navigation

| Field | Value |
|-------|-------|
| **Source** | §4 UI Specification |
| **Priority** | Must Pass |
| **Status** | PENDING / PASS / FAIL / SKIP |

**Steps:**
1. Open the extension
2. Navigate to each view/tab in the extension (if multi-view)
3. Verify each view loads and displays the expected content

**Expected Result:** All views are accessible and display the correct data. Navigation between views is smooth with no blank screens or errors.

**Actual Result:**

**Notes:** [If single-view extension, mark SKIP with note "Single view — no navigation to test"]

---

### TC-NL-2: Visual Match to Mockup

| Field | Value |
|-------|-------|
| **Source** | §4 UI Specification |
| **Priority** | Should Pass |
| **Status** | PENDING / PASS / FAIL / SKIP |

**Steps:**
1. Open the mockup in a browser tab: `mockups/mockup.html`
2. Open the published extension in another tab
3. Compare the overall layout: column arrangement, header position, navigation placement
4. Note any significant differences

**Expected Result:** The extension's layout and structure broadly match the mockup. Exact visual styling will differ (the extension uses Airtable SDK components), but the arrangement of elements, navigation pattern, and information hierarchy should align.

**Actual Result:**

**Notes:** [Note specific differences — minor styling differences are expected and OK]

---

> Add project-specific test cases for any unique features, interactions, or requirements from the PRD that aren't covered by the standard tests above.
