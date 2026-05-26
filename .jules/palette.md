## 2024-05-18 - Missing Accessibility Attributes on Interactive Elements
**Learning:** Collapsible sections like "Advanced Settings" and switch toggles like "Web Search" lack proper ARIA attributes (`aria-expanded`, `aria-controls`, `role="switch"`, `aria-checked`, `aria-label`). Icon-only remove buttons (e.g. removing URLs/Files) lack `aria-label`s.
**Action:** Always add appropriate ARIA attributes for components that expand/collapse content or function as toggles. Give icon-only buttons descriptive `aria-label`s.
