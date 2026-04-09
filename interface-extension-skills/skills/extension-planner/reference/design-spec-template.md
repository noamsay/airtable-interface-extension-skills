# [Extension Name] — Design Specification

**Project:** [project-folder-name]
**Created:** [YYYY-MM-DD]
**Last Updated:** [YYYY-MM-DD]

---

## 1. Sources

> List every design reference the consultant provided. For each, note what was extracted and how it influenced the spec below.

| # | Source | Type | What Was Extracted |
|---|--------|------|--------------------|
| 1 | [e.g., "Customer's brand guidelines PDF"] | Document | Colors, typography, logo usage rules |
| 2 | [e.g., "https://example.com/their-app"] | Web page | Layout pattern, color palette, component style |
| 3 | [e.g., "styles.css dropped into workspace"] | CSS file | Color variables, font stack, border-radius, shadows |
| 4 | [e.g., "Consultant described: 'clean and minimal, like Notion'"] | Written description | Overall aesthetic direction |

---

## 2. Color Palette

| Role | Hex | Usage |
|------|-----|-------|
| Primary | `#______` | Primary buttons, active states, links |
| Primary Hover | `#______` | Hover state for primary elements |
| Secondary | `#______` | Secondary buttons, less prominent actions |
| Accent | `#______` | Highlights, badges, attention-drawing elements |
| Success | `#______` | Positive states, completion indicators |
| Warning | `#______` | Caution states, approaching limits |
| Error | `#______` | Error states, destructive actions |
| Background (page) | `#______` | Page/app background |
| Background (surface) | `#______` | Cards, panels, elevated surfaces |
| Background (subtle) | `#______` | Table header rows, hover states, secondary surfaces |
| Border | `#______` | Card edges, dividers, input borders |
| Text (primary) | `#______` | Headings, body text |
| Text (secondary) | `#______` | Labels, captions, less prominent text |
| Text (muted) | `#______` | Placeholder text, disabled states |

> If the customer provided fewer colors, fill only the relevant rows and note which were inferred vs. explicitly provided.

---

## 3. Typography

| Element | Font Family | Size | Weight | Notes |
|---------|-------------|------|--------|-------|
| Heading (large) | [e.g., `Inter, sans-serif`] | [e.g., `20px`] | [e.g., `600`] | |
| Heading (section) | | [e.g., `16px`] | [e.g., `600`] | |
| Body | | [e.g., `14px`] | [e.g., `400`] | |
| Label / Caption | | [e.g., `12px`] | [e.g., `500`] | |
| Button | | [e.g., `14px`] | [e.g., `500`] | |

> If no font was specified, leave Font Family blank — the default system font stack will be used. Note: Airtable's extension sandbox may limit custom font loading; web fonts that require external requests may not work in production. Flag this if the customer expects a specific typeface.

---

## 4. Component Style

| Property | Value | Notes |
|----------|-------|-------|
| Border radius (small) | [e.g., `4px`] | Inputs, tags, small elements |
| Border radius (medium) | [e.g., `8px`] | Cards, panels, buttons |
| Border radius (large) | [e.g., `12px`] | Modals, dialogs |
| Border style | [e.g., `1px solid`] | Card and input borders |
| Shadow (subtle) | [e.g., `0 1px 2px rgba(0,0,0,0.05)`] | Cards at rest |
| Shadow (elevated) | [e.g., `0 4px 12px rgba(0,0,0,0.1)`] | Hover states, modals |
| Density | [Compact / Comfortable / Spacious] | Overall spacing feel |
| Button style | [Filled / Outlined / Ghost] | Primary button treatment |
| Input style | [Bordered / Underlined / Filled] | Form input treatment |

---

## 5. Layout Preferences

- **Spacing scale:** [e.g., "4px base — 4, 8, 12, 16, 24, 32, 48"]
- **Content width:** [e.g., "Full width within extension container" or "Max 960px centered"]
- **Card vs. table preference:** [e.g., "Prefers card-based layouts over dense tables"]
- **Navigation style:** [e.g., "Top tabs" or "Left sidebar" or "No preference"]
- **Data density:** [e.g., "Show more data per screen" or "Prioritize whitespace and readability"]

---

## 6. Specific Patterns

> Note any UI patterns, interactions, or visual references that go beyond individual tokens. These guide both mockup generation and code generation.

- [e.g., "Sidebar navigation similar to Notion — collapsible, icon + label for each section"]
- [e.g., "Card grid layout like Trello — draggable columns not needed, but the visual card style is the reference"]
- [e.g., "Status badges should use colored dots (not pills) like Linear"]
- [e.g., "Detail panel slides in from the right, not a modal overlay"]

---

## 7. Notes for Code Generation

> Anything that can't be captured in the tokens above but matters for the Extension Builder (Stage 4). These notes will be read when generating the actual extension code.

- [e.g., "Customer wants dark mode support — define both light and dark token sets"]
- [e.g., "Must visually match their existing internal CRM tool — see screenshot in design/ folder"]
- [e.g., "Customer explicitly said no animations or transitions — keep it static"]
- [e.g., "Brand guidelines require the logo in the top-left corner — asset in design/logo.svg"]
