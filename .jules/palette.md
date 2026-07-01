## 2024-03-24 - Accessible Toggles and Collapsibles
**Learning:** Custom UI collapsibles and toggle switches in this app lack native screen reader semantics.
**Action:** Always add `aria-expanded`/`aria-controls` for collapsibles (with `aria-hidden` on decorative icons) and `role="switch"`/`aria-checked` with descriptive `aria-label`s for custom toggle buttons to ensure proper state communication to assistive technologies.
