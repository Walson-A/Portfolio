## 2024-05-21 - Icon-only Buttons Missing Context
**Learning:** In custom interactive components like image carousels and chat assistants, icon-only buttons (like chevron arrows for navigation or send/close icons) are frequently implemented without textual alternatives. This causes significant accessibility barriers for screen reader users who cannot deduce the button's purpose from a purely visual icon.
**Action:** Always verify that every `<button>` and interactive element utilizing only an icon has an explicit `aria-label` providing clear, actionable context (e.g., "Image suivante" or "Fermer le chat"). Additionally, use `aria-expanded` or `aria-current` where appropriate to indicate state.
## 2024-05-21 - Filter Tags Accessibility
**Learning:** In custom filter components where tags toggle state independently without a standard checkbox or radio behavior, screen readers need to understand when the tag is active.
**Action:** Always use `aria-pressed` on tag `<button>` elements to indicate their toggle state (`true`/`false`) rather than relying purely on visual styling changes.
