## 2024-11-20 - Accessible Collapsible Sections
**Learning:** Collapsible sections like "Advanced Settings" must have explicit ARIA attributes connecting the toggle button to the expanding content to be screen reader accessible.
**Action:** Always add `aria-expanded`, `aria-controls` to toggle buttons, `id` to the controlled content, and `aria-hidden="true"` to decorative toggle icons.
