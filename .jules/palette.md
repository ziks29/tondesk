## 2024-06-03 - Accessible Custom Toggle Switches
**Learning:** Custom toggle switches (built with `button` elements) lack native semantic meaning for their state. Screen readers won't announce them as switches or indicate if they are currently on or off without ARIA attributes.
**Action:** Always implement custom toggle switches with `role="switch"`, `aria-checked={boolean}`, and a descriptive `aria-label` to ensure proper screen reader compatibility.
