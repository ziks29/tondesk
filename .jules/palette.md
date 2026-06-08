## 2024-06-08 - Accessibility of custom controls
**Learning:** Custom UI controls in this project such as icon-only trash buttons, collapsible settings panels, and toggle switches often lack essential ARIA attributes (e.g., aria-label, aria-expanded, role="switch"), making them opaque to screen readers.
**Action:** When implementing custom interactive elements, always ensure appropriate ARIA roles and labels are included. Use `role="switch"` and `aria-checked` for toggles, and `aria-expanded`/`aria-controls` for collapsible sections.
