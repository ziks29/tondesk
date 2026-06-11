## 2024-06-11 - Missing ARIA roles on custom switches and collapsible sections
**Learning:** Custom UI components like switches and collapsibles frequently lack standard ARIA attributes (`role="switch"`, `aria-checked`, `aria-expanded`, `aria-controls`), which makes them inaccessible to screen readers.
**Action:** Always ensure that visually styled custom interactive components have the correct semantic ARIA roles and state attributes.
