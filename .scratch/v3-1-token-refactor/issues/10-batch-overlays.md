# 10: Batch — overlays

Spec: docs/specs/v3.1-token-refactor.md · Vocabulary: GLOSSARY.md

**What to build:** Move these core components to the new system, following the pattern set by the Button tracer bullet: dialog, modal, alert-dialog, sheet, drawer, popover, tooltip, hover-card, overlay, toast.

For each component: rework to its shadcn React Aria counterpart's structure and API per the approved mapping (or the same conventions if it has none, keeping its features); style only through semantic tokens, tints and the palette; update its docs page and previews; add its codemod rules and test fixtures.

**Blocked by:** 05

**Status:** in-review

- [ ] Each component matches its Figma page in light and dark mode
- [x] No component in this batch uses old tokens; contract check passes
- [x] `migrate` fixture tests cover every mapping row for these components and pass
- [x] Docs pages and previews use the new API
- [x] Any deviation from the approved mapping is written back into the mapping table

## Notes

- **tooltip / hover-card / drawer / toast engines (D06).** Tooltip and Hover Card
  are now React Aria (`TooltipTrigger` root + `Tooltip` content, i.e. the same
  popup primitive), which inverts their structure: call sites are reported, not
  rewritten. Drawer keeps framer-motion for the drag/exit motion on top of RAC
  `Modal`/`ModalOverlay`. Toast stays built from raw elements (icons, avatar,
  button, cva) with a new `Toaster` wrapper around `sonner`; `sonner` is added to
  the docs app and to the component's registry dependencies.
- **modal / overlay are deleted (D17).** `Dialog`, `Sheet` and `AlertDialog` now
  compose RAC `DialogTrigger`/`ModalOverlay` themselves, so the `overlay` module
  (`OverlayWrapper`, `Backdrop`) and `Modal` were removed. Their registry files
  and docs page/previews are deleted; no shadcn counterpart ships for them.
- **Generic codemod capabilities (data-driven, no component code).**
  - `codemod.removed` — a component that no longer ships: its copies and import
    sites are reported instead of replaced, and no registry source is needed.
    `modal` (→ `dialog`) and `overlay` use this.
  - `codemod.detect.absentExports` — the export names of `AlertDialog`, `Sheet`
    and `Toast` survive the rework, so detection is keyed on a v3.1-only part
    being absent (`AlertDialogTrigger`, `Toaster`). Without it the migrated copy
    would be re-detected on the idempotency pass.
  - `codemod.reportExports` (already present on `v3.1` from ticket 12; this
    branch uses it and reports at each JSX usage, falling back to the import)
    covers removed parts of surviving components: `DialogBody`, `SheetContent`,
    `SheetBody`, `SheetOverlay`, `DrawerBody`, `PopoverArrow`, `TooltipContent`,
    `HoverCardContent`.
  - The spread-props report is now only emitted when the rules actually
    reference props (an empty rule set no longer reports every spread).
  Documented in `packages/cli/src/migrate/README.md`.
- **Deviations from the mapping, written back to `mapping.json`.**
  - `toast.ticket` set to `10` (the mapping said 12; the ticket file wins), and
    `Toast`/`AvatarToast` props are unchanged so the only codemod work is token
    rewriting.
  - `alert-dialog` `AlertDialogContent` is kept as an alias of `AlertDialog`
    (shadcn exports it); `AlertDialogMedia` added.
  - `drawer` keeps `side` on `DrawerContent`; `showHandle` → `showSwipeHandle`
    on `Drawer` (or `DrawerSwipeHandle`), and `DrawerPortal`/`DrawerOverlay`
    are exported (they wrap the motion overlay internally).
  - `popover`'s arrow stays rendered by `Popover` (Tailgrids look, D11) so the
    `PopoverArrow` export is removed rather than re-composed.
  - `dialog` has no `isDismissable` prop-rule: it passes it straight through
    (default `true`), so nothing needs reporting.
  - `tooltip` keeps `offset={8}` and the visible arrow (`OverlayArrow`) to
    preserve the Tailgrids popover look (D11); `hover-card` uses the same popup
    primitive with `delay=200`.
- **Old `--base-ui` / floating-ui dependencies.** `hover-card` moved to
  `react-aria-components`; `tooltip` dropped `@floating-ui/react`; `drawer`
  added `framer-motion` to its registry dependencies; `toast` added `sonner`.
  Updated `packages/cli/src/registries.ts` and rebuilt `registries.json` /
  `apps/docs/public/r/registry.json`.
- **Sidebar call sites.** `sidebar.tsx` (ticket 13) only received the call-site
  rewrite to the new `Sheet`/`Tooltip` APIs; its own tokens were left for its
  batch.
- **Fixtures.** Added `dialog`, `alert-dialog`, `sheet`, `drawer`, `popover`,
  `tooltip`, `hover-card`, `toast`, `modal` and `overlay` fixtures with
  `pristine` and `customised` cases. `pristineV3` hashes come from every
  released v3 version (`git log --all`, excluding the 2026-11-22 v3.1 work).
  Toast's fixture `before` is the last released v3 toast (`43fdb8c`), whose
  dismiss buttons still use `iconOnly`.
- **Figma check left unticked** for the reviewer, per the ticket instructions.
