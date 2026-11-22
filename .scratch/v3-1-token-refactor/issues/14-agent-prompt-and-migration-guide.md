# 14: Agent prompt + migration guide

Spec: docs/specs/v3.1-token-refactor.md · Vocabulary: GLOSSARY.md

**What to build:** From the completed mapping table, generate (a) a self-contained agent prompt that resolves everything the codemod reports as unresolved, and (b) a migration guide on the docs site listing every token and prop change, the compatibility stylesheet for incremental upgrades, and the "re-add with `--overwrite`" path for unedited copies. `migrate`'s report points to the prompt.

**Blocked by:** 06, 07, 08, 09, 10, 11, 12, 13

**Status:** ready-for-agent

- [ ] Prompt and guide are generated from the mapping table, not hand-maintained
- [ ] Prompt contains the full mapping and handles every "manual" row
- [ ] Guide covers: running `migrate`, the compatibility stylesheet, re-adding with `--overwrite`, the `v3` branch for non-upgraders, and the foreground/title note for shadcn-ecosystem components
- [ ] `migrate` report links to the prompt
- [ ] Dry run: an agent using the prompt on a sample project's unresolved report completes the migration
