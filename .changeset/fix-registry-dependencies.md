---
"@tailgrids/cli": patch
---

Fixed registry metadata for v3.0 and v3.1 components: added missing dependencies (e.g. `react-aria-components`, `class-variance-authority`, `framer-motion`, `react-stately`), removed ones the components don't import, and added missing `requires` (sheet → button, dialog → description). `add` now installs everything each component needs.
