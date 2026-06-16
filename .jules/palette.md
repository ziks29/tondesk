## 2024-06-16 - Add ARIA attributes to Advanced Settings collapsible
**Learning:** Collapsible sections need explicit ARIA state (`aria-expanded`) and structural links (`aria-controls`) for screen readers. Decorative icons inside buttons should be hidden with `aria-hidden="true"`.
**Action:** Always include `aria-expanded`, `aria-controls`, and hide decorative SVGs when building expanding/collapsing toggle buttons.
