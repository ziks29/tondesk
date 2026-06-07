## 2025-02-17 - Accessible Switch Components
**Learning:** Custom toggle buttons implemented using standard `<button>` tags and CSS transformations lack inherent semantic meaning for screen readers. They require `role="switch"`, an `aria-checked` boolean state, and an `aria-label` to be properly interpreted as toggles.
**Action:** Always implement custom switch/toggle components with `role="switch"` and dynamically bound `aria-checked` attributes to ensure they are accessible to users relying on assistive technologies.
