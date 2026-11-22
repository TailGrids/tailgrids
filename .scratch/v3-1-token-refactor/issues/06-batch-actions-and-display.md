# 06: Batch — actions and display

Spec: docs/specs/v3.1-token-refactor.md · Vocabulary: GLOSSARY.md

**What to build:** Move these core components to the new system, following the pattern set by the Button tracer bullet: badge, link, social-button, button-group, avatar, alert, spinner, skeleton, separator, progress, aspect-ratio.

For each component: rework to its shadcn React Aria counterpart's structure and API per the approved mapping (or the same conventions if it has none, keeping its features); style only through semantic tokens, tints and the palette; update its docs page and previews; add its codemod rules and test fixtures.

**Blocked by:** 05

**Status:** ready-for-agent

- [ ] Each component matches its Figma page in light and dark mode
- [ ] No component in this batch uses old tokens; contract check passes
- [ ] `migrate` fixture tests cover every mapping row for these components and pass
- [ ] Docs pages and previews use the new API
- [ ] Any deviation from the approved mapping is written back into the mapping table
