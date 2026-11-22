# 13: Sidebar + Chart with registry CSS variables

Spec: docs/specs/v3.1-token-refactor.md · Vocabulary: GLOSSARY.md

**What to build:** Sidebar and Chart move to the new system, and their component-specific CSS variables (sidebar-*, chart-1…5, light and dark) live with the components rather than in the theme stylesheet. A registry item can now carry CSS variables, and `tailgrids add sidebar` / `tailgrids add chart` write them into the consumer's stylesheet. Their docs pages show the variable block for copy-paste.

**Blocked by:** 05

**Status:** ready-for-agent

- [ ] Sidebar and Chart reworked per the approved mapping and matching Figma in light and dark mode
- [ ] Registry item format supports CSS variables for `:root` and `.dark`
- [ ] `add` writes them into the consumer's stylesheet idempotently (re-running doesn't duplicate)
- [ ] Docs pages show the variable block
- [ ] Codemod rules and fixtures for both components pass
- [ ] Fallback if registry support proves too costly: docs-only, with the decision recorded in the ticket
