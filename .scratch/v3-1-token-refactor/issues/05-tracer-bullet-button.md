# 05: Tracer bullet — Button end-to-end

Spec: docs/specs/v3.1-token-refactor.md · Vocabulary: GLOSSARY.md

**What to build:** Button fully on the new system, proving the whole path: component, docs, codemod, tests.

- Button reworked to the shadcn React Aria Button API (variant and size values per the approved mapping, `data-slot`, `cva`), styled only through semantic tokens, tints and focus-ring utilities, keeping the Tailgrids visual style.
- Button docs page and previews updated to the new API.
- First version of `tailgrids migrate`: AST-based, `--dry-run` prints a diff without writing, and a final report lists unresolved cases. Applies Button's token and prop mapping rows to a consumer project.

**Blocked by:** 01, 02, 04

**Status:** ready-for-agent

- [ ] Button matches its Figma page in light and dark mode (checked via the Figma connection)
- [ ] Button uses no old tokens; contract check passes
- [ ] `migrate` rewrites a sample v3 project's copied Button and its call sites; output matches the saved "after" snapshot
- [ ] Report lists exactly the expected unresolved cases
- [ ] `--dry-run` leaves files untouched and prints the diff
- [ ] Adding a new component's rules to the codemod is a matter of adding mapping rows + fixtures (documented for 06–13)
