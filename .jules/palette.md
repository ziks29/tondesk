## 2025-03-05 - Accessible Custom Switches
**Learning:** Custom toggle buttons implemented with `<div>` and `<button>` (like the Web Search toggle) lack built-in semantic meaning for screen readers. This is a common accessibility issue for "switch" components.
**Action:** Always apply `role="switch"`, an appropriate `aria-checked={boolean}` state, and a descriptive `aria-label` to custom toggle buttons to ensure proper screen reader compatibility.
