## 2025-02-12 - Interactive Filter Accessibility
**Learning:** Complex filter components with text inputs, dropdowns, and toggleable tag buttons require extensive native ARIA support to be understandable by screen readers. Simple semantic HTML isn't enough when state dictates the UI.
**Action:** When working on interactive filtering systems, ensure toggle buttons have `aria-expanded` and `aria-controls` linked to the panel's `id`. Tag buttons acting as toggles should use `aria-pressed`. Inputs without visible labels must have `aria-label`, and decorative icons should use `aria-hidden="true"`.
