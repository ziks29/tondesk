## 2024-06-21 - Custom Toggles and Accordions Accessibility
**Learning:** Custom toggle buttons and collapsible sections built with primitive elements often lack semantic meaning, causing screen readers to miss their purpose and state.
**Action:** Always implement custom switches with `role="switch"`, an appropriate `aria-checked` state, and a descriptive `aria-label`. Ensure collapsible toggle buttons use `aria-expanded` and `aria-controls`, and hide decorative icons with `aria-hidden="true"`.
