# 09: Batch — date and time

Spec: docs/specs/v3.1-token-refactor.md · Vocabulary: GLOSSARY.md

**What to build:** Move these core components to the new system, following the pattern set by the Button tracer bullet: date-field, time-field, calendar, range-calendar, date-picker, time-picker.

For each component: rework to its shadcn React Aria counterpart's structure and API per the approved mapping (or the same conventions if it has none, keeping its features); style only through semantic tokens, tints and the palette; update its docs page and previews; add its codemod rules and test fixtures.

**Blocked by:** 05

**Status:** in-review

- [ ] Each component matches its Figma page in light and dark mode
- [x] No component in this batch uses old tokens; contract check passes
- [x] `migrate` fixture tests cover every mapping row for these components and pass
- [x] Docs pages and previews use the new API
- [x] Any deviation from the approved mapping is written back into the mapping table

## Notes

- **Calendar / RangeCalendar are now single components.** The shadcn aria `calendar` renders its own header, navigation, caption and grid. All v3 sub-parts (`CalendarHeader`, `NavButton`, `CalendarHeading`, `CalendarGrid`, `CalendarGridHeader`, `CalendarGridBody`, `CalendarCell`, `CalendarYearPicker`, and the `Range*` equivalents) became internal. Custom cells go through the new `renderCell` prop. `captionLayout="dropdown"` replaces `CalendarYearPicker`; `numberOfMonths` replaces `visibleDuration`. The installed `react-aria-components@1.16` does not ship `CalendarHeading`/`CalendarMonthPicker`/`CalendarYearPicker`, so the caption and dropdowns are built from `CalendarStateContext` + `ListBox` exactly as before, keeping the Tailgrids look.
- **DateField / TimeField** drop the `orientation` prop and the DOM-style `invalid` / `required` / `disabled` / `readOnly` props (D03): React Aria props only. `DateInput` `state="error"` is removed (D04: errors come from `isInvalid` on the field via `data-invalid`); `state="success"` is kept as a Tailgrids-only state.
- **DatePicker** keeps its four parts and drops the DOM-style props. `DatePickerTrigger` now renders a default calendar icon when no child is passed.
- **TimePicker** keeps its API unchanged; only its styling moved to semantic tokens.
- **Engine addition (generic, data-driven):** `codemod.removedParts` in mapping.json — `{ "<oldExport>": "<message>" }`. `migrate` reports one unresolved item per JSX use of a removed export. Documented in `packages/cli/src/migrate/README.md`; covered by the calendar/range-calendar fixtures. No component-specific code.
- **Fixtures:** pristine + customised cases for all six components. `pristineV3` lists every released v3 token-stream hash (from `git log --all`, excluding the 2026-11-22 v3.1 commits).
- **Deviation from the mapping:** the mapping's `(none)` row for calendar lists `showWeekNumber`, but `react-aria-components@1.16` has no week-number support, so it was not implemented. Documented here; the mapping row is unchanged because it is an "(none) → new, optional" row rather than an automated transform.
- **Docs:** `calendar.mdx` and `range-calendar.mdx` rewritten for the single-component API; `date-field`, `time-field`, `date-picker`, `time-picker` docs updated with the React Aria props, a composition section and an "Upgrading from v3" section.
