## 2024-06-16 - Add ARIA Attributes to Filters
**Learning:** Found that custom interactive filter components lacked standard ARIA states (`aria-expanded`, `aria-controls`, `aria-pressed`) and decorative icons were exposed to screen readers, creating a confusing experience.
**Action:** When creating custom filters and toggles (like tags and dropdowns), ensure elements communicate their state semantically via ARIA attributes, and hide purely visual icons from screen readers using `aria-hidden="true"`.
