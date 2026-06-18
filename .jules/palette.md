## 2024-05-24 - Custom Toggle Switches Accessibility
**Learning:** Custom UI toggle buttons built with generic `<button>` tags without specific ARIA roles are interpreted by screen readers simply as generic buttons, making it impossible to determine if the setting is on or off.
**Action:** Always apply `role="switch"`, `aria-checked={boolean}`, and a descriptive `aria-label` to custom toggle switch implementations.
