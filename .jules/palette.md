## 2024-11-20 - Custom filter components lack semantic ARIA attributes

**Learning:** When building custom interactive filter components (like the project filters with search inputs, filter toggles, sort selects, and toggleable tag buttons), they often lack the necessary ARIA attributes out-of-the-box for screen readers to interpret them correctly. A search input without an associated visual label needs an `aria-label`. A button that expands a panel needs `aria-expanded` and `aria-controls`. A select element for sorting without a label needs an `aria-label`. Buttons that act as toggles (like filter tags) need `aria-pressed`.

**Action:** Always add semantic ARIA attributes to custom interactive UI elements to ensure they are fully accessible to screen readers, especially when they control or filter content dynamically.
