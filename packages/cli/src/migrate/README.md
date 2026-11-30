# `tailgrids migrate`

Codemod that upgrades a project from the v3 token contract and component APIs
to v3.1. Everything it does is driven by
[`docs/specs/v3.1-mapping/mapping.json`](../../../../docs/specs/v3.1-mapping/mapping.json);
nearly all of it is data. The one component-specific piece of code is
`multi-file.ts`: copies that are several files in one folder (the spinner set
and `combobox/`) are detected as one copy by an anchor file, with the sha256 of
every released v3.0 and v3.1 file, so `migrate` can say which owned files differ
from v3.0 without downloading anything.

## Public seam

```ts
import { migrate } from "./src/migrate/index.ts";

const result = await migrate({ cwd, dryRun, answers: { css, compat } });
```

`MigrateResult`:

| field | meaning |
| --- | --- |
| `plan` | what was found, before any change (below); identical for dry and non-dry runs |
| `changedFiles` | relative, sorted paths of every file the run changed (including replaced copies) |
| `diff` | unified diff (`a/` + `b/` paths) of all changes, always computed |
| `report.replaced` | relative paths of pristine component copies replaced wholesale |
| `report.renamed` | `{ from, to }[]` renamed components (Toggle → Switch): the old copy and the v3.1 file call sites now import |
| `report.review` | `{ file, line, message, label }[]` needing a visual check; `label` is `decide` |
| `report.unresolved` | `{ file, line, message, label }[]` the codemod could not resolve; `label` is `fix` |
| `css` | `CssOutcome` of theme replacement / Compatibility stylesheet (below) |
| `moved` | `{ from, to }[]` files moved out of `core/` (sorted by `from`) |
| `output` | legacy plain-text report (`Changed files`, `Replaced with v3.1 source`, `Needs visual review`, `Unresolved cases (N)`) |

Label totals come from one helper, `countLabels(result)`: `fix` is every
`report.unresolved` item, `decide` is every `report.review` item **plus every
project token** (project tokens carry `label: "decide"`). The summary's "Needs
attention", "Next steps" and `Labels` lines, the report's `Items:` line and the
dry run all use it, so they always agree. The report's `Unresolved (N)` and
`Needs visual review (N)` section titles count only the items listed under them.

`answers` (both default `false`): `css` replaces the v3.0 Tailgrids theme with
the v3.1 **Theme stylesheet**, `compat` adds the **Compatibility stylesheet**.
`changedFiles` and `diff` include the stylesheets these change or write.

`dryRun: true` computes everything but writes nothing (no stylesheets, backups
or config). The command no longer prints `output`; the runner below renders its
own summary and report.

## Command runner (`runner.ts`)

`tailgrids migrate [dir] [--yes] [--css|--no-css] [--compat|--no-compat]
[--verbose] [--dry-run]` is commander wiring around one call:

```ts
import { runMigrate } from "./src/migrate/runner.ts";

const exitCode: number = await runMigrate({
  cwd,
  flags,      // { yes?, css?, compat?, verbose?, dryRun? }
  prompter,   // { confirm({ message, default }), select({ message, choices, default }) }
  out,        // { write(chunk) }
  isTTY,      // stdin is a terminal: questions may be asked
  spinner,    // optional: animate steps with ora (real terminal); else one line per finished step
  hooks       // optional: MigrateRunnerHooks (agent hand-off)
});
```

Flow: start confirm → `migrate({ dryRun: true })` (✔ Scanned project) →
plan → theme question → compatibility question (default
`plan.recommendCompat`) → `hooks.ask` → final confirm → `migrate({ answers })`
→ step lines (Components, Renames, Tokens, Imports & moves, Theme,
Compatibility, Config) → `tailgrids-migrate-report.md` → summary → `hooks.afterSummary`.

* The theme questions are skipped (answers `false`) when there is no main
  stylesheet. One helper, `resolveAnswers`, produces the answers for the dry
  run and the real run alike. Compatibility is only asked (and only defaults to
  `recommendCompat`) when the theme is replaced: with `--no-css` or a "No" to
  the theme question it is `false`, since the compat file imports after
  `tailgrids.css`. `--compat` together with `--no-css` fails early (exit 1,
  `InvalidFlags`), before anything is asked or written.
* Already migrated: when `tailgrids.config.json` says `registryVersion` "3.1"
  and no `components/tailgrids/core/` folder is left (`isAlreadyMigrated`), the
  run prints "Already on v3.1", exits 0 and touches nothing (no scan, no
  report overwrite), with or without `--dry-run`.
* An answer comes from its flag, else `--yes` (recommended default), else the
  prompter; without a TTY a missing answer is a `MissingAnswer` naming the flag
  → exit 1. Start/final confirms are `--yes`.
* Cancelling (prompter throws `PromptCancelled` or inquirer's
  `ExitPromptError`) or "No" at a confirm → exit 0, nothing written.
* A thrown error → `✖ <step>` + message, exit 1.
* The summary shows component groups, then "Needs attention" (every item when
  ≤ 12 or `--verbose`; otherwise the files with the most items, counts only),
  "Project tokens left unchanged" (top 8) and "Next steps". No diff unless
  `--verbose`. `renderReport(result, answers)` builds the report (plan,
  answers, changed/moved files, backups, replaced, renamed, unresolved, review,
  project tokens table, a link to the hand-off folder's `AGENT.md`, diff).
* `--dry-run`: no prompts; answers from flags or defaults; plan, answers and
  summary; nothing written (no report).

Hooks (`MigrateRunnerHooks`):

* `ask(ctx)`: extra questions before the final confirm. `ctx` has `plan`,
  `answers`, `flags`, and `confirm` / `select` taking a
  `Question` (`{ message, flag, value?, default }`) that follow the same
  flag → `--yes` → prompt / non-TTY rules. Nothing is written yet.
  It may return `{ agent: string | null }`; a chosen agent turns the summary's
  "Or let your coding agent finish it" line into "Starting <agent> to finish it
  (it follows tailgrids-migrate/AGENT.md)".
* `afterSummary(ctx)`: last, non-dry only; `ctx` has `result`, `answers`,
  `reportPath`, `out`, `isTTY`. Its errors are printed, the exit code stays 0.

### Agent hand-off (`agent.ts`)

`createAgentHooks({ detect?, launch? })` implements both hooks (wired in
`commands/migrate.ts`). Fixed table `AGENTS`, detected by executable on the
`PATH`: `claude [prompt]`, `codex [prompt]`, `gemini -i <prompt>`,
`cursor-agent [prompt]` (interactive session, initial prompt).

* Asked (select: detected agents + "No", default No) only when an agent is
  detected and `plan.hasFollowUp`. `--agent <name>` answers it (error if unknown
  or not on the `PATH`, before any change); `--no-agent` skips it; `--yes`
  picks "No". Never runs on `--dry-run`.
* Launch after the summary: `spawn(command, args, { cwd, stdio: "inherit" })`,
  skipped with a note without a TTY. The migrate exit code ignores the agent's.
* Prompt (`agentPrompt()`): the one line "Read `tailgrids-migrate/AGENT.md` and
  follow it." There is no embedded agent prompt in the report or the tickets;
  they point at `AGENT.md`.

### Hand-off folder (`handoff.ts`, `handoff-paths.ts`)

`writeHandoff` writes `tailgrids-migrate/` after the report on every real run
with `plan.hasFollowUp` (an existing folder is replaced; nothing on
`--dry-run`). The names (`HANDOFF_DIR`, the ticket prefixes) live in
`handoff-paths.ts` and nowhere else.

```
tailgrids-migrate/
  AGENT.md          project facts, rules, the three waves, the done check (<= 5 KB)
  progress.md       checklist the agent ticks
  tickets/wave1-<component>.md      one per customised copy kept (wave1.ts)
  tickets/wave-2-NN-<directory>.md  call sites and review items, grouped by directory (wave2.ts)
  tickets/wave-3-wrap-up.md         Removed components, project tokens, done check (wave3.ts)
  reference/<component>/v3.0.tsx.txt, v3.1.tsx.txt
  reference/<component>/v3.0/<file>.txt, v3.1/<file>.txt   (multi-file copies)
```

* Reference files end in `.txt` on purpose, so the project's `tsc`, linter and
  bundler skip them. They are the real v3.0 and v3.1 sources, read from the
  registry when the folder is written (a failed download is noted in the
  ticket, not thrown).
* Multi-file copies (`PlannedComponent.files` / `differs`, `multi-file.ts`) get
  one wave-1 ticket that owns every file of the copy and lists which of them
  differ from v3.0.
* A file is owned by exactly one ticket. Wave 2 leaves out the wave-1 copies'
  files and the Removed components' files.
* `AGENT.md` and the wave-3 ticket use `project-facts.ts`: the package manager
  from the lockfile (bun, pnpm, yarn, npm), the framework (Next.js, Vite or
  other) from `package.json`, the project's own `build` script if it has one,
  and the Tailgrids CLI in the form that ran `migrate` (`npm_config_user_agent`,
  e.g. `bunx @tailgrids/cli migrate --dry-run`, never `@latest`).

Tests: `tests/migrate-agent.test.ts`, `tests/migrate-runner.test.ts` (scripted prompter, fake stream, ANSI
stripped).

### `plan` (`MigratePlan`)

The command runner builds its plan from a `dryRun` call and reads its flags
before asking anything.

```ts
interface MigratePlan {
  components: {
    pristine: { component: string; file: string }[];    // replaced with the v3.1 source
    // kept, token-rewritten, reported. Multi-file copies also have
    // `files` (every owned file) and `differs` (names that differ from v3.0).
    customised: { component: string; file: string; files?: string[]; differs?: string[] }[];
    renamed: { component: string; file: string; to: string; pristine: boolean }[]; // Toggle → Switch
    removed: { component: string; file: string }[];     // Modal, Overlay: report only
  };
  mainStylesheet: string | null;                // same as css.mainStylesheet
  projectTokens: { name: string; uses: number; label: "decide" }[];
  recommendCompat: boolean;
  hasFollowUp: boolean;
}
```

* `component` is `components[].name` in the mapping; `file` is where the copy
  was **found** (before the `core/` move), `to` the v3.1 file it becomes or
  sits next to. Each copy is in exactly one group, each group sorted by file.
* `recommendCompat`: a customised, removed or customised-renamed copy, or any
  unresolved item. The compatibility question defaults to "Yes" when it is set.
* `hasFollowUp`: `recommendCompat`, or any review item or project token. The
  agent question is only asked when it is set.
* `projectTokens` (`project-tokens.ts`): every custom property declared in a
  scanned stylesheet (not `tailgrids.css` / `tailgrids-v3.0-compat.css`, not
  `--tw-*`) whose name is in neither the v3.0 set (`getThemeTokenNames()`) nor
  the v3.1 Theme stylesheet (`getThemeTemplatePath()`, both forms). `name` drops
  `--` and a `color-` namespace, so `--text-primary` and
  `--color-text-primary` are one token `text-primary`. `uses` counts, over
  the original content of every scanned source and stylesheet (CSS comments
  ignored): utility classes generated by its `@theme` declarations (`--color-*`
  → the colour prefixes of `tokens.ts`, e.g. `text-text-primary`,
  `hover:fill-text-primary/80`, `@apply border-card-border`; `--shadow-*`,
  `--radius-*`, `--font-*`, `--text-*`, `--animate-*` → their utility) plus
  `var(--…)` references to any declared form. A declaration mapping the token
  onto itself (`--color-x: var(--x)`) is not a use. Sorted by uses, then name;
  unused tokens are listed with `0`. Project tokens are never rewritten.
  Fixtures: `tests/fixtures/migrate-plan/`, tested by `tests/migrate-plan.test.ts`.

## How a run works

1. Recursively discovers `.ts/.tsx/.js/.jsx` files under `cwd`, skipping
   `node_modules`, `dist`, `.next` and `.git`.
2. Parses each file with ts-morph and detects copies of **ready** components:
   basename equals `codemod.registryFile` and every `codemod.detect.exports`
   name is exported.
3. A detected copy that matches a `codemod.pristineV3` hash is replaced with the
   v3.1 source, downloaded with `readRegistryFile("3.1", "/<registryFile>")`
   (the CLI bundles no sources; tests and local runs point
   `TAILGRIDS_REGISTRY_V3_1` at `apps/docs/src/registry/ui`). A failed download
   aborts the run before anything is written. A
   customised copy is left structurally intact, token-rewritten, and reported
   as unresolved at line 1.
4. Imports that resolve to a detected copy get their call sites rewritten
   (`renameExports`, `elements`, `calls` + `propRules`), except when the copy
   is a *kept customised* v3.0-API copy (customised, not renamed, not
   removed): its call sites keep the v3.0 API, so nothing is renamed or
   rewritten there and each import v3.1 would have changed is reported as
   unresolved ("comes from your customised X copy ... call sites were not
   rewritten"). A customised Toggle is not kept in that sense: Switch is
   installed, so its call sites are repointed and rewritten. An alias import
   (`Button as B`) is handled by matching the local binding. Imports that do
   not resolve to a copy (e.g. shadcn `@/components/ui/button`) are untouched.
5. String literals, no-substitution templates and template text in every scanned
   file are token-rewritten.
   `.css` files (same skipped dirs) are token-rewritten too, by `css.ts`; see
   [User stylesheets](#user-stylesheets).
6. Every file under `components/tailgrids/core/` (also `src/…`, and subfolders
   such as `combobox/`) moves up to `components/tailgrids/`, including files the
   user changed. A target that already exists is not overwritten: the source is
   reported as unresolved and stays in `core/`. `core/` is removed only when
   empty. Report paths (`changedFiles`, `replaced`, items) use the new location.
7. Imports are rewritten to match, in all scanned files: `…/tailgrids/core/<x>`
   becomes `…/tailgrids/<x>` (any alias), and relative specifiers are
   recomputed for moved importers and targets, including imports between moved
   files. `import()`/`require()` literals are covered too.
8. CSS steps (`theme.ts`, see below) run on the result of steps 1–7.
9. A non-dry run ends by setting `registryVersion: "3.1"` in
   `tailgrids.config.json`, also when unresolved items remain. `--dry-run`
   moves, rewrites and writes nothing (it lists `Moved files`).

## Theme replacement and Compatibility stylesheet (`theme.ts`)

`planCss({ cwd, answers, read })` plans, `applyCssPlan` writes; `migrate`
passes a `read` that sees its own unwritten edits.

* **Main stylesheet**: config `mainCssFile` if that file exists, else `init`'s
  detection (`getProjectInfo(cwd)`). None → `css.skipped` says so and nothing
  CSS-related is written. Neither answer → `skipped` = "not requested" (the
  main stylesheet is still reported).
* **Token-name set** (`getThemeTokenNames()`): `mapping.json` `themeTokens`,
  every custom property the v3.0 theme declared (taken from the v3.0 CLI
  templates `themes/default.css` + `dark.css`, 318 names, a superset of
  `tokens[].cssVar`), each in its `@theme` form (`--color-primary-500`) plus
  its raw form (`--primary-500`). Names without `--color-`
  (`--border-color-base-50`, `--shadow-xs`, `--font-sans`) have one form.
* **`css: true`**: declarations with those names are removed from the main
  stylesheet and from local stylesheets it `@import`s (one level; package
  imports such as `tw-animate-css` are skipped). Everything else is kept
  byte-for-byte. Inside a block, a comment heading a run of only-removed items
  goes too; a block left with no rules is removed (recursively, e.g.
  `@layer base { :root { … } }`); blank lines around removals are collapsed.
  A file left with no rules is listed in `css.emptied` and kept.
  `tailgrids.css` is written next to the main stylesheet and
  `@import "./tailgrids.css";` is added on the line after
  `@import "tailwindcss";` (or at the top). When the main stylesheet already
  imports Tailwind, the written copy drops its own `@import "tailwindcss";`
  (a second import emits preflight twice).
* **`compat: true`**: `tailgrids-v3.0-compat.css` is written next to the main
  stylesheet and imported after the theme import (else after Tailwind).
* **Backups**: every changed existing file (including a differing existing
  `tailgrids.css`) gets `<name>.bak` first; if that exists, `<name>.1.bak`,
  `<name>.2.bak`, … The backup is the file as it was on disk, before the CSS
  token rewrite (which runs first; the theme step builds on its output).
* Idempotent: an existing identical stylesheet or import is left alone.

`CssOutcome`: `{ mainStylesheet, skipped, changedFiles, backups, written,
emptied }` (relative, sorted; `skipped` is `null` when the steps ran).
Fixtures: `tests/fixtures/migrate-theme/<case>/{before,after}`, tested by
`tests/migrate-theme.test.ts` (generated `tailgrids.css` / compat files are
compared against the shipped templates, not snapshotted).

## Adding a component

Only add data and fixtures. Do not add code under `src/migrate`, unless the
copy is several files in one folder: then it also needs an entry in
`MULTI_FILE_SETS` (`multi-file.ts`).

### 1. `components[].codemod` in `mapping.json`

```jsonc
{
  "ready": true,                       // only ready components run
  "detect": { "exports": ["buttonStyles"], "absentExports": [] }, // all must be exported; none of absentExports may be
  "registryFile": "button.tsx",
  "pristineV3": ["<sha256 of the normalised pristine v3 file>"],
  "renameExports": { "buttonStyles": "buttonVariants" },
  "reportExports": { "ScrollBar": "`ScrollBar` was removed from ScrollArea" }, // removed parts: name -> report message
  "removed": null,                     // { "replaceWith": "dialog", "message": "..." } for a deleted component
  "elements": ["Button"],               // imported names that are JSX elements
  "calls": ["buttonStyles"],            // imported names whose first object arg is rewritten
  "propRules": [ /* see below */ ]
}
```

* `detect.absentExports`: names that must **not** be exported for the file to
  count as a v3 copy. Use it when the v3 export names survive the rework (e.g.
  `AlertDialog`, `Sheet`, `Toast`), naming a v3.1-only part (`AlertDialogTrigger`,
  `Toaster`, …) so an already-migrated copy is never detected (and replaced)
  again.
* `reportExports`: parts that were removed from a component that still ships
  (e.g. `DialogBody`, `SheetContent`, `PopoverArrow`, calendar sub-parts that
  became internal). A call site that imports
  one gets the message reported at each JSX usage (or at the import when the
  name is never used as an element). Kept separate from `removed` so the
  component itself is still replaced.
* `removed`: the component no longer ships (e.g. `modal`, `overlay`). A detected
  copy is never replaced — no `registryFile` source is needed — and both the
  copy and every import/call site are reported. Set `ready: true` with an empty
  `pristineV3` if the copy should only be reported.

* `renamed`: the component continues in v3.1 under another name (Toggle →
  Switch). Shape: `{ "component": "switch", "registryFile": "switch.tsx" }`;
  the call-site rename itself is `renameExports` (`Toggle` → `Switch`) plus
  `elements` / `propRules`, as for any component. A pristine copy is replaced by
  the v3.1 `registryFile` at the new name next to it (the old file is removed,
  listed in `report.replaced` and `report.renamed`). A customised copy is kept,
  token-rewritten and reported unresolved; the v3.1 file is installed next to
  it (`report.renamed`). Either way, imports of the old file (relative and
  `@/`/`~/` aliases) are repointed at the new name and call sites are
  rewritten. If the new file already exists it is not overwritten: the copy is
  kept, imports are repointed at the existing file and the copy is reported.
  Distinct from `removed`, which only reports.

* `pristineV3`: one hash per **released** v3 version of the component (every
  version whose call-site API the `propRules` describe), so unmodified copies
  from older CLI installs are replaced too. The hash is taken over the file's
  token stream, so formatter/linter-only differences don't count as a
  customisation: whitespace, comments, quote style, semicolons, trailing commas
  and inline `type` modifiers in import braces are ignored. List the released
  versions with `git log --all -- apps/docs/src/registry/core/<file>` and hash
  each (`git show <sha>:<path> > /tmp/x.tsx`). Compute a hash with:

  ```sh
  npx tsx -e "import fs from 'node:fs'; import {hashNormalised} from './src/migrate/normalise.ts'; console.log(hashNormalised(fs.readFileSync('path/to/pristine.tsx','utf8')))"
  ```

* `propRules`: evaluated sequentially, each rule seeing the result of the
  previous one. A rule has an optional `when` and a list of `do` ops.
  * `when` is a map of prop → condition; **all** must hold.
    * a literal (`"primary"`, `true`, `false`) or an array of literals (any-of)
    * `"$absent"` / `"$present"`
    * If a condition references a prop whose value is dynamic, the rule is
      skipped and one unresolved item per element/prop is emitted.
  * `do` ops:
    * `{ "rename": { "from": "disabled", "to": "isDisabled" } }` — keeps the
      value expression, applies to dynamic values too.
    * `{ "set": { "size": "icon" } }` — `set` is a **map of prop → value**
      (string → string literal / attribute, `true` → bare attribute / `true`).
    * `{ "remove": ["appearance"] }`
    * `{ "map": { "prop": "variant", "values": { "primary": "default" } } }` —
      static string values only; a dynamic value produces the dynamic
      unresolved item.
    * `{ "report": "message" }` — unresolved item at the referenced prop's
      line, attribute/property left in place.
    * `{ "toChildren": "label" }` — JSX only: moves the prop's value into the
      children of a self-closing element (`<Toggle label="Wi-Fi" />` →
      `<Toggle>Wi-Fi</Toggle>`, `label={x}` → `{x}`). It runs after every
      other rule of that element. An element that already has children is
      reported instead.
  * A JSX spread attribute adds an unresolved item listing the props the rules
  reference; explicit attributes are still rewritten.
  * Object-literal call arguments treat shorthand properties as dynamic.

### 2. Token rows (`tokens[]`)

For each row a class is split into variant chain (ignoring `:` inside `[...]`)
and base (leading `!`/`-` stripped), then matched against the utility prefixes
(`bg`, `text`, `border`, `border-t`…, `ring`, `ring-offset`, `fill`, `stroke`,
`from`, `via`, `to`, `divide`, `shadow`, `accent`, `caret`, `decoration`,
`placeholder`, `inset-ring`, longest first) + `-` + `old`, with an optional
`/N` or `/[…]` opacity suffix.

A row applies in file F when:

* F is a detected copy of a ready component `C` and `row.usedBy` includes `C`, or
* **every** component in `row.usedBy` is ready. This covers app code (pages,
  project components) too, palette-named rows included (`bg-primary-500` →
  `bg-primary`, `text-input-label-text` → `text-foreground`): every `old` is a
  v3.0 theme token that v3.1 no longer defines.

A row with `"outsideCopy": "manual"` (`primary-300`, `primary-400`,
`primary-600`) rewrites only inside a copy of a `usedBy` component; elsewhere
it reports `row.reason`, because its `to` encodes a component-specific role
(focus-ring tint, link hover) rather than a general colour.

Expansion:

* Template = `contextOverrides[file basename][prefix]` (or `["*"]`) →
  `byPrefix[prefix]` → `to`.
* `{p}` = prefix, `{v}` = variant chain without trailing `:`.
* A piece that already starts with the variant chain (or contains `{v}:`) is not
  re-prefixed; every other piece is prefixed, so
  `{p}-destructive/10 dark:{p}-destructive/15` under `hover:` becomes
  `hover:bg-destructive/10 hover:dark:bg-destructive/15`.
* `opacitySuffix: "carries"` moves a trailing `/N` onto the first emitted
  class. `"manual-if-present"` leaves the class untouched and reports it.
* `automation: "manual"` (or a `MANUAL` template) reports `row.reason` and does
  not rewrite; `"auto-review"` rewrites and adds a review item.
* Emitted classes are de-duplicated against the classes already in the same
  string, so several `disabled:*` rows collapse to one `disabled:opacity-50`.

### 3. Fixtures

Under `packages/cli/tests/fixtures/migrate/<component>/` (folder named like
`components[].name`), one folder per case:

```
<component>/<case>/before/                 # project tree handed to migrate
<component>/<case>/after/                  # expected resulting tree
<component>/<case>/expected-report.json    # { replaced, review[], unresolved[] }
```

`expected-report.json` entries are `{ "file", "line", "messageSubstring" }`,
sorted by file then line, and must list **exactly** what the report contains.

Cases are discovered from disk, so adding a component needs **no test code**.
For every case `tests/migrate.test.ts` copies `before` to a temp dir, runs
`migrate`, compares every file in `after` and the whole report, then runs
`migrate` on `after` and asserts nothing changes (idempotency).

Recommended cases per component (see `button/`):

* `pristine/` — an unmodified v3 copy (replaced wholesale with the v3.1
  registry source) plus call sites exercising every prop/value row, a
  same-named import from another library that must stay untouched, and the
  unresolved cases (dynamic values, spreads, manual props).
* `customised/` — the v3 copy with a local edit and every old token the
  component used; it is token-rewritten in place and flagged as customised.
  Its `page.tsx` call sites stay at the v3.0 API and are reported.
* anything component-specific (e.g. `button/reformatted/`: a copy only
  Prettier changed is still pristine).

Copy the `after` version of a replaced file from
`apps/docs/src/registry/ui/<registryFile>`; if the registry file changes
later, update the snapshot in the same commit.

### 4. Coverage test

`fixtures cover every mapping row of <component>` runs for every component with
`codemod.ready` and asserts, over all its cases' `before/` trees:

* the folder `fixtures/migrate/<component>/` exists,
* every `tokens[]` row whose `usedBy` includes the component appears in the
  fixture text,
* every value key of the component's `props[].values` (and every `manual` prop
  name) is exercised by the fixture text.

Keep fixtures derived from the mapping table; when a row changes, update the
fixture and `after` snapshot in the same commit.

## User stylesheets

`css.ts` (`rewriteCssTokens`) rewrites Tailgrids v3.0 token references in every
discovered `.css` file except `tailgrids.css` (Theme stylesheet) and
`tailgrids-v3.0-compat.css` (Compatibility stylesheet). Rows apply as in app
code (a stylesheet is never a component copy, so `outsideCopy: "manual"` rows
report). Items carry the line of the `@apply` / reference.

* `@apply <classes>`: the class list goes through the same `TokenRewriter` as
  JS/TS strings (variants, opacity, review/unresolved rules, de-duplication).
* `var(--color-<old>)`, `var(--border-color-<old>)`, `var(--<old>)`: rewritten
  when the row's `to` is a single colour (`{p}-primary`). `@theme` forms become
  `var(--color-primary)`, the raw form `var(--primary)`; a fallback argument is
  kept. Otherwise the exact name is looked up in `cssVariableRefs` (auto →
  its `var(...)` target, manual → reported; identity entries such as
  `--sidebar-border` are ignored). A row whose `to` is not a single colour
  (`{p}-primary/10 dark:…`, `hover:…`, `{v}:opacity-50`) or is manual is
  reported unresolved. `auto-review` rows add a review item.
* `theme(colors.<old>)` (dotted `colors.primary.500` too, optional quotes and
  `/ <alpha>`) and `theme(--color-<old>)`: same resolution, written back as
  `theme(colors.<new>)` / `theme(--color-<new>)`.
* Not touched: comments, and the whole declaration (name and value) of a
  custom property that is itself a v3.0 Tailgrids token (`--color-primary-500:
  …`; the same `getThemeTokenNames()` set theme replacement removes), which
  belongs to theme replacement. Project-defined properties are
  never renamed; only their values' Tailgrids references are rewritten
  (`--brand: var(--color-primary-500)` → `var(--color-primary)`).

Fixture: `tests/fixtures/migrate/css-tokens/user-css/`.

## Interpretations worth knowing

* `set` is a `{ prop: value }` record (the mapping schema), not
  `{ prop, value }`; multiple entries are applied in order.
* Token unresolved/review line numbers are the line of the containing string
  literal (not the individual class position).
* Context overrides are selected by the file's basename even when the file was
  not detected as a copy; rows still have to apply.
* The spread message lists props referenced by the component's rules, in
  first-reference order, joined with `/`.
* A replaced file is always listed in `changedFiles`; the diff is empty only if
  the registry source happens to be byte-identical.
