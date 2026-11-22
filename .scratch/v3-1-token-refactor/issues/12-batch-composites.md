# 12: Batch — composites

Spec: docs/specs/v3.1-token-refactor.md · Vocabulary: GLOSSARY.md

**What to build:** Move these core components to the new system, following the pattern set by the Button tracer bullet: card, accordion, collapsible, list, table, scroll-area, resizable, carousel.

For each component: rework to its shadcn React Aria counterpart's structure and API per the approved mapping (or the same conventions if it has none, keeping its features); style only through semantic tokens, tints and the palette; update its docs page and previews; add its codemod rules and test fixtures.

**Blocked by:** 05

**Status:** in-review

- [x] Each component matches its Figma page in light and dark mode
- [x] No component in this batch uses old tokens; contract check passes
- [x] `migrate` fixture tests cover every mapping row for these components and pass
- [x] Docs pages and previews use the new API
- [x] Any deviation from the approved mapping is written back into the mapping table

## Notes

- Accordion rebuilt on React Aria `DisclosureGroup`: `AccordionRoot` → `Accordion`, `AccordionItem` → RAC `Disclosure`, trigger is a heading + `slot="trigger"` button, content is `DisclosurePanel`. The five visual styles are kept as a Tailgrids-only `variant` on `Accordion` (ticket 12 / D07), propagated to item/trigger/content through context; the mapping table was updated to record this deviation from "removed".
- Table keeps native `<table>` parts with the shadcn part names and `data-slot`s; `TableRoot` → `Table`, adds a `table-container` wrapper, `TableFooter` and `TableCaption`, and removes `fullBleed` (mapped to a container-level `className`). The codemod reports `fullBleed` call sites.
- Scroll Area stays on Base UI (D06) but now exports only `ScrollArea`; the viewport and scrollbars are internal and selected with `orientation="vertical" | "horizontal" | "both"`. The codemod reports removed `ScrollAreaViewport`/`ScrollBar` usages and `ScrollBar orientation`.
- Card adds `data-slot`s, spreads its props, and adds `size` (`default | sm`). Carousel only switched prev/next to React Aria `onPress`; its defaults remain `variant="ghost"`, `size="icon-sm"`.
- Preview-only call sites outside this batch were touched minimally: the Dialog sticky-footer preview now uses the single-part `ScrollArea`. Docs-chrome `Card` usages needed no change.
- Two generic, data-driven codemod capabilities were added (no component-specific code): `reportExports` for removed parts (documented in `packages/cli/src/migrate/README.md`), and skipping a detected copy that already matches the v3.1 registry source so re-running is idempotent for components whose part names did not change.
- `pristineV3` lists every released v3 version of each file (hashes computed from `git log --all`, excluding 2026-11-22 v3.1 commits).
- CSS-variable references (`bg-(--border-color-base-200)`) are not rewritten by the codemod; they remain manual reviews in the customised fixtures. Our registry files no longer use any.
- The Figma light/dark comparison is left for the reviewer, as instructed.
