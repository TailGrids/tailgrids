# 05: Tracer bullet — Button end-to-end

Spec: docs/specs/v3.1-token-refactor.md · Vocabulary: GLOSSARY.md

**What to build:** Button fully on the new system, proving the whole path: component, docs, codemod, tests.

- Button reworked to the shadcn React Aria Button API (variant and size values per the approved mapping, `data-slot`, `cva`), styled only through semantic tokens, tints and focus-ring utilities, keeping the Tailgrids visual style.
- Button docs page and previews updated to the new API.
- First version of `tailgrids migrate`: AST-based, `--dry-run` prints a diff without writing, and a final report lists unresolved cases. Applies Button's token and prop mapping rows to a consumer project.

**Blocked by:** 01, 02, 04

**Status:** done (one Figma item partially checked, see notes)

- [ ] Button matches its Figma page in light and dark mode (checked via the Figma connection) — **light: checked visually** (rendered every variant/size against the Figma Buttons page); **dark: only checked at the variable level** (Figma variable values per mode), not rendered. A dark Figma render needs a variable-mode switch on a frame, which writes to the shared design file, so it was not done.
- [x] Button uses no old tokens; contract check passes
- [x] `migrate` rewrites a sample v3 project's copied Button and its call sites; output matches the saved "after" snapshot
- [x] Report lists exactly the expected unresolved cases
- [x] `--dry-run` leaves files untouched and prints the diff
- [x] Adding a new component's rules to the codemod is a matter of adding mapping rows + fixtures (documented for 06–13)

## Notes (ticket 05 implementation)

- **Figma (file mPWfHeGv0ufMWl7qtKu3u5, page "Buttons"):** D09 confirmed as hover on solid fills `/70` (Figma "Primary/Error/Success Accent" = colour at 70%, same in light and dark), tinted outline hover `/30`, tinted text and hover border `/70`, link hover `/70`, focus `ring-4` at 20%. Written back to `mapping.json` (decision D09 `confirmed`, rows `button-*-hover-background`, `button-*-outline-*`, `primary-600`) and the spec.
- **Known differences from Figma, by decision:** disabled uses `opacity-50` (D15) instead of Figma's grey "Disable" fill; the neutral focus ring uses `ring-border` (spec) where Figma uses gray-400 at 14%.
- **Not in Figma:** secondary, ghost and link Button states (no frames), so those use the closest semantic tokens.
- **Sizes follow Figma:** lg is `py-3` (48px; v3 rendered 44px), and the icon–text gap is 8px (v3 had 12px).
- **Codemod:** `packages/cli/src/migrate/` (README there documents adding a component: a `codemod` block + token rows + fixtures, no code). Dogfooded on the docs app and registry: every Button call site in `apps/docs` was migrated by `migrate`; the 16 unresolved cases (dynamic props and spreads in carousel, input-group, dialog, social-button, sidebar previews) were fixed by hand.
- **Wrapper call sites (`SocialButton`, `InputGroupButton`):** these inherit Button props but import from their own module, so the Button rules don't reach them. Their tickets (06, 07) add their own rules.
- **Sandboxes:** a dry-run on both sandboxes replaced the pristine Button and rewrote its call sites. The Vite sandbox's Button had been reformatted by Prettier, which is why the pristine check now hashes the token stream and keeps the file's quote style.
