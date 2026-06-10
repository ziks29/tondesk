## 2025-02-18 - Interactive Element Accessibility
**Learning:** Collapsible sections need `aria-expanded` and `aria-controls` to be screen reader accessible. Custom toggles should use `role="switch"` with `aria-checked` and an `aria-label`. Icon-only buttons must have `aria-label`s, and their decorative icons should be hidden with `aria-hidden="true"`.
**Action:** Always verify custom interactive elements have correct ARIA roles and state attributes.
