# 11: Batch — menus and navigation

Spec: docs/specs/v3.1-token-refactor.md · Vocabulary: GLOSSARY.md

**What to build:** Move these core components to the new system, following the pattern set by the Button tracer bullet: dropdown, context-menu, menubar, command, navigation-menu, breadcrumbs, pagination, tabs.

For each component: rework to its shadcn React Aria counterpart's structure and API per the approved mapping (or the same conventions if it has none, keeping its features); style only through semantic tokens, tints and the palette; update its docs page and previews; add its codemod rules and test fixtures.

**Blocked by:** 05

**Status:** done (Figma item partially checked, see notes)

- [ ] Each component matches its Figma page in light and dark mode — **partial**: Figma pages exist for Tabs, Dropdowns, Menubar, Navigation Menu, Pagination and Breadcrumbs (none for Command or Context Menu). Tabs and Dropdowns pages were viewed as screenshots (white popover surface, light-grey hovered item, rounded corners, tabs in default/line styles) and agree with the semantic-token choices; no rendered side-by-side comparison and no dark-mode render was done (it needs a variable-mode switch on a frame, which writes to the shared file). Token mapping itself follows the approved mapping.
- [x] No component in this batch uses old tokens; contract check passes
- [x] `migrate` fixture tests cover every mapping row for these components and pass
- [x] Docs pages and previews use the new API
- [x] Any deviation from the approved mapping is written back into the mapping table

## Notes

- Fixtures: `breadcrumbs`, `command`, `context-menu`, `dropdown`, `menubar`, `navigation-menu`, `pagination`, `tabs` (pristine + customised each); `after` trees and `expected-report.json` come from `tailgrids migrate` and were reviewed against the mapping rows. Structural rewrites (dropdown/context-menu root swap, menubar/context-menu selection parts, breadcrumbs `items`, tabs `icon`/`badge`) are reported, not rewritten.
- Mapping deviations are written back in `MAPPING.md` / `mapping.json` (dropdown content keeps `data-slot="dropdown-menu-content"`; menubar `MenubarMenu` needs `Menubar`; pagination keeps page-state convenience props; tabs `variant` accepted on `Tabs`).
- Known caveat: Tabs `orientation="horizontal"` keeps the v3 `direction="horizontal"` layout (list beside the panel), which is the opposite of React Aria's meaning of `orientation` for keyboard navigation.
