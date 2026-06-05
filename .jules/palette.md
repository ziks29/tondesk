## 2024-05-19 - Adding Screen Reader Support to Interactive Elements
**Learning:** Custom interactive components like div/span-based switches and accordions require explicit ARIA attributes (`role="switch"`, `aria-checked`, `aria-expanded`, `aria-controls`) to map correctly to screen reader expectations. Icon-only buttons need `aria-label` and `title` attributes, while the decorative SVGs inside must be hidden with `aria-hidden="true"`.
**Action:** Always verify that interactive elements lacking semantic HTML tags have appropriate ARIA attributes.
