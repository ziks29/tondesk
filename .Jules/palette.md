## 2024-06-12 - Accessible Toggle Buttons and Collapsibles
**Learning:** Custom UI elements acting as switches or collapsible sections (like advanced settings or feature toggles) completely lack context for screen reader users when only basic `onClick` handlers are used on generic `<button>` tags without ARIA attributes.
**Action:** Always apply `role="switch"` and `aria-checked` to custom feature toggles, and use `aria-expanded` with `aria-controls` for collapsible sections to ensure state is properly communicated to assistive technologies.
