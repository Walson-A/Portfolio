## 2025-02-18 - Missing ARIA States in Interactive Filters
**Learning:** Custom interactive components like the project filters often lack proper semantic ARIA attributes (e.g., `aria-expanded`, `aria-controls`, `aria-pressed`), making them opaque to screen readers despite being fully functional visually.
**Action:** Always verify that toggleable elements explicitly announce their states and relationship to controlled regions using native ARIA attributes when building interactive UI components.
