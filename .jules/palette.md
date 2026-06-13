
## 2025-02-27 - Form Component Accessibility
**Learning:** Custom UI components (switches, accordions, icon buttons) in the bot management forms lack native accessibility attributes, causing issues for screen readers.
**Action:** Always add `role="switch"`, `aria-checked`, and `aria-label` to custom toggles. Use `aria-expanded` and `aria-controls` for accordions, and `aria-label`/`title` on icon-only buttons with `aria-hidden="true"` on the SVG icons.
