# Mockup Generation Guidelines

## Purpose

These mockups are shared with customers for sign-off before code generation begins. They must look professional and clearly communicate layout, navigation, and data structure. They are wireframes — not production UI. The final extension will use the Airtable SDK's built-in components which have their own styling.

## General Rules

### File Structure
- Each mockup is a single self-contained HTML file
- Only external dependency: Tailwind CSS via CDN
- All custom CSS goes in a `<style>` block in the `<head>`
- All interactivity is vanilla JavaScript in a `<script>` block at the end of `<body>`
- No build tools, no npm, no frameworks — just HTML that opens in any browser

### HTML Boilerplate

Every mockup file starts with this structure:

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>[Extension Name] — Mockup</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <style>
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; }
        .annotation {
            background-color: #fefce8;
            border: 1px solid #fde68a;
            border-radius: 0.375rem;
            padding: 0.5rem 0.75rem;
            font-size: 0.75rem;
            color: #92400e;
            margin-top: 0.5rem;
        }
    </style>
</head>
<body class="bg-gray-100 min-h-screen">
    <!-- Wireframe banner -->
    <div class="bg-blue-50 border-b border-blue-200 px-4 py-2 text-sm text-blue-700 text-center">
        Wireframe Preview — <strong>[Extension Name]</strong> — [Customer Name] — Layout and data structure shown; final styling will differ
    </div>

    <!-- Extension container -->
    <div class="max-w-6xl mx-auto my-8 border border-gray-300 rounded-lg overflow-hidden bg-white shadow-sm">
        <!-- Extension content goes here -->
    </div>

    <script>
        // Interactivity (tab switching, filter simulation, etc.)
    </script>
</body>
</html>
```

### Visual Style

- **Color palette**: Grays for structure, white for content areas, blue for primary actions
- **Airtable brand blue**: `#2D7FF9` — use for primary buttons and active tab indicators
- **Do NOT replicate Airtable's exact UI** — this is a layout wireframe
- **Spacing**: `p-4` for section padding, `gap-4` for grid gaps, `mb-2` for stacked elements
- **Typography**: Use Tailwind's default scale. `text-sm` for body, `text-xs` for labels, `text-lg font-semibold` for headings
- **Borders**: `border border-gray-200` for card edges, `divide-y divide-gray-200` for list separators
- **Shadows**: `shadow-sm` for cards — keep it subtle

### Viewport Sizing

Extensions render inside the Airtable interface, not full-browser-width. Constrain the mockup:

```html
<div class="max-w-6xl mx-auto my-8 border border-gray-300 rounded-lg overflow-hidden bg-white shadow-sm">
    <!-- All extension content inside this container -->
</div>
```

This gives a width of ~1152px max, centered on the page with a visible border to distinguish the extension area from the browser background.

### Sample Data

- Pull field names from `schema.md` to use as column headers, labels, and form fields
- Generate **5-8 realistic sample records** using field types as a guide:

| Field Type | Sample Data Approach |
|-----------|---------------------|
| `single_line_text` | Realistic names/titles relevant to the customer's domain |
| `single_select` | Use the **actual option values** from schema.md |
| `multi_select` | Use actual options, show 1-3 per record as colored tags |
| `number` | Realistic values (e.g., quantities, scores) |
| `currency` | Formatted with symbol (e.g., `$12,500.00`) |
| `date` / `date_time` | Dates within a reasonable range (recent past to near future) |
| `checkbox` | Mix of checked and unchecked |
| `email` | Realistic email addresses |
| `url` | Realistic URLs shown as clickable links |
| `linked_records` | Show as pill/tag with the linked table's primary field value |
| `attachment` | Show as a small placeholder icon or thumbnail |
| `formula` / `rollup` / `count` | Computed values with a subtle visual indicator (e.g., italic or gray text) |

- Sample data should **tell a coherent story** — records should relate to each other logically (e.g., if Projects link to Clients, use the same client names across both)

---

## Component Patterns

Use these patterns as building blocks. Combine them to match the PRD's UI specification.

### Data Table

```html
<div class="bg-white overflow-hidden">
    <table class="w-full">
        <thead class="bg-gray-50 border-b border-gray-200">
            <tr>
                <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">[Field Name]</th>
                <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">[Field Name]</th>
                <!-- Repeat for each visible column -->
            </tr>
        </thead>
        <tbody class="divide-y divide-gray-200">
            <tr class="hover:bg-gray-50 cursor-pointer">
                <td class="px-4 py-3 text-sm text-gray-900">[Value]</td>
                <td class="px-4 py-3 text-sm text-gray-500">[Value]</td>
            </tr>
            <!-- 5-8 sample rows -->
        </tbody>
    </table>
</div>
```

### Record Card

```html
<div class="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow cursor-pointer">
    <div class="flex items-center justify-between mb-2">
        <h3 class="font-medium text-gray-900">[Primary Field Value]</h3>
        <span class="px-2 py-1 text-xs rounded-full bg-green-100 text-green-700">[Status]</span>
    </div>
    <div class="text-sm text-gray-500 space-y-1">
        <div><span class="text-gray-400">[Field Label]:</span> [Value]</div>
        <div><span class="text-gray-400">[Field Label]:</span> [Value]</div>
    </div>
</div>
```

Use in a grid layout:

```html
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
    <!-- Record cards here -->
</div>
```

### Filter Bar

```html
<div class="flex items-center gap-3 px-4 py-3 bg-white border-b border-gray-200">
    <div class="flex items-center gap-2">
        <label class="text-sm font-medium text-gray-700">[Filter Label]:</label>
        <select class="border border-gray-300 rounded-md px-3 py-1.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option>All</option>
            <option>[Option from schema.md]</option>
            <option>[Option from schema.md]</option>
        </select>
    </div>
    <div class="flex-1">
        <input type="text" placeholder="Search [table name]..."
            class="w-full border border-gray-300 rounded-md px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
    </div>
</div>
```

### Detail Panel / Sidebar

```html
<div class="w-96 bg-white border-l border-gray-200 p-6 overflow-y-auto">
    <div class="flex items-center justify-between mb-6">
        <h2 class="text-lg font-semibold text-gray-900">[Record Title]</h2>
        <button class="text-gray-400 hover:text-gray-600 text-xl">&times;</button>
    </div>
    <div class="space-y-4">
        <div>
            <label class="block text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">[Field Name]</label>
            <div class="text-sm text-gray-900">[Value]</div>
        </div>
        <div>
            <label class="block text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">[Field Name]</label>
            <div class="text-sm text-gray-900">[Value]</div>
        </div>
        <!-- Repeat for each field -->
    </div>
</div>
```

Use with a main content area in a flex layout:

```html
<div class="flex h-[600px]">
    <div class="flex-1 overflow-auto">
        <!-- Main content (table, cards, etc.) -->
    </div>
    <!-- Detail panel (shown when a record is selected) -->
    <div class="w-96 bg-white border-l border-gray-200 p-6 overflow-y-auto">
        ...
    </div>
</div>
```

### Tab Navigation

```html
<div class="border-b border-gray-200 bg-white">
    <nav class="flex -mb-px px-4">
        <button class="px-4 py-3 text-sm font-medium text-blue-600 border-b-2 border-blue-600"
            onclick="switchTab('tab1')" data-tab-btn="tab1">
            [Tab 1 Name]
        </button>
        <button class="px-4 py-3 text-sm font-medium text-gray-500 hover:text-gray-700 border-b-2 border-transparent"
            onclick="switchTab('tab2')" data-tab-btn="tab2">
            [Tab 2 Name]
        </button>
        <button class="px-4 py-3 text-sm font-medium text-gray-500 hover:text-gray-700 border-b-2 border-transparent"
            onclick="switchTab('tab3')" data-tab-btn="tab3">
            [Tab 3 Name]
        </button>
    </nav>
</div>

<!-- Tab content -->
<div data-tab="tab1">
    <!-- Tab 1 content -->
</div>
<div data-tab="tab2" class="hidden">
    <!-- Tab 2 content -->
</div>
<div data-tab="tab3" class="hidden">
    <!-- Tab 3 content -->
</div>
```

With this JavaScript:

```javascript
function switchTab(tabId) {
    // Hide all tab content
    document.querySelectorAll('[data-tab]').forEach(el => el.classList.add('hidden'));
    // Show selected tab
    document.querySelector(`[data-tab="${tabId}"]`).classList.remove('hidden');
    // Update button styles
    document.querySelectorAll('[data-tab-btn]').forEach(btn => {
        btn.classList.remove('text-blue-600', 'border-blue-600');
        btn.classList.add('text-gray-500', 'border-transparent');
    });
    document.querySelector(`[data-tab-btn="${tabId}"]`).classList.remove('text-gray-500', 'border-transparent');
    document.querySelector(`[data-tab-btn="${tabId}"]`).classList.add('text-blue-600', 'border-blue-600');
}
```

### Form / Edit View

```html
<div class="max-w-2xl mx-auto p-6">
    <h2 class="text-lg font-semibold text-gray-900 mb-6">[Create / Edit] [Record Type]</h2>
    <div class="space-y-5">
        <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">[Text Field Name]</label>
            <input type="text" value="[Sample Value]"
                class="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
        </div>
        <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">[Select Field Name]</label>
            <select class="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option>[Option from schema.md]</option>
                <option>[Option from schema.md]</option>
            </select>
        </div>
        <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">[Date Field Name]</label>
            <input type="date" value="2026-03-15"
                class="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
        </div>
        <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">[Checkbox Field Name]</label>
            <input type="checkbox" checked class="rounded border-gray-300 text-blue-600 focus:ring-blue-500">
        </div>
    </div>
    <div class="flex gap-3 mt-8 pt-6 border-t border-gray-200">
        <button class="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700">Save</button>
        <button class="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50">Cancel</button>
    </div>
</div>
```

### Dashboard Summary Cards

```html
<div class="grid grid-cols-2 md:grid-cols-4 gap-4 p-4">
    <div class="bg-white rounded-lg border border-gray-200 p-4">
        <div class="text-sm text-gray-500">[Metric Label]</div>
        <div class="text-2xl font-bold text-gray-900 mt-1">[Value]</div>
        <div class="text-xs text-gray-400 mt-1">[Context — e.g., "+12% from last month"]</div>
    </div>
    <div class="bg-white rounded-lg border border-gray-200 p-4">
        <div class="text-sm text-gray-500">[Metric Label]</div>
        <div class="text-2xl font-bold text-green-600 mt-1">[Value]</div>
        <div class="text-xs text-gray-400 mt-1">[Context]</div>
    </div>
    <!-- Repeat for each metric -->
</div>
```

### Chart Placeholder

The Airtable SDK does not include a charting library. Show charts as labeled placeholders. The Extension Builder will include a library (e.g., Chart.js) or build custom SVG.

```html
<div class="bg-white rounded-lg border border-gray-200 p-4">
    <h3 class="text-sm font-medium text-gray-700 mb-3">[Chart Title]</h3>
    <div class="h-48 bg-gray-50 rounded-lg border-2 border-dashed border-gray-200 flex items-center justify-center">
        <div class="text-center">
            <div class="text-gray-400 text-sm font-medium">[Bar Chart / Line Chart / Pie Chart]</div>
            <div class="text-gray-300 text-xs mt-1">[Description — e.g., "Projects by status over time"]</div>
        </div>
    </div>
</div>
```

### Linked Record Pills

```html
<div class="flex flex-wrap gap-1">
    <span class="inline-flex items-center px-2 py-0.5 rounded-full text-xs bg-blue-50 text-blue-700 border border-blue-200">
        [Linked Record Name]
    </span>
    <span class="inline-flex items-center px-2 py-0.5 rounded-full text-xs bg-blue-50 text-blue-700 border border-blue-200">
        [Linked Record Name]
    </span>
</div>
```

### Select Option Tags

Use color variations based on semantic meaning:

```html
<!-- Active / positive -->
<span class="inline-flex items-center px-2 py-0.5 rounded-full text-xs bg-green-100 text-green-700">Active</span>

<!-- In progress / warning -->
<span class="inline-flex items-center px-2 py-0.5 rounded-full text-xs bg-yellow-100 text-yellow-700">In Progress</span>

<!-- Blocked / negative -->
<span class="inline-flex items-center px-2 py-0.5 rounded-full text-xs bg-red-100 text-red-700">Overdue</span>

<!-- Neutral / default -->
<span class="inline-flex items-center px-2 py-0.5 rounded-full text-xs bg-gray-100 text-gray-700">Not Started</span>

<!-- Completed -->
<span class="inline-flex items-center px-2 py-0.5 rounded-full text-xs bg-blue-100 text-blue-700">Complete</span>
```

### Empty State

For views that may have no data after filtering:

```html
<div class="flex flex-col items-center justify-center py-12 text-center">
    <div class="text-gray-300 text-4xl mb-3">&#9744;</div>
    <div class="text-gray-500 text-sm font-medium">No [records] found</div>
    <div class="text-gray-400 text-xs mt-1">Try adjusting your filters or [create a new record]</div>
</div>
```

---

## Applying Design References

Before generating any mockup, check if `design-spec.md` exists in the workspace.

### If No Design Spec Exists

Use the default wireframe style defined in this document — gray structure, white content, Airtable brand blue (`#2D7FF9`) for primary actions, system font stack. No changes needed.

### If Design Spec Exists

Read `design-spec.md` and override the defaults with the customer's design tokens. Apply them using Tailwind's arbitrary value syntax and an inline `tailwind.config` block.

**1. Configure Tailwind with custom tokens:**

Add this to the `<head>` after the Tailwind CDN script:

```html
<script>
    tailwind.config = {
        theme: {
            extend: {
                colors: {
                    brand: {
                        primary: '[hex from design-spec §2]',
                        'primary-hover': '[hex from design-spec §2]',
                        secondary: '[hex from design-spec §2]',
                        accent: '[hex from design-spec §2]',
                    },
                    surface: {
                        page: '[background page hex]',
                        card: '[background surface hex]',
                        subtle: '[background subtle hex]',
                    },
                },
                fontFamily: {
                    custom: ['[font from design-spec §3]', 'sans-serif'],
                },
                borderRadius: {
                    brand: '[border-radius from design-spec §4]',
                },
                boxShadow: {
                    brand: '[shadow-subtle from design-spec §4]',
                    'brand-hover': '[shadow-elevated from design-spec §4]',
                },
            },
        },
    }
</script>
```

Only include properties that are specified in the design spec. Leave unspecified properties out so Tailwind defaults apply.

**2. Apply tokens to components:**

| Default Class | Design-Spec Override | When |
|---------------|---------------------|------|
| `bg-gray-100` | `bg-surface-page` | Page background |
| `bg-white` | `bg-surface-card` | Card/panel backgrounds |
| `bg-gray-50` | `bg-surface-subtle` | Table headers, hover rows |
| `bg-blue-600` / `bg-[#2D7FF9]` | `bg-brand-primary` | Primary buttons, active tabs |
| `text-blue-600` | `text-brand-primary` | Links, active tab text |
| `border-gray-200` | `border-[hex]` | Use the design-spec border color |
| `rounded-lg` | `rounded-brand` | Card/panel border-radius |
| `shadow-sm` | `shadow-brand` | Card shadows |
| `font-sans` | `font-custom` | If a custom font is specified |

**3. Preserve the wireframe banner** — even when applying design tokens, always include the wireframe banner at the top. Styled mockups are still previews.

**4. Don't over-style** — apply the design tokens to structure (backgrounds, borders, buttons, typography) but keep the wireframe spirit. The goal is "this feels like ours" not "this is pixel-perfect production UI."

**5. Note font limitations** — if the design spec calls for a custom web font, include a Google Fonts `<link>` in the mockup's `<head>` for preview purposes, but add an annotation:
```html
<div class="annotation">
    &#9432; Font: [Font Name] shown for preview. Custom fonts may have limited support in the Airtable extension sandbox — a fallback font will be configured.
</div>
```

## Multi-View Extensions

For extensions with multiple views:
- Use **tab navigation** (pattern above) to simulate view switching within a single HTML file
- Each view's content lives in a `<div data-tab="...">` container
- JavaScript shows/hides the appropriate section
- Each tab's content is **fully mocked** with sample data
- Include a **persistent header** above the tabs (extension name, optional global actions)
- Default to the first tab on page load

## Annotations

Use annotation callouts to explain interactions that cannot be demonstrated in a static mockup:

```html
<div class="annotation">
    &#9432; [Description — e.g., "Clicking a row opens the detail panel on the right"]
</div>
```

Use sparingly — only for:
- Click/hover behaviors
- Drag-and-drop interactions
- Real-time update behavior
- Conditional visibility (e.g., "This button only appears for records with Status = 'Draft'")
- Data loading states (e.g., "A spinner appears here while records load")

## Multiple Mockup Files

For complex extensions with 4+ distinct views where a single file gets unwieldy:

Generate separate files plus a landing page:
- `index.html` — navigation page with thumbnails/descriptions linking to each view
- `view-[name].html` — one file per major view

Each file must be self-contained (include the full Tailwind CDN reference, shared styles, and the wireframe banner).

The `index.html` landing page:

```html
<div class="max-w-4xl mx-auto my-8 p-6">
    <h1 class="text-2xl font-bold text-gray-900 mb-2">[Extension Name] — Mockups</h1>
    <p class="text-gray-500 mb-8">[Customer Name] — [brief description]</p>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <a href="view-dashboard.html" class="block bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow">
            <h2 class="font-semibold text-gray-900 mb-2">[View Name]</h2>
            <p class="text-sm text-gray-500">[Brief description of what this view shows]</p>
        </a>
        <!-- Repeat for each view -->
    </div>
</div>
```
