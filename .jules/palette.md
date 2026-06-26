## 2025-02-28 - Dynamic ARIA states for collapsible panels and switches
**Learning:** Users with screen readers struggle with interactive elements like custom toggle switches and collapsible panels if their semantic states aren't programmatically exposed.
**Action:** Always add `aria-expanded` and `aria-controls` to collapsible toggles, and use `role="switch"` with `aria-checked` on custom toggle UI components to properly announce state changes.
