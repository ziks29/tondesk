## 2024-05-24 - Accessible Collapsible Sections
**Learning:** Buttons that toggle visibility of collapsible sections must include `aria-expanded` and `aria-controls` for screen reader users to understand state, and decorative SVG icons inside them must have `aria-hidden="true"`.
**Action:** Always add `aria-expanded={isOpen}`, `aria-controls="id-of-panel"`, and `aria-hidden="true"` on SVGs when building or modifying accordion/collapsible components.
