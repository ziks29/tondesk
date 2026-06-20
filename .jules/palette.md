## 2024-10-24 - Custom Toggles and Collapsibles Accessibility
**Learning:** Custom UI elements like switches and collapsibles in this app's components were lacking crucial semantic ARIA attributes (roles, states, and controls), which makes them inaccessible to screen readers.
**Action:** Always ensure custom switches implement `role="switch"` and `aria-checked={boolean}`, and collapsible sections use `aria-expanded` and `aria-controls`. Also, ensure icon-only buttons have descriptive `aria-label`s and purely decorative SVG icons are hidden with `aria-hidden="true"`.
