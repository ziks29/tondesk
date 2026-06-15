## 2024-05-24 - Accessibility states for custom UI components
**Learning:** Custom UI components like switches and expandable panels frequently lack fundamental ARIA attributes (role, aria-checked, aria-expanded) that make them discernible to screen readers, and decorative icons lack `aria-hidden`.
**Action:** Always add semantic ARIA roles and state attributes to custom interactive elements, and ensure icon-only buttons have descriptive aria-labels while hiding the decorative SVGs from screen readers.
