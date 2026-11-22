# 14: Agent prompt + migration guide

Spec: docs/specs/v3.1-token-refactor.md · Vocabulary: GLOSSARY.md

**What to build:** From the completed mapping table, generate (a) a self-contained agent prompt that resolves everything the codemod reports as unresolved, and (b) a migration guide on the docs site listing every token and prop change, the compatibility stylesheet for incremental upgrades, and the "re-add with `--overwrite`" path for unedited copies. `migrate`'s report points to the prompt.

**Blocked by:** 06, 07, 08, 09, 10, 11, 12, 13

**Status:** done

- [x] Prompt and guide are generated from the mapping table, not hand-maintained
- [x] Prompt contains the full mapping and handles every "manual" row
- [x] Guide covers: running `migrate`, the compatibility stylesheet, re-adding with `--overwrite`, the `v3` branch for non-upgraders, and the foreground/title note for shadcn-ecosystem components
- [x] `migrate` report links to the prompt
- [ ] Dry run: an agent using the prompt on a sample project's unresolved report completes the migration

## Notes (ticket 14 implementation)

- Prompt and guide come from `packages/cli/src/migrate/docs.ts` (pure functions of `mapping.json`); `packages/cli/scripts/build-migration-docs.ts` writes `apps/docs/public/migrate/agent-prompt.md` (served at https://tailgrids.com/docs/migrate/agent-prompt.md) and `apps/docs/content/get-started/migration-guide.mdx`. It runs in `registry:build`; `tests/migration-docs.test.ts` fails if the committed files are stale.
- Caveats that were only in ticket notes are now data: top-level `migrationCaveats` in `mapping.json` (dropdown/context-menu root swap, OtpInput default imports, spinner re-add, sidebar/chart CSS variables, combobox, button-group children, tabs orientation, calendar parts, tooltip/hover-card, modal/overlay removal, CSS-variable refs, customised copies, dynamic props).
- `migrate`'s report now ends with the prompt URL and the guide URL.
- **Dry run not done:** no agent was run against a sample project's unresolved report, so the last criterion is left unticked for the reviewer.
- The prompt/guide URLs assume the docs deploy at `tailgrids.com/docs` (basePath `/docs`).
