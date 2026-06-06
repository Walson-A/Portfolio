
## 2024-06-07 - Add ARIA semantics to project filters
**Learning:** Complex interactive filtering UI components (like search inputs, custom select menus, expandable tag panels, and toggle buttons) need explicit native semantic ARIA states to make their state and purpose clear to screen readers, especially when custom styles override default browser outlines or interactions.
**Action:** When adding filters or search components, ensure decorative icons have `aria-hidden="true"`, inputs have `aria-label`, toggle panels use `aria-expanded` and `aria-controls` linked by an `id`, and custom toggle buttons for tags use `aria-pressed` to communicate their active state.
