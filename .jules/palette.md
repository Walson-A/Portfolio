## 2024-06-28 - ARIA States for Interactive Filter Components
**Learning:** Custom interactive components like the expandable filter panel and toggleable tags in `ProjectFilters` lacked semantic HTML meaning, rendering them opaque to screen readers despite having visual cues.
**Action:** Always implement `aria-expanded` and `aria-controls` for custom toggle panels, use `aria-pressed` for tag-like selection buttons instead of just visual styling, explicitly add `aria-label` to form inputs/selects lacking visible labels, and hide decorative UI icons using `aria-hidden="true"`.
