## 2024-05-15 - Accessible Custom Switches
**Learning:** Custom UI toggles built with `<button>` elements lack semantic meaning for screen readers by default. They require `role="switch"` and `aria-checked={state}` to be properly announced as toggles rather than generic buttons.
**Action:** Always add `role="switch"` and dynamically set `aria-checked` when implementing custom toggle buttons to ensure accessibility.
