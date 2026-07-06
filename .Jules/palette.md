
## 2025-02-14 - Improve accessibility of custom UI controls
**Learning:** Custom UI controls like switches and collapsible sections (accordions) in this codebase often lack native semantic roles (`role="switch"`, `aria-checked`) and relationships (`aria-expanded`, `aria-controls`), which makes them inaccessible to screen readers. Icon-only buttons (like trash icons) also frequently miss `aria-label`.
**Action:** When implementing or reviewing custom toggles, switches, or accordions, ensure `role`, `aria-checked`, `aria-expanded`, and `aria-controls` are explicitly managed. Always apply `aria-hidden="true"` to decorative icons within buttons and ensure icon-only buttons have an `aria-label`.
