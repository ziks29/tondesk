## 2024-06-04 - Accessible Custom Toggles
**Learning:** Custom UI switches and accordion headers in this app were built with plain `<button>` elements lacking semantic state, causing screen readers to silently fail at announcing their toggled state or the visibility of their controlled panels.
**Action:** Always add `role="switch"` and `aria-checked` to custom switches, and `aria-expanded` with `aria-controls` to accordion toggles. Hide decorative inner elements (like toggle circles or chevron icons) with `aria-hidden="true"`.
