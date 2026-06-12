## 2024-06-13 - [Semantic ARIA States in Complex Custom Components]
**Learning:** [Framer Motion panels and custom mapped tags often lack necessary native screen-reader properties by default. The `aria-expanded` tag specifically needs an `aria-controls` linked to an `id` to properly announce state changes.]
**Action:** [Ensure all toggleable regions are linked with `aria-controls` + `id`, use `aria-pressed` for custom toggle tags, and mark purely decorative elements like nested Lucide icons with `aria-hidden="true"` to prevent redundant screen reader announcements.]
