# 06: Batch — actions and display

Spec: docs/specs/v3.1-token-refactor.md · Vocabulary: GLOSSARY.md

**What to build:** Move these core components to the new system, following the pattern set by the Button tracer bullet: badge, link, social-button, button-group, avatar, alert, spinner, skeleton, separator, progress, aspect-ratio.

For each component: rework to its shadcn React Aria counterpart's structure and API per the approved mapping (or the same conventions if it has none, keeping its features); style only through semantic tokens, tints and the palette; update its docs page and previews; add its codemod rules and test fixtures.

**Blocked by:** 05

**Status:** done

- [ ] Each component matches its Figma page in light and dark mode
- [x] No component in this batch uses old tokens; contract check passes
- [x] `migrate` fixture tests cover every mapping row for these components and pass
- [x] Docs pages and previews use the new API
- [x] Any deviation from the approved mapping is written back into the mapping table

**Figma check (not ticked):** only a visual spot check of the Badges and Alerts pages (light mode; the pages have no dark variant) was done, with no rendered side-by-side in light and dark. Note that the Badges page shows the decorative colours dropped by D10. Needs a manual pass.

**Notes:** `list` was already moved by ticket 12 and is not part of this batch. `spinner` is not codemod-ready (multi-file copy); see the mapping.
