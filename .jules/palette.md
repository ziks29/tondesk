## 2024-06-25 - Custom Switch Accessibility
**Learning:** Custom UI toggles (switches) built with `button` and `span` elements lack implicit semantic meaning for screen readers. They require explicit `role="switch"` and `aria-checked` attributes to communicate their state effectively.
**Action:** Always implement `role="switch"`, `aria-checked={boolean}`, and a descriptive `aria-label` when building custom toggle switch components.
