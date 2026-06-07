## 2024-05-24 - Interactive Component ARIA States
**Learning:** Found several complex interactive UI components (like filters) missing native semantic ARIA states. Decorative icons within interactive elements were also read by screen readers.
**Action:** When creating toggleable panels, always use `aria-expanded` and `aria-controls`. For custom toggle buttons (like tags), use `aria-pressed`. Ensure decorative icons within these controls use `aria-hidden="true"` to prevent redundant screen reader announcements.
