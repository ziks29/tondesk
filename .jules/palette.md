## 2026-06-19 - Adding Accessible Interactive Components
**Learning:** Custom UI components in React (like accordions and toggle switches) lack native accessibility semantics out of the box, meaning screen readers cannot determine their state.
**Action:** Always implement `aria-expanded` and `aria-controls` for accordions, and `role="switch"`, `aria-checked`, and `aria-label` for toggle switch buttons, along with hiding decorative icons with `aria-hidden="true"`.
