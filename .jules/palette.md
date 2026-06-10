## 2024-05-18 - Avoid ID Collisions in Expanding Panels
**Learning:** Hardcoding generic IDs like `filters-panel` for `aria-controls` works in single instances but can cause accessibility issues if a component (like `ProjectFilters`) is used multiple times on a page.
**Action:** Use React's `useId()` hook to generate unique IDs for `aria-controls` and `id` bindings in reusable components to ensure robust accessibility.
