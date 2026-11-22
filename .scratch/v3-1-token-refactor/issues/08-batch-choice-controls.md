# 08: Batch — choice controls

Spec: docs/specs/v3.1-token-refactor.md · Vocabulary: GLOSSARY.md

**What to build:** Move these core components to the new system, following the pattern set by the Button tracer bullet: checkbox, radio-input, toggle, slider, native-select, select, combobox.

For each component: rework to its shadcn React Aria counterpart's structure and API per the approved mapping (or the same conventions if it has none, keeping its features); style only through semantic tokens, tints and the palette; update its docs page and previews; add its codemod rules and test fixtures.

**Blocked by:** 05

**Status:** done

- [ ] Each component matches its Figma page in light and dark mode
  - Checked: Switch `variant="new"` against node 2499-31600 (sizes, padding, thumb, states; light variables only, the node has no dark mode). **Not checked:** checkbox, radio, slider, native-select, select, combobox. The Figma file exposes no library components for them and the issue gives no node ids; they need a manual pass.
- [x] No component in this batch uses old tokens; contract check passes
- [x] `migrate` fixture tests cover every mapping row for these components and pass
- [x] Docs pages and previews use the new API
- [x] Any deviation from the approved mapping is written back into the mapping table
