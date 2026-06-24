## 2024-06-25 - Custom Switch Accessibility
**Learning:** Custom UI toggle elements built with `div`/`button` (like the Web Search switch) require explicit `role="switch"` and `aria-checked={boolean}` attributes, otherwise screen readers just see them as standard buttons without state.
**Action:** Always add `role="switch"` and `aria-checked` to custom toggle buttons, and provide an explicit `aria-label` when the visual label is not directly linked via `id`.
