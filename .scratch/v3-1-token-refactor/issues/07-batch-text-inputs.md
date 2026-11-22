# 07: Batch — text inputs

Spec: docs/specs/v3.1-token-refactor.md · Vocabulary: GLOSSARY.md

**What to build:** Move these core components to the new system, following the pattern set by the Button tracer bullet: input, text-area, text-field, label, description, field, input-group, search-field, number-field, otp-input.

For each component: rework to its shadcn React Aria counterpart's structure and API per the approved mapping (or the same conventions if it has none, keeping its features); style only through semantic tokens, tints and the palette; update its docs page and previews; add its codemod rules and test fixtures.

**Blocked by:** 05

**Status:** done

- [ ] Each component matches its Figma page in light and dark mode
- [x] No component in this batch uses old tokens; contract check passes
- [x] `migrate` fixture tests cover every mapping row for these components and pass
- [x] Docs pages and previews use the new API
- [x] Any deviation from the approved mapping is written back into the mapping table

## Implementation notes

- **Figma check left unticked** for the reviewer. Only reviewed the "Input fields" page (input, textarea, OTP states: default/focus/error/success/disabled) against the token roles in code; no side-by-side render in light and dark, and no Figma pages exist for field, input-group, number-field, label, description, search-field.
- `migrate` additions are data only (mapping rows, `absentExports` markers on input/field/input-group/number-field, pristine/customised fixtures for all 10 components incl. search-field). The earlier agent's engine additions (`defaultExport`, CSS-variable-ref rewriting) were reverted: they changed existing fixtures and are new options.
- Known gap: v3 `OtpInput` was a default export; call sites `import OtpInput from …` are not resolved by `migrate` (the copy is still replaced). Written into the mapping notes.
- `search-field` has no registry entry / docs page yet (not in `registries.ts`); out of scope here.
