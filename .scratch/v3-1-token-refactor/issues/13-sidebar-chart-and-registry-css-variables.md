# 13: Sidebar + Chart with registry CSS variables

Spec: docs/specs/v3.1-token-refactor.md · Vocabulary: GLOSSARY.md

**What to build:** Sidebar and Chart move to the new system, and their component-specific CSS variables (sidebar-*, chart-1…5, light and dark) live with the components rather than in the theme stylesheet. A registry item can now carry CSS variables, and `tailgrids add sidebar` / `tailgrids add chart` write them into the consumer's stylesheet. Their docs pages show the variable block for copy-paste.

**Blocked by:** 05

**Status:** done

- [ ] Sidebar and Chart reworked per the approved mapping and matching Figma in light and dark mode
- [x] Registry item format supports CSS variables for `:root` and `.dark`
- [x] `add` writes them into the consumer's stylesheet idempotently (re-running doesn't duplicate)
- [x] Docs pages show the variable block
- [x] Codemod rules and fixtures for both components pass
- [x] Fallback if registry support proves too costly: docs-only, with the decision recorded in the ticket

## Notes

- Registry support was not too costly, so the docs-only fallback was not used (criterion 6 is moot). Registry items gain an optional `cssVars` (`theme` → `@theme inline`, `light` → `:root`, `dark` → `.dark`, shadcn shape) in `packages/cli/src/types/registry.ts`; `build-registries.ts` emits it into `registries.json` / `apps/docs/public/r/registry.json`.
- `add` writes them through `src/utils/css-vars.ts` into the project's main stylesheet (same lookup as `init`, falling back to `tailgrids.css`), replacing existing declarations in place, so re-running is a no-op. `tests/add.test.ts` covers chart, sidebar, idempotency and a component without variables.
- The token contract check now compiles the registry `cssVars` together with the theme, so `bg-sidebar` / `text-chart-1` resolve; the stale `sidebar.tsx hover:text-title-100` baseline entry is gone.
- Sidebar was rebuilt on React Aria (own `Modal` for mobile, `TooltipTrigger`), adding `SidebarInset`, `SidebarRail`, `SidebarInput`, `SidebarSeparator`, `SidebarMenuAction/Badge/Skeleton`, `SidebarGroupAction`, `useSidebar`. `SidebarTrigger onClick` → `onPress` (mapping row + codemod report). Chart gains `config` / `ChartStyle`; `indicator="square"` is reported by the codemod.
- Codemod: mapping rows + fixtures only (no new code under `src/migrate`). `detect.absentExports` (`SidebarInset`, `ChartStyle`) keeps already-migrated copies from being re-detected. **Caveat:** `migrate` does not write the sidebar/chart CSS variables into a consumer stylesheet (that would need new migrate code); consumers run `tailgrids add sidebar|chart --overwrite` or copy the block from the docs page.
- `v3.1` was merged in. Sidebar conflict resolved in favour of the rebuilt sidebar (it no longer uses `Sheet`/`Tooltip` from ticket 10).
- **Figma light/dark comparison not done** (no Figma file/node for these pages was available to this agent): the first criterion's Figma part is left for the reviewer, so that box stays unticked.
