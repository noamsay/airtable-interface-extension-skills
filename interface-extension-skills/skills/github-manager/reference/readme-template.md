# [Extension Name]

> [One-sentence description from PRD §1 — what this extension does and why]

**Built for:** [Customer Name]
**Airtable Base:** [Base Name]
**Last Updated:** [YYYY-MM-DD]

---

## Features

> List each feature from PRD §2 Functional Requirements, written for a developer audience.

- **[Feature Name]** — [Brief description of what it does]
- **[Feature Name]** — [Brief description of what it does]
- **[Feature Name]** — [Brief description of what it does]

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v22 or later)
- [Airtable CLI](https://www.npmjs.com/package/@airtable/blocks-cli) (`npm install -g @airtable/blocks-cli`)
- An Airtable Personal Access Token with `block:manage` scope

### Setup

> USE ONE OF THE FOLLOWING based on the delivery method. Do not include both.

> FOR ZIP DELIVERY:
1. Unzip the project folder and open it in your terminal:
   ```bash
   cd <project-name>
   ```

> FOR GITHUB DELIVERY:
1. Clone this repo:
   ```bash
   git clone https://github.com/<org>/<repo-name>.git
   cd <repo-name>
   ```

2. Install dependencies:
   ```bash
   npm install --legacy-peer-deps
   ```

3. Register your API key (first time only):
   ```bash
   block set-api-key
   ```
   Paste your Personal Access Token when prompted. Create one at [airtable.com/create/tokens](https://airtable.com/create/tokens) with the `block:manage` scope.

4. Start the development server:
   ```bash
   block run
   ```
   The extension will be available at `localhost:9000`.

5. In Airtable, open the interface containing this extension and enable **Development mode** to see your local changes.

---

## Publishing Updates

To publish a new version of the extension to your Airtable workspace:

```bash
block release
```

Enter a release message when prompted (e.g., "v1.1 — Added date filter"). The update will be available to all users in the workspace immediately.

---

## Project Structure

```
<project-name>/
├── frontend/
│   ├── index.js           # Entry point — initializes the extension
│   ├── App.js             # Main app component — layout and routing
│   ├── types.js           # Table and field ID constants
│   ├── components/        # UI components
│   │   └── ...
│   ├── hooks/             # Custom data hooks
│   │   └── ...
│   └── style.css          # Tailwind CSS setup
├── .block/                # Airtable extension configuration (do not edit)
├── package.json
└── README.md
```

> Adapt file tree to match the actual project structure. Only list files/directories that exist.

### Key Files

| File | Purpose |
|------|---------|
| `frontend/index.js` | Extension entry point. Registers the app with `initializeBlock()`. |
| `frontend/App.js` | Main component. Handles layout, navigation, and top-level state. |
| `frontend/types.js` | Constants for table IDs and field IDs. **Update these if the Airtable base schema changes.** |

> Add rows for any other important files specific to this project.

---

## Configuration

### Table and Field IDs

This extension references Airtable tables and fields by their unique IDs (not names). If the base schema changes — for example, a table is renamed or a field is deleted — the extension will continue to work as long as the IDs haven't changed.

If you need to point the extension at different tables or fields, update the constants in `frontend/types.js`:

```js
export const TABLE_IDS = {
    // Update these with the new table IDs
    [TABLE_NAME]: '[tblXXXXXX]',
};

export const FIELD_IDS = {
    [TABLE_NAME]: {
        // Update these with the new field IDs
        [FIELD_NAME]: '[fldXXXXXX]',
    },
};
```

> Populate with actual table and field names/IDs from the project's types.js.

### Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| `@airtable/blocks` | [version] | Airtable Interface Extensions SDK — hooks, models, data access |
| `react` | [version] | UI framework |

> Add rows for any additional dependencies (e.g., @tanstack/react-table, date-fns, recharts).

---

## Support

For questions or issues with this extension, contact:

- **Delivery Consultant:** [Consultant Name] ([email])
- **Airtable Delivery Team:** [team email or Slack channel]
