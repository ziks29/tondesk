## 2024-10-31 - Web Search Toggle Switch Accessibility
**Learning:** Custom toggle buttons implemented without semantic input fields need explicit `role="switch"` and `aria-checked` attributes to prevent screen readers from interpreting them as generic buttons.
**Action:** Always add `role="switch"`, `aria-checked`, and a descriptive `aria-label` to custom toggle button implementations for proper screen reader compatibility.
