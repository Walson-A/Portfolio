## 2024-06-02 - Missing ARIA on Interactive UI Filters
**Learning:** Found multiple instances where custom interactive components (search input, tag filters, sorting select) lacked semantic context (aria-labels, aria-expanded, aria-controls, aria-pressed, aria-hidden on decorative icons). This pattern is typical for heavily stylized custom components in this codebase.
**Action:** Always verify that heavily customized, non-standard interactive UI elements are wrapped or annotated with the correct ARIA attributes to maintain screen reader accessibility without modifying the visual design.
