# Mapping table — v3 → v3.1 (ticket 04)

> **Generated from [`mapping.json`](./mapping.json) by [`render.mjs`](./render.mjs). Do not edit by hand.**  
> Status: **approved** · Spec: [`v3.1-token-refactor.md`](../v3.1-token-refactor.md) · Vocabulary: [`GLOSSARY.md`](../../../GLOSSARY.md)  
> Reference: shadcn React Aria base — https://ui.shadcn.com/docs/changelog/2026-07-react-aria (registry: https://ui.shadcn.com/r/styles/aria-nova/<name>.json)

`mapping.json` is the single source for the codemod rules, the agent prompt, the migration guide and the codemod fixtures (tickets 05, 06–13, 14). This file is the human review copy.

## Summary

- **156** old tokens used by core components → 128 auto, 25 auto + review, 3 manual; plus 10 CSS-variable references and 6 non-colour theme dependencies.
- **64** core components → 47 with a shadcn React Aria counterpart, 17 Tailgrids-only (no aria counterpart).
- **18** decisions flagged for the maintainer (section 1).

### How to read

- `{p}`: the utility prefix of the matched class (bg, text, border, ring, fill, stroke, divide, …)
- `{v}`: the variant chain of the matched class (e.g. `disabled`, `data-disabled`, `peer-disabled`)
- Variants: Variant chains (`hover:`, `focus:`, `data-[x]:`, `[&>svg]:`) in front of an old class are re-emitted in front of EVERY class the `to` template produces; a `dark:` in the template is appended after them (`hover:dark:bg-…`).
- Opacity: `opacitySuffix: carries` rows keep a trailing `/N` (e.g. `bg-error-500/10`→`bg-destructive/10`). Rows whose `to` already contains an opacity or a `dark:` pair are `manual-if-present`: the codemod reports a trailing `/N` instead of rewriting.
- **auto**: Codemod rewrites with no review required.
- **auto + review**: Codemod rewrites and lists the site in the report for a visual check (value is a derivation, not a 1:1 Figma token).
- **manual**: Codemod only reports; the agent prompt resolves it.
- Context overrides: Keyed by the component file name (registry name) the class appears in; overrides `to` (whole class) per utility prefix; `*` = every utility. Copies in consumer projects are matched by file name.

## 1. Decisions for the maintainer

Each decision lists options, the original recommendation, and the maintainer's answer, which the table encodes.

| ID | Decision | Recommendation | Affects |
|---|---|---|---|
| D01 | Button variant model: solid vs tinted destructive/success, and the `appearance` prop | B (A plus soft variants) — keeps every v3 look reachable, uses shadcn names for everything shadcn has, extra names only for Tailgrids-only looks. | button, social-button, button-group |
| D02 | Button sizes and icon-only | A. | button, input-group, button-group |
| D03 | DOM-style wrapper props vs React Aria behavior props | A — matches shadcn aria source verbatim and story 19. | button, text-field, number-field, date-field, time-field, date-picker, calendar, range-calendar, field |
| D04 | Control validation state: `state` / `variant` default\|error\|success | A. | input, text-area, native-select, date-field |
| D05 | Checkbox / Radio / Toggle: native inputs → React Aria; Toggle→Switch naming | A. Event/prop changes (checked→isSelected, onChange signature, RadioGroup wrapper) are manual codemod rows. | checkbox, radio-input, toggle |
| D06 | Engine changes: Base UI / floating-ui / framer-motion → React Aria; components with no shadcn aria counterpart | A — least risk; flag the base-ui dependency question (aria base still pulls `@base-ui/react` for drawer). | avatar, context-menu, hover-card, menubar, navigation-menu, scroll-area, tooltip, drawer, toast |
| D07 | Custom-state components rebuilt on RAC (Tabs, Accordion, Progress, Link) | A. Accordion `variant` values need Figma check per style. | tabs, accordion, progress, link |
| D08 | Alert API and status colors | A. Border tint opacity (/30) is a guess from old tone-200 borders — verify per mode in Figma. | alert |
| D09 | Interactive-state derivations that have no Figma token (hover on solid fills, focus border, link hover) | A — closest to v3 pixels; confirm against Figma in ticket 05 and write the final values back here. | button, input, checkbox, link |
| D10 | Badge API and decorative colors | A. | badge |
| D11 | Tooltip look | A (spec: visual style stays Tailgrids/Figma) — confirm in Figma. | tooltip |
| D12 | Sidebar / chart variables and old tokens used by chart | A. | chart, sidebar |
| D13 | Tailgrids-only components and features: keep list | A. Please confirm the list. | link, social-button, list, number-field, date-field, date-picker, time-field, time-picker, menubar, navigation-menu, toast, spinner, slider, pagination, breadcrumbs, otp-input, combobox |
| D14 | Text color hierarchy: foreground vs muted-foreground vs title | A. | all |
| D15 | Disabled styling convention | A. | button, input, checkbox, toggle, select, date-field, combobox, native-select, text-area, otp-input |
| D16 | Button Group | A (call sites restructure, manual). | button-group |
| D17 | Overlay composition (Dialog / Sheet / Alert Dialog / Modal / Overlay / Popover) | A. | dialog, alert-dialog, sheet, modal, overlay, popover, drawer |
| D18 | Dropdown / context-menu naming inversion | A. | dropdown, context-menu |

### D01 — Button variant model: solid vs tinted destructive/success, and the `appearance` prop

**Context.** v3 Button has `variant primary|danger|success|ghost` × `appearance fill|outline`. shadcn aria has `variant default|outline|secondary|ghost|destructive|link` where `destructive` is a *tint* (`bg-destructive/10 text-destructive`). There is no `appearance` and no `success`.

- A: `variant` = default | destructive | success | outline | secondary | ghost | link. `destructive`/`success` are SOLID (keeps the Tailgrids look; `*-foreground` tokens exist for exactly this). Tinted+bordered danger/success outline looks are dropped.
- B: A, plus Tailgrids-only variants `destructive-soft` and `success-soft` for the tinted outline look (token rewrite `bg-destructive/10 dark:bg-destructive/15`).
- C: Follow shadcn literally: `destructive` = tint; solid red/green dropped (visual change from Tailgrids).

**Recommendation.** B (A plus soft variants) — keeps every v3 look reachable, uses shadcn names for everything shadcn has, extra names only for Tailgrids-only looks.

**Answer (maintainer).** `variant` = default | secondary | success | destructive | ghost | link. Separate `appearance` = default | outline; `outline` is a softer (tinted, bordered) version of every variant except ghost and link. No `*-soft` variant names.

**Encoded as.** primary/fill→default; primary/outline→outline; danger/fill→destructive; danger/outline→destructive-soft; success/fill→success; success/outline→success-soft; ghost→ghost; (secondary: no v3 equivalent, new).

### D02 — Button sizes and icon-only

**Context.** v3 sizes `xs|sm|md|lg` (heights ≈ 32/40/44/48px) + `iconOnly` boolean. shadcn: `default|xs|sm|lg|icon|icon-xs|icon-sm|icon-lg` with smaller (style-specific) heights.

- A (recommended): adopt shadcn names, keep Tailgrids pixel sizes: xs→xs, sm→sm, md→default, lg→lg; `iconOnly` + size → `icon`, `icon-xs`, `icon-sm`, `icon-lg`.
- B: keep `md` as an alias of `default`.

**Recommendation.** A.

**Answer (maintainer).** A

**Encoded as.** size md→default; iconOnly(true)+size X → size icon[-X] (md→icon).

### D03 — DOM-style wrapper props vs React Aria behavior props

**Context.** v3 wraps several RAC props in DOM-style ones: Button `disabled`/`pending`, TextField/NumberField/DateField/TimeField/DatePicker `invalid|required|disabled|readOnly`, Calendar `disabled|readonly`, FieldGroup `disabled|readOnly`. Spec story 19 and the glossary say RAC behavior props (`onPress`, `isDisabled`) must keep working; "wrapping RAC props in DOM-style ones" is out of scope for new work.

- A (recommended): revert to RAC names everywhere (`isDisabled`, `isPending`, `isInvalid`, `isRequired`, `isReadOnly`); codemod renames JSX attributes (auto).
- B: keep the v3 wrappers and also accept RAC names (larger surface, drift from shadcn).

**Recommendation.** A — matches shadcn aria source verbatim and story 19.

**Answer (maintainer).** A

**Encoded as.** disabled→isDisabled; pending→isPending; invalid→isInvalid; required→isRequired; readOnly/readonly→isReadOnly.

### D04 — Control validation state: `state` / `variant` default|error|success

**Context.** Input, TextArea, NativeSelect, DateField use a `state` (or `variant`) prop with `error|success`. shadcn drives error from `aria-invalid` / RAC `isInvalid` and has no success state.

- A (recommended): error via `isInvalid` (RAC) / `aria-invalid`; success kept as Tailgrids-only `data-state="success"` set by a `state="success"` prop.
- B: error via `isInvalid`; drop success (loses a Tailgrids-only capability — conflicts with story 20).
- C: keep `state` as is.

**Recommendation.** A.

**Answer (maintainer).** A, extended: `state="error"` → `isInvalid`; `state="success"` → `state="success"` (kept). Controls composed in a Field also read the state from field context when it is not passed directly.

**Encoded as.** state="error"→isInvalid (or aria-invalid on native); state="success"→state="success" (kept).

### D05 — Checkbox / Radio / Toggle: native inputs → React Aria; Toggle→Switch naming

**Context.** v3 Checkbox/RadioInput/Toggle are native `<input>` wrappers with DOM props (`checked`, `onChange(event)`). shadcn aria uses RAC `Checkbox`, `RadioGroup`+`RadioGroupItem`, `Switch`; shadcn `Toggle`/`ToggleGroup` are pressable buttons (different thing).

- A (recommended): adopt RAC components; rename `Toggle`→`Switch`; keep Tailgrids `size` (sm|md→sm|default); optionally add shadcn `Toggle`/`ToggleGroup` as new components later.
- B: keep native-input implementations, only restyle (smaller change, not shadcn-aligned, breaks story 17/19).

**Recommendation.** A. Event/prop changes (checked→isSelected, onChange signature, RadioGroup wrapper) are manual codemod rows.

**Answer (maintainer).** A. Also add `variant` = default | new on Switch; the `new` design follows the TailAdmin v2.5 Figma states (file IUd57YTLf8z5EuvDo2vlea, node 2499-31600).

**Encoded as.** see component entries.

### D06 — Engine changes: Base UI / floating-ui / framer-motion → React Aria; components with no shadcn aria counterpart

**Context.** Currently on Base UI: avatar, context-menu, hover-card, menubar, navigation-menu, scroll-area. On floating-ui: tooltip. framer-motion: drawer. shadcn aria registry has NO `menubar`, `navigation-menu`, `toast` (and its `drawer` is itself Base UI).

- A (recommended): move to RAC where shadcn aria does (avatar, context-menu, hover-card, scroll-area, tooltip); keep drawer on framer-motion (no RAC drawer exists); keep menubar, navigation-menu, toast as Tailgrids-only on current engine with shadcn conventions (`data-slot`, tokens).
- B: rewrite menubar/navigation-menu on RAC (no RAC primitives → large custom code).
- C: drop menubar/navigation-menu/toast from core.

**Recommendation.** A — least risk; flag the base-ui dependency question (aria base still pulls `@base-ui/react` for drawer).

**Answer (maintainer).** Base UI: Avatar, Navigation Menu, Scroll Area. React Aria: Context Menu, Hover Card, Menubar, Tooltip, Drawer (React Aria with framer-motion). Raw: Toast (with Sonner).

### D07 — Custom-state components rebuilt on RAC (Tabs, Accordion, Progress, Link)

**Context.** v3 Tabs/Accordion keep their own context/state with custom part names (TabRoot/TabList/TabTrigger/TabContent; AccordionRoot). Accordion has five Tailgrids-only visual styles (style_one…five) and Tabs has `variant default|minimal`.

- A (recommended): adopt RAC Tabs/DisclosureGroup with shadcn part names (JSX renames are auto); Tabs `minimal`→`line`; keep Accordion styles as Tailgrids-only `variant` on `Accordion`.
- B: drop Accordion styles (visual regression).

**Recommendation.** A. Accordion `variant` values need Figma check per style.

**Answer (maintainer).** A

**Encoded as.** TabRoot→Tabs, TabList→TabsList, TabTrigger→TabsTrigger, TabContent→TabsContent; AccordionRoot→Accordion.

### D08 — Alert API and status colors

**Context.** v3 Alert has 5 statuses (default|success|warning|error|info), `AlertIndicator`/`AlertContent` parts, icon-in-badge look. shadcn Alert: `variant default|destructive`, icon as direct child, `AlertAction`.

- A (recommended): `status`→`variant` (`error`→`destructive`), keep success/warning/info as Tailgrids-only variants; drop Indicator/Content parts (icon child, grid layout). Surface = tint of the status color; border = `/30` tint; title = main color.
- B: keep AlertIndicator/AlertContent (not shadcn-structured).

**Recommendation.** A. Border tint opacity (/30) is a guess from old tone-200 borders — verify per mode in Figma.

**Answer (maintainer).** A extended with B: `status`→`variant` (error→destructive; success/warning/info kept), and `AlertIndicator` / `AlertContent` parts are kept alongside the shadcn structure (icon child, `AlertAction`).

**Encoded as.** see token rows alert-*.

### D09 — Interactive-state derivations that have no Figma token (hover on solid fills, focus border, link hover)

**Context.** The 31-token set has no hover/focus-border tokens. v3 uses a darker brand (`primary-600`) for hover and a lighter brand (`primary-300` #91aeff) for focus borders. shadcn: `hover:bg-primary/80`, `focus-visible:border-ring`.

- A (recommended): hover on solid = `/90`; focus border = `border-ring/50` (≈ old #91aeff on white); link hover = `text-primary/80`.
- B: shadcn literals (`/80`, `border-ring`).

**Recommendation.** A — closest to v3 pixels; confirm against Figma in ticket 05 and write the final values back here.

**Answer (maintainer).** A

**Confirmed against Figma.** Ticket 05, checked against Figma (Buttons page, file mPWfHeGv0ufMWl7qtKu3u5): hover on solid fills = `/70` (Figma "Primary/Error/Success Accent" = brand/red-600/green-600 at 70%, identical in light and dark), not `/90`; tinted (appearance=outline) hover background = `/30`, tinted text and hover border = `/70`; link hover = `text-primary/80` → `/70` (Figma Link/Primary/Hover uses Primary Accent). Focus ring = `ring-4` at 20% of ring/destructive/success (Figma Focus-brand/-error 20%). Button has no focus border in Figma, so `border-ring/50` is deferred to the input ticket. Dark values: Figma's Accent variables are mode-independent, so the same alphas apply.

**Encoded as.** see rows button-*-hover-background, input-primary-focus-border, primary-300/400/600.

### D10 — Badge API and decorative colors

**Context.** v3 `color` prop with 13 values + `prefixIcon`/`suffixIcon` ReactNode props. shadcn Badge `variant default|secondary|destructive|outline|ghost|link`, icons as `data-icon` children. Spec: decorative colors use the Tailwind palette in the component, no tokens.

- A (recommended): single `variant` prop = shadcn names (default, secondary, destructive, outline, ghost, link) + Tailgrids-only `success`, `warning`, and the 8 palette colors; keep `size`.
- B: keep `color` as a second prop next to shadcn `variant`.

**Recommendation.** A.

**Answer (maintainer).** A, but the 8 decorative palette colors are dropped. `prefixIcon`/`suffixIcon` renamed `leadingIcon`/`trailingIcon`.

**Encoded as.** color gray→secondary, primary→default, error→destructive; others keep name (success, warning, cyan…orange) under `variant`.

### D11 — Tooltip look

**Context.** shadcn aria tooltip is inverted (dark surface, light text). v3 Tooltip is a white popover with border + arrow.

- A (recommended): keep v3 look (`bg-popover text-popover-foreground border`), shadcn structure.
- B: inverted shadcn look.

**Recommendation.** A (spec: visual style stays Tailgrids/Figma) — confirm in Figma.

**Answer (maintainer).** A

### D12 — Sidebar / chart variables and old tokens used by chart

**Context.** Spec: sidebar and chart variables ship on their docs pages and are added by the CLI (ticket 13). Core `chart.tsx` uses old `chart-grid`, `chart-tick`, `primary-100/300/700/900`; `sidebar.tsx` uses `bg-background-100` and non-existent `--sidebar-border/accent` vars.

- A (recommended): chart series → `--chart-1…5` (`var(--chart-N)`), grid/tick → `border`/`muted-foreground`; sidebar → `bg-sidebar`, `text-sidebar-foreground` etc. Rows are marked manual until ticket 13 fixes the variable names.

**Recommendation.** A.

**Answer (maintainer).** A

**Encoded as.** see css-var refs + token rows marked manual/context.

### D13 — Tailgrids-only components and features: keep list

**Context.** No shadcn aria counterpart (or Tailgrids extras): Link, Social Button, List, Number Field, Date Field, Date Picker, Time Field, Time Picker, Menubar, Navigation Menu, Toast, Select/Combobox convenience wrappers (MultiCombobox), Spinner styles, Slider `thumbValueType`, Pagination `variant`/state-driven, Breadcrumb `dividerType`, Avatar status.

- A (recommended): keep all (story 20), adopting shadcn conventions (`data-slot`, cva, tokens only).
- B: drop a subset (maintainer to name which).

**Recommendation.** A. Please confirm the list.

**Answer (maintainer).** A

### D14 — Text color hierarchy: foreground vs muted-foreground vs title

**Context.** Old text-50 #374151 / text-100 #6b7280 / text-200 #9ca3af vs new foreground (Figma #646973) / muted-foreground (gray-500). Spec note: both kept as distinct tokens by decision. Three old grays map onto two new tokens; text-200 loses a step.

- A (recommended): text-50→foreground, text-100→muted-foreground, text-200→muted-foreground (placeholders: shadcn convention), title-50→title.
- B: text-200 → `text-muted-foreground/70` to retain a third step.

**Recommendation.** A.

**Answer (maintainer).** A

**Encoded as.** see token rows text-*.

### D15 — Disabled styling convention

**Context.** Spec: Disable/Disable-foreground tokens dropped → shadcn convention. Old per-state disabled classes (`disabled:bg-button-disabled-background`, `disabled:text-input-disabled-text`, …) become a single `disabled:opacity-50` (plus `pointer-events-none`).

- A (recommended): rewrite each `X:<disabled token>` → `X:opacity-50` and dedupe on the element (auto).

**Recommendation.** A.

**Answer (maintainer).** A

**Encoded as.** see rows *-disabled-*.

### D16 — Button Group

**Context.** v3 ButtonGroup styles children via `variant primary|secondary` and `size`. shadcn ButtonGroup only lays out and merges borders; children are Buttons with their own variant/size.

- A (recommended): adopt shadcn (children carry variant/size; add Separator/Text); v3 primary-segmented hover styling is dropped/expressed on child Buttons.
- B: keep `variant`/`size` on the group as Tailgrids-only.

**Recommendation.** A (call sites restructure, manual).

**Answer (maintainer).** A

**Encoded as.** see button-group entry; rows button-group-*.

### D17 — Overlay composition (Dialog / Sheet / Alert Dialog / Modal / Overlay / Popover)

**Context.** shadcn aria composes `ModalOverlay > Modal > Dialog` inside one `Dialog` component plus `DialogTrigger`; v3 has `Modal` (custom portal) and `Overlay` helpers, `DialogBody`/`SheetBody`, and sheet content split. 

- A (recommended): adopt shadcn composition; remove `Modal` and `Overlay` helpers; drop `*Body` parts (plain children).
- B: keep `*Body`.

**Recommendation.** A.

**Answer (maintainer).** A

**Encoded as.** see overlay entries.

### D18 — Dropdown / context-menu naming inversion

**Context.** shadcn aria `DropdownMenuTrigger` is the RAC `MenuTrigger` root and `DropdownMenu` is the popover+menu content; v3 has `DropdownMenu` = root. Selection (checkbox/radio items) becomes `selectionMode` on the menu.

- A (recommended): adopt shadcn naming; codemod rewrites JSX nesting (manual rows where the tree cannot be rewritten safely).

**Recommendation.** A.

**Answer (maintainer).** A

**Encoded as.** see dropdown, context-menu entries.

## 2. Components

| Component | shadcn React Aria counterpart | Engine change | Automation | Decisions | Ticket |
|---|---|---|---|---|---|
| [accordion](#c-accordion) | `accordion` | custom state → RAC DisclosureGroup | partial | D07 | 11 |
| [alert](#c-alert) | `alert` | — | partial | D08 | 06 |
| [alert-dialog](#c-alert-dialog) | `alert-dialog` | RAC (kept); gains composable parts | partial | D17 | 10 |
| [aspect-ratio](#c-aspect-ratio) | `aspect-ratio` | — | partial | — | 06 |
| [avatar](#c-avatar) | `avatar` | Base UI Avatar (kept, D06) | partial | D06 | 06 |
| [badge](#c-badge) | `badge` | — | partial | D10 | 06 |
| [breadcrumbs](#c-breadcrumbs) | `breadcrumb` | plain <ol>/<a> → RAC Breadcrumbs/Link | partial | D13 | 11 |
| [button](#c-button) | `button` | — | partial | D01, D02, D03, D09 | 05 |
| [button-group](#c-button-group) | `button-group` | — | partial | D16 | 06 |
| [calendar](#c-calendar) | `calendar` | — | partial | D03, D13 | 09 |
| [card](#c-card) | `card` | — | mostly | — | 12 |
| [carousel](#c-carousel) | `carousel` | — | mostly | — | 12 |
| [chart](#c-chart) | `chart` | — | partial | D12 | 13 |
| [checkbox](#c-checkbox) | `checkbox` | native <input type=checkbox> → RAC Checkbox | partial | D05 | 08 |
| [collapsible](#c-collapsible) | `collapsible` | — | mostly | — | 11 |
| [combobox](#c-combobox) | `combobox` | — | partial | D14 | 08 |
| [command](#c-command) | `command` | — | mostly | — | 11 |
| [context-menu](#c-context-menu) | `context-menu` | Base UI ContextMenu → RAC (D06) | partial | D06, D18 | 11 |
| [date-field](#c-date-field) | none | — | partial | D03, D04, D13 | 09 |
| [date-picker](#c-date-picker) | none | — | partial | D03, D13 | 09 |
| [description](#c-description) | none | RAC Text slot=description (unchanged) | partial | D14 | 07 |
| [dialog](#c-dialog) | `dialog` | — | partial | D17 | 10 |
| [drawer](#c-drawer) | `drawer` | RAC + framer-motion (D06) | partial | D06, D17 | 10 |
| [dropdown](#c-dropdown) | `dropdown-menu` | — | partial | D18 | 11 |
| [field](#c-field) | `field` | — | partial | D03, D14 | 07 |
| [hover-card](#c-hover-card) | `hover-card` | Base UI PreviewCard → RAC (D06) | partial | D06 | 10 |
| [input](#c-input) | `input` | — | partial | D04 | 07 |
| [input-group](#c-input-group) | `input-group` | — | mostly | — | 07 |
| [label](#c-label) | `label` | — | full | — | 07 |
| [link](#c-link) | none | native <a> → RAC Link (D07) | partial | D13 | 06 |
| [list](#c-list) | none | — | partial | D13 | 06 |
| [menubar](#c-menubar) | none | Base UI Menubar → RAC (D06) | partial | D06, D13 | 11 |
| [modal](#c-modal) | none | custom React portal → RAC ModalOverlay (replaced by Dialog) | partial | D17 | 10 |
| [native-select](#c-native-select) | `native-select` | — | partial | D04 | 08 |
| [navigation-menu](#c-navigation-menu) | none | Base UI NavigationMenu (kept, D06) | partial | D06, D13 | 11 |
| [number-field](#c-number-field) | none | — | partial | D03, D13 | 07 |
| [otp-input](#c-otp-input) | `input-otp` | native inputs → `input-otp` dependency | partial | D13 | 07 |
| [overlay](#c-overlay) | none | — | partial | D17 | 10 |
| [pagination](#c-pagination) | `pagination` | — | partial | D13 | 11 |
| [popover](#c-popover) | `popover` | — | partial | D17 | 10 |
| [progress](#c-progress) | `progress` | plain div → RAC ProgressBar | partial | D07 | 06 |
| [radio-input](#c-radio-input) | `radio-group` | native input → RAC Radio | partial | D05 | 08 |
| [range-calendar](#c-range-calendar) | `calendar` | — | partial | D03 | 09 |
| [resizable](#c-resizable) | `resizable` | — | mostly | — | 12 |
| [scroll-area](#c-scroll-area) | `scroll-area` | Base UI ScrollArea (kept, D06) | partial | D06 | 12 |
| [select](#c-select) | `select` | — | partial | D14 | 08 |
| [separator](#c-separator) | `separator` | — | full | — | 06 |
| [sheet](#c-sheet) | `sheet` | — | partial | D17 | 10 |
| [sidebar](#c-sidebar) | `sidebar` | — | partial | D12 | 13 |
| [skeleton](#c-skeleton) | `skeleton` | — | full | — | 06 |
| [slider](#c-slider) | `slider` | react-aria hooks → RAC Slider components | partial | D13 | 08 |
| [social-button](#c-social-button) | none | — | partial | D01, D13 | 06 |
| [spinner](#c-spinner) | `spinner` | — | manual | D13 | 06 |
| [table](#c-table) | `table` | — | partial | — | 12 |
| [tabs](#c-tabs) | `tabs` | custom context + state → RAC Tabs | partial | D07 | 11 |
| [text-area](#c-text-area) | `textarea` | — | partial | D04 | 07 |
| [text-field](#c-text-field) | none | — | partial | D03, D14 | 07 |
| [time-field](#c-time-field) | none | — | partial | D03, D13 | 09 |
| [time-picker](#c-time-picker) | none | — | partial | D13 | 09 |
| [toast](#c-toast) | none | Raw components with Sonner (D06) | partial | D13 | 10 |
| [switch](#c-switch) | `switch` | native input → RAC Switch | partial | D05 | 08 |
| [toggle](#c-toggle) | none | native input + custom box (replaced by Switch) | partial | D05 | 08 |
| [tooltip](#c-tooltip) | `tooltip` | floating-ui → RAC Tooltip (D06) | partial | D11, D06 | 10 |
| [search-field](#c-search-field) | none | RAC SearchField, used as-is | partial | D03, D13 | 07 |

<a id="c-accordion"></a>
### accordion

File: `accordion.tsx` · shadcn aria: `accordion` · Ticket 11 · Automation: partial · Decisions: D07

**Engine:** custom state → RAC DisclosureGroup

| Old part | New part | Note |
|---|---|---|
| AccordionRoot | Accordion (RAC DisclosureGroup) |  |
| AccordionItem | AccordionItem (RAC Disclosure) |  |
| AccordionTrigger | AccordionTrigger (Heading + Button slot=trigger) |  |
| AccordionContent | AccordionContent (DisclosurePanel) |  |

| Old prop | New prop | Values (old → new) | Auto | Note |
|---|---|---|---|---|
| AccordionRoot variant style_one…style_five | Accordion variant (kept, Tailgrids-only) |  | auto | Five visual styles kept as a Tailgrids-only variant on Accordion (ticket 12 / D07). |
| type/collapsible (if any) | allowsMultipleExpanded / defaultExpandedKeys |  | manual | RAC naming |
| AccordionItem value | id |  | auto |  |

**Notes.** Rebuilt on RAC DisclosureGroup with shadcn part names. The five Tailgrids styles are kept as a Tailgrids-only `variant` on Accordion (ticket 12), rather than removed.

<a id="c-alert"></a>
### alert

File: `alert.tsx` · shadcn aria: `alert` · Ticket 06 · Automation: partial · Decisions: D08

| Old part | New part | Note |
|---|---|---|
| Alert | Alert |  |
| AlertTitle | AlertTitle |  |
| AlertDescription | AlertDescription |  |
| AlertIndicator | AlertIndicator | kept (D08) |
| AlertContent | AlertContent | kept (D08) |
| (none) | AlertAction | new optional part |

| Old prop | New prop | Values (old → new) | Auto | Note |
|---|---|---|---|---|
| status | variant | default → default; error → destructive; success → success; warning → warning; info → info | auto | Rename prop; value `error`→`destructive`. success/warning/info are Tailgrids-only variants (kept, D08). |

<a id="c-alert-dialog"></a>
### alert-dialog

File: `alert-dialog.tsx` · shadcn aria: `alert-dialog` · Ticket 10 · Automation: partial · Decisions: D17

**Engine:** RAC (kept); gains composable parts

| Old part | New part | Note |
|---|---|---|
| AlertDialog (single wrapper + Backdrop) | AlertDialogTrigger → AlertDialog → header/description/footer | Full re-composition; gains AlertDialogAction/AlertDialogCancel/AlertDialogMedia/AlertDialogOverlay. |
| DialogHeader / DialogFooter etc. (from dialog) | AlertDialogHeader / AlertDialogFooter / AlertDialogTitle / AlertDialogDescription | Dedicated parts. |
| (none) | AlertDialogTrigger | new export: root |
| (none) | AlertDialogAction | new: Button slot=close |
| (none) | AlertDialogCancel | new: outline Button slot=close |
| (none) | AlertDialogMedia | new: optional icon/media slot |
| (none) | AlertDialogContent | new: alias of AlertDialog |
| (none) | AlertDialogOverlay | new: the ModalOverlay backdrop |

| Old prop | New prop | Values (old → new) | Auto | Note |
|---|---|---|---|---|
| isOpen/defaultOpen/onOpenChange/isDismissable/isKeyboardDismissDisabled | unchanged defaults (`isDismissable=false`, `isKeyboardDismissDisabled=true`) |  | auto |  |
| AlertDialog single-wrapper composition | AlertDialogTrigger / AlertDialog family |  | manual | Call sites must be re-composed; the codemod reports them. |

**Notes.** D17: re-composed with the AlertDialog family; unmodified copies are replaced, call sites are reported for re-composition.

<a id="c-aspect-ratio"></a>
### aspect-ratio

File: `aspect-ratio.tsx` · shadcn aria: `aspect-ratio` · Ticket 06 · Automation: partial

| Old part | New part | Note |
|---|---|---|
| AspectRatio | AspectRatio |  |

| Old prop | New prop | Values (old → new) | Auto | Note |
|---|---|---|---|---|
| ratio (variant: video\|square\|…) + customRatio | ratio: number | video → 16/9; square → 1; customRatio=n → ratio={n} | manual | shadcn: `ratio` number → `--ratio` CSS var. Preset names map to numbers. |

**Notes.** forwardRef + displayName removed (React 19 ref prop). `ratio` defaults to 16/9 (the old `video` default). Preset names cannot be rewritten to numeric expressions by the codemod, so they are reported; `customRatio={n}` is renamed to `ratio={n}`.

<a id="c-avatar"></a>
### avatar

File: `avatar.tsx` · shadcn aria: `avatar` · Ticket 06 · Automation: partial · Decisions: D06

**Engine:** Base UI Avatar (kept, D06)

| Old part | New part | Note |
|---|---|---|
| Avatar | Avatar |  |
| AvatarImage | AvatarImage |  |
| AvatarFallback | AvatarFallback |  |
| AvatarBadge | AvatarBadge |  |
| AvatarGroup | AvatarGroup |  |
| AvatarGroupCount | AvatarGroupCount |  |

| Old prop | New prop | Values (old → new) | Auto | Note |
|---|---|---|---|---|
| size | size | xs\|sm\|md\|lg\|xl… → default\|sm\|lg (shadcn); Tailgrids extra sizes kept as Tailgrids-only values | auto | `md`→`default`. |
| AvatarBadge status/live/ping | unchanged (Tailgrids-only) |  | auto | shadcn AvatarBadge has no status prop; keep. |

**Notes.** Exported parts already match shadcn; engine swap only.

<a id="c-badge"></a>
### badge

File: `badge.tsx` · shadcn aria: `badge` · Ticket 06 · Automation: partial · Decisions: D10

| Old part | New part | Note |
|---|---|---|
| Badge | Badge (unchanged); `badgeVariants` exported |  |

| Old prop | New prop | Values (old → new) | Auto | Note |
|---|---|---|---|---|
| color | variant | gray → secondary; primary → default; error → destructive; success → success; warning → warning | auto | Single `variant` prop; the 8 decorative palette colors are dropped (D10). |
| size | size | sm\|md\|lg → unchanged (Tailgrids-only; shadcn has none) | auto | Kept; shadcn Badge has no size. |
| prefixIcon / suffixIcon | leadingIcon / trailingIcon (ReactNode props, renamed) |  | auto | D10 |

**Notes.** Variants `outline|ghost|link` are added (D10). Decorative colors are reported by the codemod (no automatic replacement).

<a id="c-breadcrumbs"></a>
### breadcrumbs

File: `breadcrumbs.tsx` · shadcn aria: `breadcrumb` · Ticket 11 · Automation: partial · Decisions: D13

**Engine:** plain <ol>/<a> → RAC Breadcrumbs/Link

| Old part | New part | Note |
|---|---|---|
| Breadcrumbs (items prop) | Breadcrumb family (7 parts) | Name `Breadcrumbs`→`Breadcrumb`; data-driven → composition |

| Old prop | New prop | Values (old → new) | Auto | Note |
|---|---|---|---|---|
| items | children (BreadcrumbItem…) |  | manual |  |
| dividerType slash\|chevron\|dot | `<BreadcrumbSeparator>` children |  | manual | Tailgrids-only dot/slash can stay as separator content |
| activeHref | BreadcrumbPage on last item |  | manual |  |

**Notes.** Composition replaces the data-driven `items` API (D13): `Breadcrumb` > `BreadcrumbList` > `BreadcrumbItem` > `BreadcrumbLink` / `BreadcrumbPage`, on RAC `Breadcrumbs`/`Breadcrumb`/`Link`. `BreadcrumbItem` renders a `BreadcrumbSeparator` for every non-current item (customizable via `separatorClassName`), and `BreadcrumbSeparator` can also be passed as a child for Tailgrids-only dividers (slash, dot). `items`, `dividerType` and `activeHref` are reported as manual — the codemod cannot build the tree.

<a id="c-button"></a>
### button

File: `button.tsx` · shadcn aria: `button` · Ticket 05 · Automation: partial · Decisions: D01, D02, D03, D09

| Old part | New part | Note |
|---|---|---|
| Button | Button (RAC Button; `data-slot="button"`, `data-variant`, `data-size`) |  |
| buttonStyles | buttonVariants | export renamed |
| (none) | LinkButton (RAC Link styled as a button) | new part |

| Old prop | New prop | Values (old → new) | Auto | Note |
|---|---|---|---|---|
| variant | variant + appearance | primary+fill → variant default; primary+outline → variant default + appearance outline; danger+fill → variant destructive; danger+outline → variant destructive + appearance outline; success+fill → variant success; success+outline → variant success + appearance outline; ghost → variant ghost; (none) → secondary, link (new) | auto | v3 `variant`+`appearance` pair maps to new `variant` + `appearance` (default\|outline). `appearance` is kept (D01). |
| appearance | appearance (default \| outline) | fill → removed (default); outline → appearance outline; ghost + any → removed (ghost has no appearance) | auto | D01: appearance is kept; only `fill` (the new default) is dropped. Neutral outline = v3 primary+outline. |
| size | size | xs → xs; sm → sm; md → default; lg → lg | auto | D02 (pixel sizes stay Tailgrids) |
| iconOnly | size icon \| icon-xs \| icon-sm \| icon-lg | iconOnly + md → icon; iconOnly + xs → icon-xs; iconOnly + sm → icon-sm; iconOnly + lg → icon-lg | auto | D02 |
| disabled | isDisabled |  | auto | D03 |
| pending | isPending |  | auto | D03 |
| readOnly | removed |  | manual | RAC Button has no read-only; was a no-op. |
| onPress / other RAC props | unchanged |  | auto | Behavior props kept. |

**Removed:** `iconOnly` (replaced by the `icon*` sizes); `readOnly` (no RAC equivalent)

**Notes.** Tracer-bullet component (ticket 05). Focus: `ring-4 ring-ring/20` (destructive: `ring-destructive/20`, success: `ring-success/20`, outline: `ring-border`).

<a id="c-button-group"></a>
### button-group

File: `button-group.tsx` · shadcn aria: `button-group` · Ticket 06 · Automation: partial · Decisions: D16

| Old part | New part | Note |
|---|---|---|
| ButtonGroup | ButtonGroup | `data-slot="button-group"`, `role="group"` |
| (none) | ButtonGroupSeparator | new part |
| (none) | ButtonGroupText | new part |

| Old prop | New prop | Values (old → new) | Auto | Note |
|---|---|---|---|---|
| variant (primary\|secondary) | removed — child `Button`s carry their own variant |  | manual | Segmented styling moves to children. |
| size (sm\|md\|lg) | removed — child `Button`s carry size |  | manual |  |
| (none) | orientation | horizontal\|vertical → new, default horizontal | auto |  |

**Removed:** `variant` (shadcn ButtonGroup has no variant); `size` (shadcn ButtonGroup has no size)

**Notes.** Raw `<button>` children are no longer styled as segments: v3.1 styles `[data-slot]` children, so children must be `Button`s. The codemod cannot detect this; it reports `variant`/`size` only.

<a id="c-calendar"></a>
### calendar

File: `calendar.tsx` · shadcn aria: `calendar` · Ticket 09 · Automation: partial · Decisions: D03, D13

| Old part | New part | Note |
|---|---|---|
| Calendar + 8 sub-part exports | Calendar | Sub-parts become internal; `renderCell` for custom cells |

| Old prop | New prop | Values (old → new) | Auto | Note |
|---|---|---|---|---|
| disabled / readonly | isDisabled / isReadOnly |  | auto | D03 |
| (none) | numberOfMonths, showWeekNumber, captionLayout label\|dropdown, buttonVariant, headerFormat, renderCell |  | auto | new, optional |

**Notes.** Cell `data-*`/render props: `selected/disabled/outsideMonth/pressed/focusVisible` → RAC render props (`isSelected`, …).

<a id="c-card"></a>
### card

File: `card.tsx` · shadcn aria: `card` · Ticket 12 · Automation: mostly

| Old part | New part | Note |
|---|---|---|
| Card | Card |  |
| CardHeader | CardHeader |  |
| CardTitle | CardTitle |  |
| CardDescription | CardDescription |  |
| CardAction | CardAction |  |
| CardContent | CardContent |  |
| CardFooter | CardFooter |  |

| Old prop | New prop | Values (old → new) | Auto | Note |
|---|---|---|---|---|
| (none) | Card size default\|sm |  | auto | new, optional |

**Notes.** Parts already match; adds `data-slot` and `size`. Tailgrids Card takes `children`/`className` only, passes no rest props — fix to spread props.

<a id="c-carousel"></a>
### carousel

File: `carousel.tsx` · shadcn aria: `carousel` · Ticket 12 · Automation: mostly

| Old part | New part | Note |
|---|---|---|
| Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, useCarousel, CarouselApi | unchanged |  |

| Old prop | New prop | Values (old → new) | Auto | Note |
|---|---|---|---|---|
| opts/plugins/orientation/setApi | unchanged |  | auto |  |

**Notes.** Same parts and embla; already `data-slot`. Token rewrite only.

<a id="c-chart"></a>
### chart

File: `chart.tsx` · shadcn aria: `chart` · Ticket 13 · Automation: partial · Decisions: D12

| Old part | New part | Note |
|---|---|---|
| ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent, useChart | + ChartStyle, ChartConfig |  |

| Old prop | New prop | Values (old → new) | Auto | Note |
|---|---|---|---|---|
| ChartTooltipContent indicator dot\|line\|square | indicator (dot\|line\|dashed) | square → dot (decision) | manual |  |

**Notes.** Chart series colors come from `--chart-1…5` (via `ChartConfig` / `ChartStyle`); grid uses `border`, ticks `muted-foreground`, tooltip surface `muted/50` with `border` and `title` text. `ChartContainer` gained `config` and wraps its own `div` (v3 applied `className` to `ResponsiveContainer`), so its call sites need a manual review. `indicator` square → dot is manual.

<a id="c-checkbox"></a>
### checkbox

File: `checkbox.tsx` · shadcn aria: `checkbox` · Ticket 08 · Automation: partial · Decisions: D05

**Engine:** native <input type=checkbox> → RAC Checkbox

| Old part | New part | Note |
|---|---|---|
| Checkbox (native input + custom box) | Checkbox (RAC Checkbox; `checkbox-indicator` span) | Becomes a RAC component; children = label. |

| Old prop | New prop | Values (old → new) | Auto | Note |
|---|---|---|---|---|
| checked / defaultChecked / onChange | isSelected / defaultSelected / onChange(isSelected) |  | manual | Event signature changes (boolean, not event). |
| disabled | isDisabled |  | auto |  |
| size sm\|md | size sm\|default? (shadcn has none) — keep Tailgrids size |  | manual | D05 |
| (none) | isIndeterminate |  | auto |  |

<a id="c-collapsible"></a>
### collapsible

File: `collapsible.tsx` · shadcn aria: `collapsible` · Ticket 11 · Automation: mostly

| Old part | New part | Note |
|---|---|---|
| Collapsible / Trigger / Content | Collapsible / Trigger / Content | names unchanged |

**Notes.** Already RAC and `data-slot`-based; token rewrite only.

<a id="c-combobox"></a>
### combobox

File: `combobox/combobox.tsx, multi-combobox.tsx` · shadcn aria: `combobox` · Ticket 08 · Automation: partial · Decisions: D14

| Old part | New part | Note |
|---|---|---|
| Combobox | Combobox |  |
| ComboboxInputWrapper + ComboboxInput | ComboboxInput |  |
| ComboboxTrigger | ComboboxTrigger |  |
| ComboboxContent | ComboboxContent |  |
| ComboboxList | ComboboxList |  |
| ComboboxItem | ComboboxItem |  |
| ComboboxSection | ComboboxGroup |  |
| ComboboxHeader | ComboboxLabel |  |
| ComboboxSeparator | ComboboxSeparator |  |
| ComboboxEmpty | ComboboxEmpty |  |
| ComboboxLabel / ComboboxDescription / ComboboxErrorMessage | FieldLabel / FieldDescription / FieldError |  |
| MultiCombobox + MultiComboboxDisplay | ComboboxChips family |  |
| (none) | ComboboxValue, ComboboxCollection, useComboboxAnchor |  |

**Notes.** Multi-select maps to chip parts; MultiCombobox may remain a Tailgrids-only convenience wrapper (D13). The codemod matches a copy by file basename, so a copy in a `combobox/` folder is detected through `combobox.tsx`; the v3.1 source lives at `combobox/combobox.tsx`, which `registryFile` cannot address, so `pristineV3` is empty and copies are reported as `customized`, with `tailgrids add combobox --overwrite` as the way to upgrade. `multi-combobox.tsx` is not detected (it keeps its v3 export names).

<a id="c-command"></a>
### command

File: `command.tsx` · shadcn aria: `command` · Ticket 11 · Automation: mostly

| Old part | New part | Note |
|---|---|---|
| Command family (9 parts) | Command family (9 parts) | Names already match |

| Old prop | New prop | Values (old → new) | Auto | Note |
|---|---|---|---|---|
| CommandGroup heading | heading |  | auto | unchanged |

**Notes.** Parts and prop names already matched shadcn; token rewrite and `data-slot` plus the Tailgrids-only `CommandDialog` (⌘J) and inline clear button are kept. `CommandGroup heading` is unchanged.

<a id="c-context-menu"></a>
### context-menu

File: `context-menu.tsx` · shadcn aria: `context-menu` · Ticket 11 · Automation: partial · Decisions: D06, D18

**Engine:** Base UI ContextMenu → RAC (D06)

| Old part | New part | Note |
|---|---|---|
| ContextMenuCheckboxItem / ContextMenuRadioItem / ContextMenuRadioGroup | ContextMenuItem + `selectionMode` on Menu | Selection is a Menu prop in RAC |
| ContextMenuContent / ContextMenuPortal | removed (merged into ContextMenu) |  |

| Old prop | New prop | Values (old → new) | Auto | Note |
|---|---|---|---|---|
| inset / variant default\|destructive | unchanged |  | auto |  |

**Notes.** Rebuilt on React Aria (D06). `ContextMenuTrigger` is the RAC `MenuTrigger` root using `onContextMenu`; the menu content is the `ContextMenu` part (the v3 `ContextMenuContent`/`ContextMenuPortal` are gone). The v3 root/content/trigger tree and the selection parts (`ContextMenuCheckboxItem`, `ContextMenuRadioItem`, `ContextMenuRadioGroup`) are reported as manual: selection is now `selectionMode`/`selectedKeys` on the menu with plain `ContextMenuItem`s, which `migrate` cannot infer. `ContextMenuItem`, `ContextMenuGroup`, `ContextMenuLabel`, `ContextMenuSeparator`, `ContextMenuShortcut`, `ContextMenuSub*` keep their names.

<a id="c-date-field"></a>
### date-field

File: `date-field.tsx` · shadcn aria: **none** (Tailgrids-only) · Ticket 09 · Automation: partial · Decisions: D03, D04, D13

| Old part | New part | Note |
|---|---|---|
| DateField | DateField |  |
| DateInput | DateInput |  |
| DateSegment | DateSegment |  |

| Old prop | New prop | Values (old → new) | Auto | Note |
|---|---|---|---|---|
| invalid/required/disabled/readOnly | isInvalid/isRequired/isDisabled/isReadOnly |  | auto | D03 |
| state default\|error\|success | error → isInvalid/aria-invalid; success → `state="success"` kept; both also read from Field context | error → isInvalid; success → state="success" (kept) | manual | D04 |
| orientation | removed → Field |  | manual |  |

<a id="c-date-picker"></a>
### date-picker

File: `date-picker.tsx` · shadcn aria: **none** (Tailgrids-only) · Ticket 09 · Automation: partial · Decisions: D03, D13

| Old part | New part | Note |
|---|---|---|
| DatePicker | DatePicker |  |
| DatePickerGroup | DatePickerGroup |  |
| DatePickerTrigger | DatePickerTrigger |  |
| DatePickerPopover | DatePickerPopover |  |

| Old prop | New prop | Values (old → new) | Auto | Note |
|---|---|---|---|---|
| disabled/readonly/required/invalid | isDisabled/isReadOnly/isRequired/isInvalid |  | auto | D03 |

**Notes.** shadcn documents Date Picker as Popover+Calendar composition, no dedicated component.

<a id="c-description"></a>
### description

File: `description.tsx` · shadcn aria: **none** (Tailgrids-only) · Ticket 07 · Automation: partial · Decisions: D14

**Engine:** RAC Text slot=description (unchanged)

| Old part | New part | Note |
|---|---|---|
| Description | FieldDescription (Field part) | Merge into `FieldDescription`; keep `Description` only if used outside Field (D14). |

<a id="c-dialog"></a>
### dialog

File: `dialog.tsx` · shadcn aria: `dialog` · Ticket 10 · Automation: partial · Decisions: D17

| Old part | New part | Note |
|---|---|---|
| Dialog (self-contained, owns Modal) | Dialog (ModalOverlay + Modal + Dialog inside DialogTrigger) | Uses DialogTrigger/ModalOverlay/Modal primitives. |
| (none) | DialogTrigger | new export: root that composes trigger + dialog |
| DialogHeader | DialogHeader |  |
| DialogTitle | DialogTitle |  |
| DialogDescription | DialogDescription |  |
| DialogBody | removed | plain children |
| DialogFooter | DialogFooter |  |
| DialogClose | DialogClose | defaults to appearance outline |
| (none) | DialogOverlay | new export: the ModalOverlay backdrop |

| Old prop | New prop | Values (old → new) | Auto | Note |
|---|---|---|---|---|
| isOpen / defaultOpen / onOpenChange | unchanged (RAC) |  | auto |  |
| showCloseButton | showCloseButton |  | auto | unchanged |
| DialogBody (part) | removed — plain children |  | manual | D17: the body wrapper is dropped; render its children directly inside Dialog. |

**Removed:** `DialogBody` (D17: overlay composition drops *Body parts (plain children))

**Notes.** D17: Dialog owns ModalOverlay+Modal+Dialog and gains DialogTrigger/DialogOverlay. The overlay/OverlayWrapper helper is no longer needed.

<a id="c-drawer"></a>
### drawer

File: `drawer.tsx` · shadcn aria: `drawer` · Ticket 10 · Automation: partial · Decisions: D06, D17

**Engine:** RAC + framer-motion (D06)

| Old part | New part | Note |
|---|---|---|
| Drawer / DrawerTrigger / DrawerContent | unchanged names; DrawerContent gains DrawerPortal/DrawerOverlay internally |  |
| DrawerBody | removed | plain children; make the scroll area flex-1 overflow-y-auto |
| (none) | DrawerPortal | new export |
| (none) | DrawerOverlay | new export |
| (none) | DrawerSwipeHandle | new export; replaces the internal handle |

| Old prop | New prop | Values (old → new) | Auto | Note |
|---|---|---|---|---|
| side top\|right\|bottom\|left | side (swipe direction) | top → top; right → right; bottom → bottom; left → left | auto |  |
| showCloseButton / showHandle | showCloseButton (DrawerContent) / showSwipeHandle (Drawer) |  | manual | `showHandle` on DrawerContent became `showSwipeHandle` on Drawer. |
| DrawerBody (part) | removed — plain children |  | manual | D17. |

**Removed:** `DrawerBody` (plain children (D17)); `showHandle` (replaced by Drawer `showSwipeHandle` / DrawerSwipeHandle)

**Notes.** D06/D17: keeps framer-motion for motion; DrawerBody removed, DrawerPortal/DrawerOverlay/DrawerSwipeHandle added.

<a id="c-dropdown"></a>
### dropdown

File: `dropdown.tsx` · shadcn aria: `dropdown-menu` · Ticket 11 · Automation: partial · Decisions: D18

| Old part | New part | Note |
|---|---|---|
| DropdownMenu | DropdownMenuTrigger | root/trigger roles swap |
| DropdownMenuContent | DropdownMenu | content = DropdownMenu |
| DropdownMenuItem | DropdownMenuItem |  |
| DropdownMenuSection | DropdownMenuGroup |  |
| DropdownMenuHeader | DropdownMenuLabel |  |
| DropdownMenuSeparator | DropdownMenuSeparator |  |
| (none) | DropdownMenuShortcut/Sub/SubTrigger/SubContent | new |

| Old prop | New prop | Values (old → new) | Auto | Note |
|---|---|---|---|---|
| (none) | DropdownMenuItem variant default\|destructive |  | auto | new |

**Notes.** Nomenclature follows shadcn aria (D18): `DropdownMenuTrigger` is the RAC `MenuTrigger` root and `DropdownMenu` is the popover + `Menu` content. The v3 tree nests the trigger button and content inside the root, so the root/content/trigger swap (and the trigger button becoming the trigger's child) is a structural rewrite: `migrate` reports those three elements instead of renaming them. `DropdownMenuSection` → `DropdownMenuGroup` and `DropdownMenuHeader` → `DropdownMenuLabel` are renamed automatically. New parts: `DropdownMenuShortcut`, `DropdownMenuSub`, `DropdownMenuSubTrigger`, `DropdownMenuSubContent`; `DropdownMenuItem` gained `variant="destructive"`. Deviation: the content part keeps `data-slot="dropdown-menu-content"` so it stays distinguishable from the trigger, as in shadcn aria.

<a id="c-field"></a>
### field

File: `field.tsx` · shadcn aria: `field` · Ticket 07 · Automation: partial · Decisions: D03, D14

| Old part | New part | Note |
|---|---|---|
| FieldSet | FieldSet |  |
| FieldLegend | FieldLegend |  |
| FieldGroup | FieldGroup |  |
| FieldContent | FieldContent |  |
| FieldLabel | FieldLabel |  |
| FieldTitle | FieldTitle |  |
| FieldDescription | FieldDescription |  |
| FieldError | FieldError |  |
| FieldSeparator | FieldSeparator |  |
| (none) | Field |  |

| Old prop | New prop | Values (old → new) | Auto | Note |
|---|---|---|---|---|
| FieldSet hasCheckboxGroup / hasRadioGroup | removed — compose with Field orientation |  | manual |  |
| FieldGroup disabled/readOnly | removed (plain div) |  | manual | D03 |

**Notes.** Only `Field` root is new. Tokens: `text-input-label-text`, `text-input-error`, `border-base-200`.

<a id="c-hover-card"></a>
### hover-card

File: `hover-card.tsx` · shadcn aria: `hover-card` · Ticket 10 · Automation: partial · Decisions: D06

**Engine:** Base UI PreviewCard → RAC (D06)

| Old part | New part | Note |
|---|---|---|
| HoverCard / HoverCardTrigger / HoverCardContent | HoverCardTrigger (root) + HoverCard (content) | Structure inverts like Tooltip; content is the RAC Tooltip popup. |

| Old prop | New prop | Values (old → new) | Auto | Note |
|---|---|---|---|---|
| side, align | placement |  | manual | `side="top" align="start"` → `placement="top start"`. |
| sideOffset / alignOffset | offset / crossOffset |  | manual |  |
| HoverCardContent (part) | HoverCard |  | manual |  |

**Removed:** `HoverCardContent` (renamed to HoverCard (content))

**Notes.** D06: Base UI PreviewCard → React Aria. HoverCardTrigger is the root and HoverCard is the content; call sites are reported.

<a id="c-input"></a>
### input

File: `input.tsx` · shadcn aria: `input` · Ticket 07 · Automation: partial · Decisions: D04

| Old part | New part | Note |
|---|---|---|
| Input | Input (RAC Input, `data-slot="input"`) |  |

| Old prop | New prop | Values (old → new) | Auto | Note |
|---|---|---|---|---|
| state (default\|error\|success) | error → isInvalid/aria-invalid; success → `state="success"` kept; both also read from Field context | error → isInvalid; success → state="success" (kept) | manual | D04 |

**Notes.** All `border-input-*-focus-border`/`bg-input-background`/`text-input-*` tokens rewritten via token table.

<a id="c-input-group"></a>
### input-group

File: `input-group.tsx` · shadcn aria: `input-group` · Ticket 07 · Automation: mostly

| Old part | New part | Note |
|---|---|---|
| InputGroup | InputGroup |  |
| InputGroupAddon | InputGroupAddon |  |
| InputGroupButton | InputGroupButton |  |
| InputGroupInput | InputGroupInput |  |
| InputGroupTextarea | InputGroupTextarea |  |
| (none) | InputGroupText |  |

| Old prop | New prop | Values (old → new) | Auto | Note |
|---|---|---|---|---|
| InputGroupAddon align | align | inline-start\|inline-end\|block-start\|block-end → unchanged | auto | Already matches shadcn. |
| InputGroupButton size | size | xs\|icon-xs\|sm\|icon-sm → unchanged | auto |  |

**Notes.** Already structurally aligned; mainly token rewrite + add `InputGroupText`.

<a id="c-label"></a>
### label

File: `label.tsx` · shadcn aria: `label` · Ticket 07 · Automation: full

| Old part | New part | Note |
|---|---|---|
| Label | Label (RAC Label, `data-slot="label"`) |  |

**Notes.** Token: `text-text-50` → `text-foreground`.

<a id="c-link"></a>
### link

File: `link.tsx` · shadcn aria: **none** (Tailgrids-only) · Ticket 06 · Automation: partial · Decisions: D13

**Engine:** native <a> → RAC Link (D07)

| Old part | New part | Note |
|---|---|---|
| Link | Link (RAC `Link`, `data-slot="link"`) | New: render with RAC Link so `onPress`/`href` router integration works. |

| Old prop | New prop | Values (old → new) | Auto | Note |
|---|---|---|---|---|
| variant | variant | dark → default; primary → primary | auto | Renamed value `dark`→`default`. |
| size | size | sm\|md → unchanged | auto |  |

**Notes.** No shadcn counterpart as a component; closest is `Button variant="link"` / `LinkButton`. Keep as Tailgrids-only on the same conventions.

<a id="c-list"></a>
### list

File: `list.tsx` · shadcn aria: **none** (Tailgrids-only) · Ticket 06 · Automation: partial · Decisions: D13

| Old part | New part | Note |
|---|---|---|
| List | List (Tailgrids-only) |  |

| Old prop | New prop | Values (old → new) | Auto | Note |
|---|---|---|---|---|
| direction | direction |  | auto |  |
| hideDividers | hideDividers |  | auto |  |

**Notes.** Closest shadcn concept: Item/ItemGroup/ItemSeparator (D13).

<a id="c-menubar"></a>
### menubar

File: `menubar.tsx` · shadcn aria: **none** (Tailgrids-only) · Ticket 11 · Automation: partial · Decisions: D06, D13

**Engine:** Base UI Menubar → RAC (D06)

| Old part | New part | Note |
|---|---|---|
| Menubar / MenubarMenu / MenubarTrigger / MenubarContent | same names (`Menubar` is a RAC `Toolbar`; `MenubarMenu` is a RAC `MenuTrigger`) | Radix/Base UI-style API retained (D13) |
| MenubarItem / MenubarLabel / MenubarSeparator / MenubarShortcut / MenubarGroup / MenubarSub / MenubarSubTrigger / MenubarSubContent | same names |  |
| MenubarCheckboxItem / MenubarRadioItem / MenubarRadioGroup | MenubarItem + `selectionMode`/`selectedKeys` on MenubarContent | React Aria has menu-level selection; the dedicated item parts are folded into `MenubarItem` (same approach as context-menu) |

**Notes.** Tailgrids-only API on React Aria (D06; shadcn has no menubar). Part names are kept; the menubar is a RAC `Toolbar` whose `MenubarMenu` coordinates a single open menu (`isOpen`/`onOpenChange`), and `MenubarItem` covers both plain and selectable items (`selectionMode` on `MenubarContent`) with `variant="destructive"`. Deviation: `MenubarMenu` needs the menubar's open state, so it must render inside `Menubar`; the v3 Base UI props (`disabled`, `modal`, `loopFocus`) are replaced by React Aria `Toolbar`/`MenuTrigger` props.

<a id="c-modal"></a>
### modal

File: `modal.tsx` · shadcn aria: **none** (Tailgrids-only) · Ticket 10 · Automation: partial · Decisions: D17

**Engine:** custom React portal → RAC ModalOverlay (replaced by Dialog)

| Old part | New part | Note |
|---|---|---|
| Modal (open/onClose, hand-rolled portal) | removed — use Dialog | D17: Dialog composes ModalOverlay + Modal + Dialog. No registry source ships for Modal. |

| Old prop | New prop | Values (old → new) | Auto | Note |
|---|---|---|---|---|
| open | isOpen |  | auto | on Dialog |
| onClose | onOpenChange(false) |  | manual | Signature change |

**Removed:** `Modal` (Replaced by Dialog (D17))

**Notes.** Removed in v3.1 (D17). The codemod detects Modal copies and reports every import/call site; it needs no registry source.

<a id="c-native-select"></a>
### native-select

File: `native-select.tsx` · shadcn aria: `native-select` · Ticket 08 · Automation: partial · Decisions: D04

| Old part | New part | Note |
|---|---|---|
| NativeSelect | NativeSelect |  |
| NativeSelectOptGroup | NativeSelectOptGroup |  |
| NativeSelectOption | NativeSelectOption |  |

| Old prop | New prop | Values (old → new) | Auto | Note |
|---|---|---|---|---|
| variant (default\|error\|success) | error → isInvalid/aria-invalid; success → `state="success"` kept; both also read from Field context | error → isInvalid; success → state="success" (kept) | manual | D04 |
| (none) | size |  | auto | New: `size` `sm \| default` (shadcn). |

<a id="c-navigation-menu"></a>
### navigation-menu

File: `navigation-menu.tsx` · shadcn aria: **none** (Tailgrids-only) · Ticket 11 · Automation: partial · Decisions: D06, D13

**Engine:** Base UI NavigationMenu (kept, D06)

| Old part | New part | Note |
|---|---|---|
| NavigationMenu family | keep part names | Base UI API retained |

**Notes.** Engine stays Base UI (D06; shadcn has no navigation menu). Part names are kept; only tokens and `data-slot` change. `NavigationMenuPositioner` remains the viewport/animation wrapper.

<a id="c-number-field"></a>
### number-field

File: `number-field.tsx` · shadcn aria: **none** (Tailgrids-only) · Ticket 07 · Automation: partial · Decisions: D03, D13

| Old part | New part | Note |
|---|---|---|
| NumberField | NumberField |  |
| NumberFieldGroup | NumberFieldGroup |  |
| NumberFieldAction | NumberFieldAction |  |

| Old prop | New prop | Values (old → new) | Auto | Note |
|---|---|---|---|---|
| invalid / required / disabled / readOnly | isInvalid / isRequired / isDisabled / isReadOnly |  | auto | D03 |

**Notes.** No shadcn aria counterpart (shadcn composes InputGroup + RAC NumberField in docs only).

<a id="c-otp-input"></a>
### otp-input

File: `otp-input.tsx` · shadcn aria: `input-otp` · Ticket 07 · Automation: partial · Decisions: D13

**Engine:** native inputs → `input-otp` dependency

| Old part | New part | Note |
|---|---|---|
| OtpInput (single component) | InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator | Needs `input-otp` package. |

| Old prop | New prop | Values (old → new) | Auto | Note |
|---|---|---|---|---|
| digitLength 4\|6 | `maxLength` + number of `InputOTPSlot`s |  | manual | Call sites rewritten to composed parts. |
| label, hint | Field + FieldLabel + FieldDescription |  | manual |  |

**Notes.** Adopting shadcn structure adds a dependency (D13). Ticket 07: `migrate` replaces a pristine v3 copy wholesale; the v3 `OtpInput` was a default export, which the codemod does not resolve at call sites, so `import OtpInput from …` usages must be rewritten by hand (the replaced file exports only the named `InputOTP*` parts). Docs/previews use `InputOTP`'s own `disabled` prop (a `TextField isDisabled` does not reach it).

<a id="c-overlay"></a>
### overlay

File: `overlay.tsx` · shadcn aria: **none** (Tailgrids-only) · Ticket 10 · Automation: partial · Decisions: D17

| Old part | New part | Note |
|---|---|---|
| OverlayWrapper / Backdrop | removed — Dialog/Sheet/AlertDialog compose React Aria DialogTrigger/ModalOverlay directly | D17: no replacement component ships. |

**Removed:** `OverlayWrapper` (removed (D17) — Dialog/Sheet own the trigger+overlay); `Backdrop` (removed (D17) — Dialog/Sheet own the overlay)

**Notes.** Removed in v3.1 (D17). The codemod detects OverlayWrapper/Backdrop copies and reports every import/call site; no registry source ships.

<a id="c-pagination"></a>
### pagination

File: `pagination.tsx` · shadcn aria: `pagination` · Ticket 11 · Automation: partial · Decisions: D13

| Old part | New part | Note |
|---|---|---|
| Pagination | Pagination family (7 parts) | data-driven → composition |

| Old prop | New prop | Values (old → new) | Auto | Note |
|---|---|---|---|---|
| currentPage / totalPages / onPageChange | composed links (`isActive`) |  | manual |  |
| variant default\|compact | Tailgrids-only; keep or drop (D13) |  | manual |  |
| sideLayout full\|label\|icon | PaginationPrevious/Next content |  | manual |  |

**Notes.** shadcn part list with Tailgrids extras (D13): `Pagination`, `PaginationContent`, `PaginationItem`, `PaginationLink`, `PaginationPrevious`, `PaginationNext`, `PaginationEllipsis`, plus `PaginationPage` (numbered page button). `Pagination` keeps the v3 page-state props (`currentPage`, `totalPages`, `onPageChange`, `variant`, `sideLayout`) as a Tailgrids-only convenience mode and renders the same list when `totalPages` is given; pass children to compose the link-based parts instead. The codemod rewrites the internal `Button` usages and reports the state-driven props as a review item so consumers can opt into composition.

<a id="c-popover"></a>
### popover

File: `popover.tsx` · shadcn aria: `popover` · Ticket 10 · Automation: partial · Decisions: D17

| Old part | New part | Note |
|---|---|---|
| Popover | Popover (content) | arrow is internal |
| PopoverArrow | removed | arrow rendered by Popover |
| (none) | PopoverTrigger | new export: root (RAC DialogTrigger) |
| (none) | PopoverHeader / PopoverTitle / PopoverDescription | new parts |

| Old prop | New prop | Values (old → new) | Auto | Note |
|---|---|---|---|---|
| placement/offset | unchanged (defaults `bottom`, offset 4) |  | auto |  |
| PopoverArrow (part) | removed — arrow internal |  | manual | Delete `<PopoverArrow />`. |

**Removed:** `PopoverArrow` (arrow is rendered by Popover)

**Notes.** D17: PopoverTrigger (RAC DialogTrigger) is the root; PopoverArrow is internal.

<a id="c-progress"></a>
### progress

File: `progress.tsx` · shadcn aria: `progress` · Ticket 06 · Automation: partial · Decisions: D07

**Engine:** plain div → RAC ProgressBar

| Old part | New part | Note |
|---|---|---|
| Progress (single component) | Progress, ProgressTrack, ProgressIndicator, ProgressLabel, ProgressValue | Composable parts; wraps RAC ProgressBar. |

| Old prop | New prop | Values (old → new) | Auto | Note |
|---|---|---|---|---|
| progress (number) | value |  | manual | Call sites change from `<Progress progress={40}/>` to `<Progress value={40}><ProgressTrack><ProgressIndicator/></ProgressTrack></Progress>`. |
| withLabel | `<ProgressLabel/>` / `<ProgressValue/>` children |  | manual |  |
| trackColor, barColor | removed — style via className on ProgressTrack/ProgressIndicator |  | manual |  |

**Removed:** `trackColor` (arbitrary color props bypass the token contract); `barColor` (same)

<a id="c-radio-input"></a>
### radio-input

File: `radio-input.tsx` · shadcn aria: `radio-group` · Ticket 08 · Automation: partial · Decisions: D05

**Engine:** native input → RAC Radio

| Old part | New part | Note |
|---|---|---|
| RadioInput | RadioGroup + RadioGroupItem (RAC RadioGroup/Radio) | Group semantics now required. |

| Old prop | New prop | Values (old → new) | Auto | Note |
|---|---|---|---|---|
| name/value/checked/onChange on each input | RadioGroup value/onChange(value) + RadioGroupItem value |  | manual |  |
| size sm\|md | kept (Tailgrids-only) |  | manual | D05 |
| disabled | isDisabled |  | auto |  |

<a id="c-range-calendar"></a>
### range-calendar

File: `range-calendar.tsx` · shadcn aria: `calendar` · Ticket 09 · Automation: partial · Decisions: D03

| Old part | New part | Note |
|---|---|---|
| RangeCalendar + 9 sub-part exports | RangeCalendar |  |

| Old prop | New prop | Values (old → new) | Auto | Note |
|---|---|---|---|---|
| disabled/readonly | isDisabled/isReadOnly |  | auto | D03 |

<a id="c-resizable"></a>
### resizable

File: `resizable.tsx` · shadcn aria: `resizable` · Ticket 12 · Automation: mostly

| Old part | New part | Note |
|---|---|---|
| ResizablePanelGroup, ResizablePanel, ResizableHandle (withHandle) | unchanged |  |

| Old prop | New prop | Values (old → new) | Auto | Note |
|---|---|---|---|---|
| withHandle | withHandle |  | auto |  |

**Notes.** Same library (react-resizable-panels); token rewrite only.

<a id="c-scroll-area"></a>
### scroll-area

File: `scroll-area.tsx` · shadcn aria: `scroll-area` · Ticket 12 · Automation: partial · Decisions: D06

**Engine:** Base UI ScrollArea (kept, D06)

| Old part | New part | Note |
|---|---|---|
| ScrollArea / ScrollAreaViewport / ScrollBar | ScrollArea | viewport and scrollbars internal |

| Old prop | New prop | Values (old → new) | Auto | Note |
|---|---|---|---|---|
| ScrollBar orientation | ScrollArea `orientation` prop |  | manual |  |

<a id="c-select"></a>
### select

File: `select.tsx` · shadcn aria: `select` · Ticket 08 · Automation: partial · Decisions: D14

| Old part | New part | Note |
|---|---|---|
| Select (label/description/errorMessage props) | Select |  |
| SelectTrigger | SelectTrigger |  |
| SelectDisplayValue as SelectValue | SelectValue |  |
| SelectContent | SelectContent |  |
| SelectItem | SelectItem |  |
| SelectSection | SelectGroup |  |
| SelectHeader | SelectLabel |  |
| SelectSeparator | SelectSeparator |  |
| SelectLabel/SelectDescription/SelectErrorMessage/SelectIndicator | FieldLabel / FieldDescription / FieldError |  |
| (none) | SelectInput, SelectEmpty, SelectList, SelectPopover |  |

| Old prop | New prop | Values (old → new) | Auto | Note |
|---|---|---|---|---|
| label, description, errorMessage (props) | children parts (Field*) |  | manual | Props → composition. |
| items + render fn | items on SelectList/children |  | manual |  |
| isDisabled/isInvalid/isRequired | unchanged (already RAC) |  | auto |  |

<a id="c-separator"></a>
### separator

File: `separator.tsx` · shadcn aria: `separator` · Ticket 06 · Automation: full

| Old part | New part | Note |
|---|---|---|
| Separator | Separator (RAC Separator) |  |

| Old prop | New prop | Values (old → new) | Auto | Note |
|---|---|---|---|---|
| orientation | orientation | horizontal\|vertical → unchanged | auto |  |

**Notes.** Uses `bg-(--border-color-base-200)` → `bg-border`.

<a id="c-sheet"></a>
### sheet

File: `sheet.tsx` · shadcn aria: `sheet` · Ticket 10 · Automation: partial · Decisions: D17

| Old part | New part | Note |
|---|---|---|
| Sheet (DialogTrigger) | SheetTrigger | Root renamed to SheetTrigger (D17). |
| SheetOverlay | (internal) | The overlay is rendered by Sheet. |
| SheetContent | removed — folded into Sheet | Sheet takes side/showCloseButton/className. |
| SheetHeader / SheetTitle / SheetDescription / SheetFooter / SheetClose | unchanged | SheetTitle uses Heading slot=title, SheetDescription uses Text slot=description. |
| SheetBody | removed | plain children; make the scroll area flex-1 overflow-y-auto |

| Old prop | New prop | Values (old → new) | Auto | Note |
|---|---|---|---|---|
| side right\|left\|top\|bottom | side on Sheet | right → right; left → left; top → top; bottom → bottom | auto |  |
| SheetContent side/showCloseButton | moved to Sheet |  | manual | SheetContent is removed; the props move to Sheet. |
| SheetBody (part) | removed — plain children |  | manual | D17. |

**Removed:** `SheetContent` (folded into Sheet (D17)); `SheetBody` (plain children (D17)); `SheetOverlay` (internal (D17))

**Notes.** D17: SheetTrigger is the root and Sheet owns the overlay and panel; SheetContent and SheetBody are removed.

<a id="c-sidebar"></a>
### sidebar

File: `sidebar.tsx` · shadcn aria: `sidebar` · Ticket 13 · Automation: partial · Decisions: D12

| Old part | New part | Note |
|---|---|---|
| Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarMenuSub, SidebarMenuSubButton, SidebarMenuSubItem, SidebarProvider, SidebarTrigger, useIsMobile | + SidebarGroupAction, SidebarInput, SidebarInset, SidebarMenuAction, SidebarMenuBadge, SidebarMenuSkeleton, SidebarRail, SidebarSeparator, useSidebar |  |

| Old prop | New prop | Values (old → new) | Auto | Note |
|---|---|---|---|---|
| SidebarMenuButton isActive/tooltip | unchanged |  | auto |  |
| variant default\|outline, size default\|sm\|lg | unchanged |  | auto |  |
| SidebarTrigger onClick | onPress |  | manual | onClick was removed from SidebarTrigger; use React Aria's onPress with the same handler. |

**Notes.** Uses `--sidebar-*` CSS vars, shipped with the docs page and written by the CLI (ticket 13). The v3 `hsl(var(--sidebar-border))` bug is fixed by using `var(--sidebar-border)` directly. Parts, `variant`, `size`, `isActive` and `tooltip` props are unchanged; `SidebarTrigger` now uses React Aria `onPress` instead of `onClick`. Customized copies are reported.

<a id="c-skeleton"></a>
### skeleton

File: `skeleton.tsx` · shadcn aria: `skeleton` · Ticket 06 · Automation: full

| Old part | New part | Note |
|---|---|---|
| Skeleton | Skeleton (`data-slot="skeleton"`, `animate-pulse rounded-md bg-muted`) |  |

**Notes.** Only token change (`bg-skeleton-gradient-50`→`bg-muted`) and `animate-pulse-custom`→`animate-pulse`. Default shape `h-3 rounded-full` stays Tailgrids visual.

<a id="c-slider"></a>
### slider

File: `slider.tsx` · shadcn aria: `slider` · Ticket 08 · Automation: partial · Decisions: D13

**Engine:** react-aria hooks → RAC Slider components

| Old part | New part | Note |
|---|---|---|
| Slider (hooks-based) | Slider (RAC Slider/SliderTrack/SliderThumb; parts `slider-track`, `slider-range`, `slider-thumb`) |  |

| Old prop | New prop | Values (old → new) | Auto | Note |
|---|---|---|---|---|
| thumbLabels | aria-label per SliderThumb |  | manual |  |
| thumbValueType hidden\|text\|tooltip | kept (Tailgrids-only) |  | manual | D13 |
| isDisabled | isDisabled |  | auto | already RAC |

<a id="c-social-button"></a>
### social-button

File: `social-button.tsx` · shadcn aria: **none** (Tailgrids-only) · Ticket 06 · Automation: partial · Decisions: D01, D13

| Old part | New part | Note |
|---|---|---|
| SocialButton | SocialButton (composes new Button) |  |

| Old prop | New prop | Values (old → new) | Auto | Note |
|---|---|---|---|---|
| (inherits Button props) | (inherits Button props) | appearance="outline" → unchanged (kept, D01); `variant="primary"`→`default`, `danger`→`destructive`, `iconOnly`/size as Button | auto | Follows Button mapping. |

**Notes.** Deviation: the mapping originally said `appearance="outline"`→`variant="outline"`; D01 keeps `appearance`, so SocialButton still composes `<Button appearance="outline">`. Call-site rules mirror Button. `appearance="fill"` becomes `appearance="default"` (not removed) because SocialButton defaults to `outline`.

<a id="c-spinner"></a>
### spinner

File: `spinner/index.tsx + default|dotted|dotted-round.tsx` · shadcn aria: `spinner` · Ticket 06 · Automation: manual · Decisions: D13

| Old part | New part | Note |
|---|---|---|
| Spinner | Spinner |  |

| Old prop | New prop | Values (old → new) | Auto | Note |
|---|---|---|---|---|
| size (sm\|md\|lg…) | className size utilities (`size-4` default); `size` prop kept as Tailgrids convenience |  | manual | shadcn Spinner takes only className. |
| variant files default\|dotted\|dotted-round | kept as Tailgrids-only variants |  | manual | Decide whether to keep three styles (D13). |

**Notes.** Uses `var(--color-primary-500)` and `var(--border-color-base-100)` → `var(--primary)` / `var(--border)` (css-var refs table). Not codemod-ready: a spinner copy is four files (`spinner/index.tsx`, `default`, `dotted`, `dotted-round`) and `migrate` replaces one file by basename, so it cannot detect or replace the set; the `Spinner` call-site API is unchanged (`aria-label` added). Re-add with `tailgrids add spinner --overwrite`.

<a id="c-table"></a>
### table

File: `table.tsx` · shadcn aria: `table` · Ticket 12 · Automation: partial

| Old part | New part | Note |
|---|---|---|
| TableRoot | Table (+ `table-container` wrapper) |  |
| TableHeader | TableHeader |  |
| TableBody | TableBody |  |
| TableHead | TableHead |  |
| TableRow | TableRow |  |
| TableCell | TableCell |  |
| (none) | TableFooter, TableCaption |  |

| Old prop | New prop | Values (old → new) | Auto | Note |
|---|---|---|---|---|
| TableRoot fullBleed | className |  | manual |  |

**Removed:** `fullBleed` (shadcn Table has none (container-level className))

<a id="c-tabs"></a>
### tabs

File: `tabs.tsx` · shadcn aria: `tabs` · Ticket 11 · Automation: partial · Decisions: D07

**Engine:** custom context + state → RAC Tabs

| Old part | New part | Note |
|---|---|---|
| TabRoot | Tabs (RAC Tabs, `data-slot="tabs"`) |  |
| TabList | TabsList (`variant default\|line`) |  |
| TabTrigger | TabsTrigger (RAC Tab) |  |
| TabContent | TabsContent (RAC TabPanel) |  |

| Old prop | New prop | Values (old → new) | Auto | Note |
|---|---|---|---|---|
| TabRoot defaultValue | defaultSelectedKey |  | auto | RAC naming |
| TabTrigger value / TabContent value | id |  | auto |  |
| variant (root) | TabsList variant | default → default; minimal → line | auto | Moves to TabsList |
| direction | orientation | vertical\|horizontal → same values | auto |  |
| TabTrigger icon / badge | children |  | manual |  |

**Notes.** Rebuilt on RAC `Tabs`/`TabList`/`Tab`/`TabPanel` (D07) with shadcn part names and `data-slot`. `variant` (`default` | `line`, was `minimal`) is accepted on `Tabs` as a Tailgrids convenience and forwarded to `TabsList`/`TabsTrigger`; `TabsList` also takes it directly. `direction` becomes RAC `orientation`, `defaultValue` becomes `defaultSelectedKey`, and the trigger/panel `value` becomes `id`. The v3 `icon`/`badge` props on `TabTrigger` move to children (manual).

<a id="c-text-area"></a>
### text-area

File: `text-area.tsx` · shadcn aria: `textarea` · Ticket 07 · Automation: partial · Decisions: D04

| Old part | New part | Note |
|---|---|---|
| TextArea | Textarea (RAC TextArea) | Name changes `TextArea`→`Textarea` (shadcn casing) |

| Old prop | New prop | Values (old → new) | Auto | Note |
|---|---|---|---|---|
| state | error → isInvalid/aria-invalid; success → `state="success"` kept; both also read from Field context | error → isInvalid; success → state="success" (kept) | manual | D04 |
| rows (default 4) | rows (default 3 in shadcn; keep 4) |  | auto |  |

<a id="c-text-field"></a>
### text-field

File: `text-field.tsx` · shadcn aria: **none** (Tailgrids-only) · Ticket 07 · Automation: partial · Decisions: D03, D14

| Old part | New part | Note |
|---|---|---|
| TextField | TextField (RAC TextField, thin wrapper) | shadcn aria has no TextField; RAC `TextField` is used directly with `Field*` parts. |

| Old prop | New prop | Values (old → new) | Auto | Note |
|---|---|---|---|---|
| invalid | isInvalid |  | auto | D03 |
| required | isRequired |  | auto | D03 |
| disabled | isDisabled |  | auto | D03 |
| readOnly | isReadOnly |  | auto | D03 |
| orientation | removed → `Field orientation` |  | manual |  |

**Notes.**  Ticket 07: also gains the Tailgrids-only `state="success"` (read by composed Input/Textarea via `group-data-[state=success]/field`).

<a id="c-time-field"></a>
### time-field

File: `time-field.tsx` · shadcn aria: **none** (Tailgrids-only) · Ticket 09 · Automation: partial · Decisions: D03, D13

| Old part | New part | Note |
|---|---|---|
| TimeField | TimeField (RAC) with `DateInput`/`DateSegment` |  |

| Old prop | New prop | Values (old → new) | Auto | Note |
|---|---|---|---|---|
| invalid/required/disabled/readOnly | isInvalid/isRequired/isDisabled/isReadOnly |  | auto | D03 |
| orientation | removed → Field |  | manual |  |

<a id="c-time-picker"></a>
### time-picker

File: `time-picker.tsx` · shadcn aria: **none** (Tailgrids-only) · Ticket 09 · Automation: partial · Decisions: D13

| Old part | New part | Note |
|---|---|---|
| TimePicker | TimePicker |  |
| TimePickerTrigger | TimePickerTrigger |  |

**Notes.** Tailgrids-only; uses react-stately.

<a id="c-toast"></a>
### toast

File: `toast.tsx` · shadcn aria: **none** (Tailgrids-only) · Ticket 10 · Automation: partial · Decisions: D13

**Engine:** Raw components with Sonner (D06)

| Old part | New part | Note |
|---|---|---|
| Toast | Toast | unchanged props; data-slot=toast |
| AvatarToast | AvatarToast | unchanged |
| (none) | Toaster | new: Sonner wrapper for stacked notifications |

| Old prop | New prop | Values (old → new) | Auto | Note |
|---|---|---|---|---|
| variant success\|error\|info\|warning\|default | variant success\|error\|info\|warning\|default (unchanged) | default → default; success → success; error → error; info → info; warning → warning | auto | Values unchanged; status token classes become semantic tints. |
| Toast / AvatarToast | unchanged |  | auto |  |

**Notes.** D06: raw components built with Sonner; Toast/AvatarToast props unchanged, Toaster added. Ticket file (10-batch-overlays) puts toast in this batch.

<a id="c-switch"></a>
### switch

File: `switch.tsx` · shadcn aria: `switch` · Ticket 08 · Automation: partial · Decisions: D05

**Engine:** native input → RAC Switch

| Old part | New part | Note |
|---|---|---|
| Toggle (native input + custom box) | Switch (RAC Switch; `switch-track` + `switch-thumb`; children = label) | Rename: Tailgrids `Toggle` is shadcn `Switch`. shadcn `Toggle`/`ToggleGroup` (pressable buttons) are different components. |

| Old prop | New prop | Values (old → new) | Auto | Note |
|---|---|---|---|---|
| size sm\|md | size sm\|default | md → default | auto |  |
| label | children |  | manual | Pass the label as children; `aria-label` still works for label-less switches. |
| checked/onChange | isSelected/onChange(isSelected) |  | manual | Event signature changes (boolean, not event). |
| disabled | isDisabled |  | auto |  |
| (none) | variant default\|new |  | auto | New Tailgrids-only variant; design per TailAdmin v2.5 Figma (D05). |

**Notes.** Rename: `Toggle` → `Switch` (file `toggle.tsx` → `switch.tsx`);; the codemod reports `Toggle` copies and call sites (see the `toggle` row). `variant="new"` is the Tailgrids-only TailAdmin v2.5 design, checked against Figma node 2499-31600: track 44x20 (sm) / 52x24 (default), radius 12, padding 1.5px / 2px, thumb a white pill 26x17 / 30x20 with the Figma two-layer shadow, off `bg-input` (hover gray-300), on `bg-primary` (hover `/70`). The `default` variant keeps the v3 geometry (h-5/w-9, h-6/w-11). Deviation: Figma shows a darker brand-600 for hover-on; the code uses `bg-primary/70` per D09.

<a id="c-toggle"></a>
### toggle

File: `toggle.tsx` · shadcn aria: **none** (Tailgrids-only) · Ticket 08 · Automation: partial · Decisions: D05

**Engine:** native input + custom box (replaced by Switch)

| Old part | New part | Note |
|---|---|---|
| Toggle (native input + custom box) | renamed — Switch (`switch.tsx`) | D05: renamed `Switch`. No registry source ships under the old name. |

**Removed:** `Toggle` (Renamed Switch (D05))

**Notes.** Renamed in v3.1 (D05). The codemod replaces a pristine `toggle.tsx` copy with the v3.1 `switch.tsx` (the old file is removed); a customised copy is kept and Switch is installed next to it. Either way imports are repointed to `switch` and call sites are rewritten (`Toggle` → `Switch`, `checked` → `isSelected`, `defaultChecked` → `defaultSelected`, `disabled` → `isDisabled`, `label` → children, `size="md"` → `"default"`); `onChange`, which now receives a boolean, is reported per call site. Props are documented on the `switch` row.

<a id="c-tooltip"></a>
### tooltip

File: `tooltip.tsx` · shadcn aria: `tooltip` · Ticket 10 · Automation: partial · Decisions: D11, D06

**Engine:** floating-ui → RAC Tooltip (D06)

| Old part | New part | Note |
|---|---|---|
| Tooltip (root/state) | TooltipTrigger (root) | Structure inverts: TooltipTrigger is the root. |
| TooltipTrigger | TooltipTrigger | Wraps the trigger element + content. |
| TooltipContent | Tooltip | Tooltip is the content now. |

| Old prop | New prop | Values (old → new) | Auto | Note |
|---|---|---|---|---|
| placement/open/onOpenChange/initialOpen | placement on Tooltip; isOpen/onOpenChange/defaultOpen/delay on TooltipTrigger | open → isOpen; initialOpen → defaultOpen | manual | Props move between parts; the codemod reports each tooltip call site. |
| asChild | removed |  | auto | TooltipTrigger wraps its first child in Focusable automatically. |

**Removed:** `TooltipContent` (renamed to Tooltip (content)); `asChild` (TooltipTrigger renders its first child directly)

**Notes.** D06/D11: floating-ui → React Aria; the Tailgrids popover look is kept. Structure inverts (TooltipTrigger root, Tooltip content); call sites are reported.

<a id="c-search-field"></a>
### search-field

File: `search-field.tsx` · shadcn aria: **none** (Tailgrids-only) · Ticket 07 · Automation: partial · Decisions: D03, D13

**Engine:** RAC SearchField, used as-is

| Old part | New part | Note |
|---|---|---|
| SearchField | SearchField | same as React Aria's SearchField |

| Old prop | New prop | Values (old → new) | Auto | Note |
|---|---|---|---|---|
| invalid/required/disabled/readOnly wrappers, orientation | React Aria SearchField props (isInvalid, isRequired, isDisabled, isReadOnly) |  | auto | Maintainer: keep search-field the same as React Aria's search field (D03); layout comes from Field. |

**Notes.** Not yet committed upstream when the table was drafted; added after review. Ticket 07: plain React Aria SearchField with the Tailgrids `state` success variant (D04); codemod mirrors text-field (`invalid/required/disabled/readOnly` → `is*`, `orientation` reported). No v3 release shipped it, so the single pristine hash is the pre-07 development copy.

## 3. Token mapping

Every old token referenced by a core component (`apps/docs/src/registry/core`). `{p}` = utility prefix, `{v}` = variant chain (see How to read). Old values are the v3 light/dark values, for traceability only; final new values are fixed by ticket 02.

| Old token | Old light / dark | New (default) | Per-prefix / per-component overrides | Auto | Used by | Reason |
|---|---|---|---|---|---|---|
| `alert-danger-background` | #fef2f2 / #ef44440d | `{p}-destructive/10 dark:{p}-destructive/15` |  | auto | alert | Alert surface = tint. (D08) |
| `alert-danger-border` | #fecaca / #7f1d1d | `{p}-destructive/30` |  | auto + review | alert | Alert border = tint (old tone-200 border). (D08) |
| `alert-danger-icon-background` | #dc2626 / #dc2626 | `{p}-destructive` |  | auto | alert | Indicator fill (text on it: `destructive-foreground`). (D08) |
| `alert-danger-title` | #991b1b / #ef4444 | `{p}-destructive` |  | auto | alert | Title color = main color (tint rule). (D08) |
| `alert-default-background` | #f9fafb / #6b72801a | `{p}-muted/50` |  | auto + review | alert |  (D08) |
| `alert-default-border` | #e5e7eb / #111827 | `{p}-border` |  | auto | alert |  (D08) |
| `alert-default-icon-background` | #6b7280 / #6b7280 | `{p}-muted-foreground` |  | auto | alert |  (D08) |
| `alert-default-title` | #1f2937 / #d1d5db | `{p}-title` |  | auto | alert |  (D08) |
| `alert-info-background` | #f0f9ff / #0ea5e90d | `{p}-info/10 dark:{p}-info/15` |  | auto | alert | Alert surface = tint. (D08) |
| `alert-info-border` | #bae6fd / #0c4a6e | `{p}-info/30` |  | auto + review | alert | Alert border = tint (old tone-200 border). (D08) |
| `alert-info-icon-background` | #0ea5e9 / #0284c7 | `{p}-info` |  | auto | alert | Indicator fill (text on it: `info-foreground`). (D08) |
| `alert-info-title` | #075985 / #0ea5e9 | `{p}-info` |  | auto | alert | Title color = main color (tint rule). (D08) |
| `alert-success-background` | #f0fdf4 / #22c55e0d | `{p}-success/10 dark:{p}-success/15` |  | auto | alert | Alert surface = tint. (D08) |
| `alert-success-border` | #bbf7d0 / #14532d | `{p}-success/30` |  | auto + review | alert | Alert border = tint (old tone-200 border). (D08) |
| `alert-success-icon-background` | #16a34a / #16a34a | `{p}-success` |  | auto | alert | Indicator fill (text on it: `success-foreground`). (D08) |
| `alert-success-title` | #166534 / #16a34a | `{p}-success` |  | auto | alert | Title color = main color (tint rule). (D08) |
| `alert-warning-background` | #fefce8 / #eab3080d | `{p}-warning/10 dark:{p}-warning/15` |  | auto | alert | Alert surface = tint. (D08) |
| `alert-warning-border` | #fef08a / #713f12 | `{p}-warning/30` |  | auto + review | alert | Alert border = tint (old tone-200 border). (D08) |
| `alert-warning-icon-background` | #eab308 / #ca8a04 | `{p}-warning` |  | auto | alert | Indicator fill (text on it: `warning-foreground`). (D08) |
| `alert-warning-title` | #854d0e / #eab308 | `{p}-warning` |  | auto | alert | Title color = main color (tint rule). (D08) |
| `background-100` | #ffffff / #111827 | `{p}-background` | alert-dialog: bg `bg-popover`, fill `fill-popover`<br>dialog: bg `bg-popover`, fill `fill-popover`<br>popover: bg `bg-popover`, fill `fill-popover`<br>sheet: bg `bg-popover`, fill `fill-popover`<br>drawer: bg `bg-popover`, fill `fill-popover`<br>tooltip: bg `bg-popover`, fill `fill-popover`<br>toast: bg `bg-popover`, fill `fill-popover`<br>calendar: bg `bg-popover`, fill `fill-popover`<br>range-calendar: bg `bg-popover`, fill `fill-popover`<br>sidebar: bg `bg-sidebar`<br>accordion: bg `bg-background` | auto + review | accordion, alert-dialog, calendar, dialog, drawer, popover, range-calendar, sheet, sidebar, toast, tooltip | Default page-level surface → `background`; floating surfaces → `popover`; sidebar → `sidebar` (ticket 13). (D12) |
| `background-50` | #ffffff / #030712 | `{p}-background` | calendar: bg `bg-popover`<br>range-calendar: bg `bg-popover`<br>command: bg `bg-popover`<br>hover-card: bg `bg-popover`<br>menubar: bg `bg-popover`<br>time-picker: bg `bg-popover` | auto + review | avatar, calendar, command, hover-card, menubar, range-calendar, time-picker | Same role as background-100 (old light/dark values differ slightly). Floating surfaces → `popover`; avatar ring → `ring-background`. |
| `background-soft-100` | #f3f4f6 / #111827 | `{p}-muted` | command: bg `bg-accent`<br>pagination: bg `bg-accent`<br>scroll-area: bg `bg-muted` | auto | chart, command, list, pagination, scroll-area, tabs | Light gray surface (#f3f4f6) → `muted`. Hover/active on interactive items → `accent`. |
| `background-soft-200` | #f3f4f6 / #1f2937 | `{p}-accent` |  | auto | command, range-calendar, sidebar | Hover/focus/selected highlight → `accent`. |
| `background-soft-50` | #f9fafb / #111827 | `{p}-muted/50` |  | auto + review | accordion, chart, drawer, otp-input, sheet, sidebar, text-area | Very light gray surface (#f9fafb): tint of `muted` (gray-100 at 50%). |
| `background-soft-500` | #d1d5db / #374151 | `{p}-border` |  | auto + review | otp-input, scroll-area | Scrollbar thumb / OTP separator (#d1d5db) → `border` (gray-200); may need `input` (gray-300) if too faint. |
| `badge-blue-background` | #eff6ff / #3b82f626 | `{p}-blue-50 dark:{p}-blue-500/15` |  | auto | badge | Decorative color: Tailwind palette in component (spec). (D10) |
| `badge-blue-icon-color` | #3b82f6 / #60a5fa | `{p}-blue-500 dark:{p}-blue-400` |  | auto | badge |  (D10) |
| `badge-blue-text` | #1d4ed8 / #3b82f6 | `{p}-blue-700 dark:{p}-blue-400` |  | auto | badge | Old light text = palette 700-class; dark = 400-class. (D10) |
| `badge-cyan-background` | #ecfeff / #06b6d426 | `{p}-cyan-50 dark:{p}-cyan-500/15` |  | auto | badge | Decorative color: Tailwind palette in component (spec). (D10) |
| `badge-cyan-icon-color` | #06b6d4 / #22d3ee | `{p}-cyan-500 dark:{p}-cyan-400` |  | auto | badge |  (D10) |
| `badge-cyan-text` | #0e7490 / #06b6d4 | `{p}-cyan-700 dark:{p}-cyan-400` |  | auto | badge | Old light text = palette 700-class; dark = 400-class. (D10) |
| `badge-error-background` | #fef2f2 / #ef444426 | `{p}-destructive/10 dark:{p}-destructive/15` |  | auto | badge | Semantic status badge = tint. (D10) |
| `badge-error-icon-color` | #ef4444 / #f87171 | `{p}-destructive` |  | auto | badge |  (D10) |
| `badge-error-text` | #b91c1c / #ef4444 | `{p}-destructive` |  | auto | badge |  (D10) |
| `badge-neutral-background` | #f3f4f6 / #4b5563 | `{p}-muted` |  | auto | badge | Neutral gray badge → `muted`. (D10) |
| `badge-neutral-icon-color` | #6b7280 / #e5e7eb | `{p}-muted-foreground` |  | auto | badge |  (D10) |
| `badge-neutral-text` | #374151 / #e5e7eb | `{p}-foreground` |  | auto | badge |  (D10) |
| `badge-orange-background` | #fff7ed / #f9731626 | `{p}-orange-50 dark:{p}-orange-500/15` |  | auto | badge | Decorative color: Tailwind palette in component (spec). (D10) |
| `badge-orange-icon-color` | #f97316 / #fb923c | `{p}-orange-500 dark:{p}-orange-400` |  | auto | badge |  (D10) |
| `badge-orange-text` | #c2410c / #f97316 | `{p}-orange-700 dark:{p}-orange-400` |  | auto | badge | Old light text = palette 700-class; dark = 400-class. (D10) |
| `badge-pink-background` | #fdf2f8 / #ec489926 | `{p}-pink-50 dark:{p}-pink-500/15` |  | auto | badge | Decorative color: Tailwind palette in component (spec). (D10) |
| `badge-pink-icon-color` | #ec4899 / #f472b6 | `{p}-pink-500 dark:{p}-pink-400` |  | auto | badge |  (D10) |
| `badge-pink-text` | #be185d / #ec4899 | `{p}-pink-700 dark:{p}-pink-400` |  | auto | badge | Old light text = palette 700-class; dark = 400-class. (D10) |
| `badge-primary-background` | #eff3ff / #3758f926 | `{p}-primary/10 dark:{p}-primary/15` |  | auto | badge | Badge tint. (D10) |
| `badge-primary-icon-color` | #3758f9 / #5e84fc | `{p}-primary` |  | auto | badge |  (D10) |
| `badge-primary-text` | #3758f9 / #5e84fc | `{p}-primary` |  | auto | badge |  (D10) |
| `badge-purple-background` | #faf5ff / #a855f726 | `{p}-purple-50 dark:{p}-purple-500/15` |  | auto | badge | Decorative color: Tailwind palette in component (spec). (D10) |
| `badge-purple-icon-color` | #a855f7 / #c084fc | `{p}-purple-500 dark:{p}-purple-400` |  | auto | badge |  (D10) |
| `badge-purple-text` | #7e22ce / #a855f7 | `{p}-purple-700 dark:{p}-purple-400` |  | auto | badge | Old light text = palette 700-class; dark = 400-class. (D10) |
| `badge-rose-background` | #fff1f2 / #f43f5e26 | `{p}-rose-50 dark:{p}-rose-500/15` |  | auto | badge | Decorative color: Tailwind palette in component (spec). (D10) |
| `badge-rose-icon-color` | #f43f5e / #fb7185 | `{p}-rose-500 dark:{p}-rose-400` |  | auto | badge |  (D10) |
| `badge-rose-text` | #be123c / #f43f5e | `{p}-rose-700 dark:{p}-rose-400` |  | auto | badge | Old light text = palette 700-class; dark = 400-class. (D10) |
| `badge-sky-background` | #f0f9ff / #0ea5e926 | `{p}-sky-50 dark:{p}-sky-500/15` |  | auto | badge | Decorative color: Tailwind palette in component (spec). (D10) |
| `badge-sky-icon-color` | #0ea5e9 / #38bdf8 | `{p}-sky-500 dark:{p}-sky-400` |  | auto | badge |  (D10) |
| `badge-sky-text` | #0369a1 / #0ea5e9 | `{p}-sky-700 dark:{p}-sky-400` |  | auto | badge | Old light text = palette 700-class; dark = 400-class. (D10) |
| `badge-success-background` | #f0fdf4 / #22c55e26 | `{p}-success/10 dark:{p}-success/15` |  | auto | badge | Semantic status badge = tint. (D10) |
| `badge-success-icon-color` | #22c55e / #4ade80 | `{p}-success` |  | auto | badge |  (D10) |
| `badge-success-text` | #15803d / #22c55e | `{p}-success` |  | auto | badge |  (D10) |
| `badge-violet-background` | #f5f3ff / #8b5cf626 | `{p}-violet-50 dark:{p}-violet-500/15` |  | auto | badge | Decorative color: Tailwind palette in component (spec). (D10) |
| `badge-violet-icon-color` | #8b5cf6 / #a78bfa | `{p}-violet-500 dark:{p}-violet-400` |  | auto | badge |  (D10) |
| `badge-violet-text` | #6d28d9 / #8b5cf6 | `{p}-violet-700 dark:{p}-violet-400` |  | auto | badge | Old light text = palette 700-class; dark = 400-class. (D10) |
| `badge-warning-background` | #fffbeb / #f59e0b26 | `{p}-warning/10 dark:{p}-warning/15` |  | auto | badge | Semantic status badge = tint. (D10) |
| `badge-warning-icon-color` | #f59e0b / #fbbf24 | `{p}-warning` |  | auto | badge |  (D10) |
| `badge-warning-text` | #b45309 / #f59e0b | `{p}-warning` |  | auto | badge |  (D10) |
| `base-100` | #e5e7eb / #111827 | `{p}-border` |  | auto | accordion, alert-dialog, calendar, collapsible, combobox, date-field, dialog, drawer, input, menubar, native-select, navigation-menu, otp-input, range-calendar, select, sheet, time-picker | Default hairline border → `border`. |
| `base-200` | #e5e7eb / #374151 | `{p}-border` |  | auto | accordion, checkbox, sidebar, table, tabs, text-area, toast | Default hairline border → `border`. |
| `base-300` | #d1d5db / #1f2937 | `{p}-input` | drawer: bg `bg-muted-foreground` | auto | combobox, date-field, drawer, input, input-group, native-select, otp-input, radio-input | Form-control border (gray-300) → `input`. `hover:bg-base-300` in drawer handle is a bug in v3 → see foreground-soft-50. |
| `base-50` | #f3f4f6 / #1f2937 | `{p}-border/50` | checkbox: border `border-input` | auto + review | accordion, checkbox, hover-card | Faintest border (gray-100) → `border` at 50%. Disabled variants follow the disabled convention. |
| `button-disabled-background` | #f3f4f6 / #1f2937 | `{v}:opacity-50` |  | auto | button | Disabled convention. (D15) |
| `button-disabled-text` | #9ca3af / #4b5563 | `{v}:opacity-50` |  | auto | button | Disabled convention. (D15) |
| `button-error-background` | #dc2626 / #dc2626 | `{p}-destructive` |  | auto | button | Solid red → `destructive`. (D01) |
| `button-error-focus-ring` | rgba(220, 38, 38, 0.2) / rgba(220, 38, 38, 0.2) | `{p}-destructive/20` |  | auto | button |  |
| `button-error-hover-background` | #b91c1c / #b91c1c | `{p}-destructive/70` |  | auto + review | button |  (D09) |
| `button-error-outline-background` | #fef2f2 / #ef44440d | `{p}-destructive/10 dark:{p}-destructive/15` |  | auto | button | Tint (spec example). (D01) |
| `button-error-outline-border` | #ef4444 / #7f1d1d | `{p}-destructive` |  | auto | button | Dark old value #7f1d1d (darker); Figma check. |
| `button-error-outline-focus-ring` | rgba(220, 38, 38, 0.2) / rgba(220, 38, 38, 0.2) | `{p}-destructive/20` |  | auto | button |  |
| `button-error-outline-hover-background` | #fecaca / #ef444426 | `{p}-destructive/30` |  | auto + review | button | Hover on tint; hover variant is prepended to each emitted class (`hover:bg-… hover:dark:bg-…`). |
| `button-error-outline-hover-text` | #b91c1c / #f87171 | `{p}-destructive/70` |  | auto | button |  |
| `button-error-outline-text` | #b91c1c / #ef4444 | `{p}-destructive/70` |  | auto | button | Text on tint uses the main color (glossary). |
| `button-error-text` | #ffffff / #ffffff | `{p}-destructive-foreground` |  | auto | button |  |
| `button-ghost-hover-background` | #f3f4f6 / #111827 | `{p}-accent` |  | auto | button |  |
| `button-ghost-hover-text` | #6b7280 / #d1d5db | `{p}-accent-foreground` |  | auto | button |  |
| `button-ghost-text` | #9ca3af / #6b7280 | `{p}-muted-foreground` |  | auto | button | Ghost label. |
| `button-group-primary-hover-background` | #3758f9 / #3758f9 | `{p}-primary` |  | auto | button-group |  (D16) |
| `button-group-primary-hover-text` | #ffffff / #ffffff | `{p}-primary-foreground` |  | auto | button-group |  (D16) |
| `button-group-primary-text` | #3758f9 / #3758f9 | `{p}-primary` |  | auto | button-group | Segmented primary label. (D16) |
| `button-outline-background` | #ffffff / #111827 | `{p}-background` |  | auto | button, button-group, pagination | Outline button fill (dark: `dark:bg-input/30` added by the component rewrite, not the codemod). |
| `button-outline-border` | #d1d5db / #1f2937 | `{p}-input` |  | auto | button, button-group, number-field, pagination | Outline/segmented border → `input`. |
| `button-outline-disabled-background` | #ffffff / #1f2937 | `{v}:opacity-50` |  | auto | button, collapsible | Disabled convention. (D15) |
| `button-outline-disabled-border` | #f3f4f6 / #1f2937 | `{v}:opacity-50` |  | auto | button | Disabled convention. (D15) |
| `button-outline-disabled-text` | #9ca3af / #4b5563 | `{v}:opacity-50` |  | auto | button | Disabled convention. (D15) |
| `button-outline-focus-ring` | rgba(152, 162, 179, 0.14) / rgba(152, 162, 179, 0.14) | `{p}-border` |  | auto + review | button | Neutral controls use `ring-border` (spec). |
| `button-outline-hover-background` | #f3f4f6 / #111827 | `{p}-accent` |  | auto | button, button-group, number-field |  |
| `button-outline-hover-text` | #111827 / #f3f4f6 | `{p}-accent-foreground` |  | auto | button, button-group |  |
| `button-outline-text` | #1f2937 / #e5e7eb | `{p}-title` | link: text `text-foreground` | auto + review | button, button-group, link | Outline label (gray-800) → `title`; in `link` → `text-foreground`. |
| `button-primary-background` | #3758f9 / #3758f9 | `{p}-primary` |  | auto | button | Button primary fill. (D01) |
| `button-primary-focus-ring` | rgba(55, 88, 249, 0.2) / rgba(55, 88, 249, 0.2) | `{p}-ring/20` |  | auto | button, calendar, number-field, range-calendar | Focus ring tint (`ring-4 ring-ring/20`). |
| `button-primary-hover-background` | #2237ee / #2237ee | `{p}-primary/70` |  | auto + review | button | Hover on solid fill → 70% of the color (Figma "Primary/Error/Success Accent" variables, #xxxxxxb2, same in light and dark). (D09) |
| `button-primary-text` | #ffffff / #ffffff | `{p}-primary-foreground` |  | auto | button |  |
| `button-success-background` | #16a34a / #16a34a | `{p}-success` |  | auto | button |  (D01) |
| `button-success-focus-ring` | rgba(22, 163, 74, 0.2) / rgba(22, 163, 74, 0.2) | `{p}-success/20` |  | auto | button |  |
| `button-success-hover-background` | #15803d / #15803d | `{p}-success/70` |  | auto + review | button |  (D09) |
| `button-success-outline-background` | #f0fdf4 / #22c55e0d | `{p}-success/10 dark:{p}-success/15` |  | auto | button |  (D01) |
| `button-success-outline-border` | #22c55e / #14532d | `{p}-success` |  | auto | button |  |
| `button-success-outline-focus-ring` | rgba(22, 163, 74, 0.2) / rgba(22, 163, 74, 0.2) | `{p}-success/20` |  | auto | button |  |
| `button-success-outline-hover-background` | #bbf7d0 / #22c55e26 | `{p}-success/30` |  | auto + review | button |  |
| `button-success-outline-text` | #15803d / #22c55e | `{p}-success/70` |  | auto | button |  |
| `button-success-text` | #ffffff / #ffffff | `{p}-success-foreground` |  | auto | button |  |
| `card-background-50` | #ffffff / #030712 | `{p}-card` |  | auto | card, collapsible | Card surface → `card`. |
| `checkbox-background` | #ffffff / #ffffff00 | `{p}-background dark:{p}-input/30` |  | auto | checkbox, radio-input | Unchecked control fill. |
| `checkbox-checked-background` | #3758f9 / #3758f9 | `{p}-primary` |  | auto | checkbox, radio-input | Checked fill → `primary`. |
| `checkbox-checked-border` | #3758f9 / #3758f9 | `{p}-primary` | ring: `ring-ring` | auto | checkbox, radio-input | Checked border → `primary`; focus ring (`ring-X/20`) → `ring-ring/20`. |
| `checkbox-checked-icon-color` | #ffffff / #ffffff | `{p}-primary-foreground` |  | auto | checkbox, radio-input | Check mark / radio dot → `primary-foreground`. |
| `datepicker-selected-background` | #3758f9 / #3758f9 | `{p}-primary` |  | auto | calendar, range-calendar, time-picker | Selected date → `primary` (`/10` carries). |
| `datepicker-selected-hover-background` | #f9fafb / #ffffff0d | `{p}-accent` |  | auto | calendar, range-calendar, time-picker | Hover on unselected date → `accent`. |
| `dropdown-background` | #ffffff / #1f2937 | `{p}-popover` |  | auto | calendar, combobox, context-menu, dropdown, menubar, navigation-menu, range-calendar, select | Menu/listbox/select surface → `popover`. |
| `dropdown-divider` | #f3f4f6 / #353c49 | `{p}-border` |  | auto | context-menu, menubar | Menu divider → `border`. |
| `dropdown-hover-background` | #f3f4f6 / #374151 | `{p}-accent` |  | auto | calendar, combobox, context-menu, dropdown, menubar, navigation-menu, range-calendar, select | Menu item hover/active → `accent` (opacity suffix such as `/50` carries over). |
| `error-500` | #ef4444 / #ef4444 | `{p}-destructive` |  | auto | context-menu, toast | Status red → `destructive` (opacity suffix carries over, e.g. `/10`). |
| `foreground-soft-50` | #111827 / #f9fafb | `{p}-muted-foreground` |  | auto + review | drawer | Drawer swipe handle (near-black bar) → muted-foreground; Figma check. |
| `info-500` | #0ea5e9 / #0ea5e9 | `{p}-info` |  | auto | toast | → `info`. |
| `input-background` | #ffffff / #ffffff0d | `{p}-background dark:{p}-input/30` |  | auto | combobox, date-field, input, input-group, native-select, otp-input, text-area | Control fill → `background`; dark = `input` at 30% (≈ Figma 5% white, spec). |
| `input-disabled-text` | #d1d5db / #ffffff26 | `{v}:opacity-50` |  | auto | combobox, date-field, field, input, native-select, otp-input, select, text-area | Disabled convention: replace with `opacity-50` on the same state variant (`disabled:`/`data-disabled:`); dedupe when several disabled-* classes collapse. Do NOT carry the color. (D15) |
| `input-error` | #ef4444 / #dc2626 | `{p}-destructive` |  | auto | combobox, field, select | Error text → `destructive`. |
| `input-error-focus-border` | #ef4444 / #b91c1c | `{p}-destructive` |  | auto | combobox, date-field, input, native-select, select, text-area | Error border → `border-destructive`; ring → `ring-destructive/20` (opacity carries). |
| `input-label-text` | #374151 / #9ca3af | `{p}-foreground` |  | auto | combobox, field, select | Field labels → `foreground` (same as old text-50 role). |
| `input-placeholder-text` | #9ca3af / #6b7280 | `{p}-muted-foreground` |  | auto | combobox, date-field, input, otp-input, select, text-area | Placeholder → `muted-foreground` (shadcn convention). |
| `input-primary-focus-border` | #91aeff / #91aeff | `{p}-ring/50` | ring: `ring-ring`<br>bg: `bg-ring` | auto + review | combobox, date-field, input, input-group, native-select, otp-input, resizable, scroll-area, text-area | Brand focus border (primary-300). `border-` → `border-ring/50`; `ring-X/20` → `ring-ring/20`; `bg-X/20` → `bg-ring/20`. (D09) |
| `input-success-focus-border` | #22c55e / #15803d | `{p}-success` |  | auto | date-field, input, native-select, text-area | Success border → `border-success`; ring → `ring-success/20`. |
| `neutral-brand-color` | #465fff / #7592ff | `{p}-primary` |  | auto | tabs | Active tab text (brand). |
| `popover-border` | #e5e7eb / #374151 | `{p}-border` |  | auto | popover | Popover border → `border` (token dropped). |
| `primary-100` | #dae2ff / #dae2ff | `MANUAL` |  | manual | chart | Chart series color → `--chart-*` variables (ticket 13). (D12) |
| `primary-300` | #91aeff / #91aeff | `{p}-ring/50` | chart: `MANUAL` | auto + review | chart, checkbox, radio-input, resizable | Light brand (#91aeff): focus border on checkbox/radio/resizable → `ring` at 50%. Chart uses → manual. (D09) |
| `primary-400` | #5e84fc / #5e84fc | `{p}-ring/20` |  | auto | button | Ghost-button focus ring → standard focus ring tint. (D09) |
| `primary-50` | #eff3ff / #eff3ff | `{p}-primary/10 dark:{p}-primary/15` |  | auto | avatar, list, sidebar | Soft primary surface → tint. A `/N` suffix on this class → manual. |
| `primary-500` | #3758f9 / #3758f9 | `{p}-primary` | chart: `MANUAL` | auto | accordion, avatar, button-group, chart, collapsible, dialog, drawer, link, list, navigation-menu, sheet, sidebar, slider, tabs, toast | Brand → `primary` (opacity suffix carries over). Chart series colors → manual. |
| `primary-600` | #2237ee / #2237ee | `hover:{p}-primary/70` |  | auto + review | link | Link hover (darker brand) → `primary/70` (Figma Link/Primary/Hover = Primary Accent, confirmed in ticket 05). (D09) |
| `primary-700` | #1a25db / #1a25db | `MANUAL` |  | manual | chart | Chart series color (ticket 13). (D12) |
| `primary-900` | #1c228c / #1c228c | `MANUAL` |  | manual | chart | Chart series color (ticket 13). (D12) |
| `skeleton-gradient-50` | #e5e7eb / #ffffff26 | `{p}-muted` |  | auto | skeleton | Skeleton fill → `muted` (animation: see non-color deps). |
| `success-500` | #22c55e / #22c55e | `{p}-success` |  | auto | toast | → `success`. |
| `tab-active-background` | #ffffff / #1f2937 | `{p}-background dark:{p}-input/30` |  | auto | tabs | Active tab on muted track → `background` (dark: `input/30`). |
| `tab-secondary-active-background` | #eff3ff / #7592ff33 | `{p}-primary/10 dark:{p}-primary/15` |  | auto | tabs | Soft primary tint. |
| `text-100` | #6b7280 / #9ca3af | `{p}-muted-foreground` |  | auto + review | accordion, alert, breadcrumbs, calendar, card, collapsible, combobox, command, context-menu, dialog, drawer, dropdown, field, link, list, range-calendar, select, sheet, sidebar, table, tabs, toast | Secondary text → `muted-foreground`. (D14) |
| `text-200` | #9ca3af / #6b7280 | `{p}-muted-foreground` | breadcrumbs: bg `bg-muted-foreground/60` | auto + review | breadcrumbs, calendar, command, menubar, range-calendar, sidebar, toggle | Tertiary/placeholder text (old gray-400) collapses onto `muted-foreground` (gray-500). Slightly darker. (D14) |
| `text-50` | #374151 / #9ca3af | `{p}-foreground` |  | auto + review | calendar, card, combobox, command, context-menu, description, dropdown, field, hover-card, label, list, menubar, navigation-menu, otp-input, pagination, popover, progress, range-calendar, select, slider, toggle | Body text → `foreground` (Figma #646973, lighter than old gray-700 #374151). Visual shift; check against Figma. (D14) |
| `title-50` | #1f2937 / #ffffffcc | `{p}-title` |  | auto | accordion, breadcrumbs, calendar, card, chart, collapsible, combobox, context-menu, date-field, dialog, drawer, dropdown, input, input-group, menubar, native-select, navigation-menu, range-calendar, select, sheet, sidebar, table, tabs, text-area, time-picker, toast | Headings / strong text → `title` token. |
| `toggle-active-background` | #3758f9 / #3758f9 | `{p}-primary` | ring: `ring-ring` | auto | toggle | Switch on → `primary`; focus ring → `ring-ring/20`. |
| `toggle-default-background` | #e5e7eb / #4b5563 | `{p}-input` |  | auto + review | toggle | Switch off track (gray-200 / dark gray-600) → `input` (shadcn). |
| `toggle-disabled-background` | #f3f4f6 / #1f2937 | `{v}:opacity-50` |  | auto | toggle | Disabled convention. (D15) |
| `toggle-disabled-foreground` | #ffffff / #ffffff66 | `{v}:opacity-50` |  | auto | toggle | Disabled convention. (D15) |
| `tooltip-border` | #e5e7eb / #374151 | `{p}-border` |  | auto | tooltip | Tooltip border → `border`. |
| `tooltip-text` | #374151 / #ffffff | `{p}-popover-foreground` | slider: text `text-foreground` | auto | slider, tooltip | Tooltip text → `popover-foreground`. |
| `warning-500` | #eab308 / #eab308 | `{p}-warning` |  | auto | toast | → `warning`. |
| `white-100` | #ffffff / #ffffff | `{p}-white` | button: text `text-primary-foreground`<br>alert: text `text-primary-foreground`<br>calendar: bg `bg-background`, text `text-primary-foreground`<br>range-calendar: bg `bg-background`, text `text-primary-foreground`<br>time-picker: text `text-primary-foreground`<br>slider: bg `bg-background` | auto | alert, button, calendar, range-calendar, slider, time-picker | Text/bg on a solid colored fill. Tailwind palette `white`. Where the fill is a semantic color, prefer its `-foreground` (button, alert indicator). |

### CSS-variable references

| Reference | New | Auto | Used by | Reason |
|---|---|---|---|---|
| `--color-primary-500` | `var(--primary)` | auto | progress, spinner | Brand color. |
| `--border-color-base-50` | `var(--muted)` | auto | slider, list, checkbox | Faintest gray (track/divider); `bg-(--border-color-base-50)`→`bg-muted`, `border-(--…)`/`divide-(--…)`→`border-border/50`. |
| `--border-color-base-100` | `var(--border)` | auto | spinner, navigation-menu, dropdown, select, combobox |  |
| `--border-color-base-200` | `var(--border)` | auto | progress, field, resizable, separator |  |
| `--border-color-base-300` | `var(--input)` | auto | radio-input |  |
| `--color-chart-grid` | `var(--border)` | manual | chart | Chart variables ship with chart docs page (ticket 13). Resolved: the v3.1 chart uses `stroke-border` instead of this ref; it remains here for migrating customized copies. |
| `--color-chart-tick` | `var(--muted-foreground)` | manual | chart | Ticket 13. Resolved: the v3.1 chart uses `fill-muted-foreground` instead; kept for migrating customized copies. |
| `--color-chart-legend` | `var(--foreground)` | manual | chart | Ticket 13. Resolved: legend text uses `text-title`; kept for migrating customized copies. |
| `--sidebar-border` | `var(--sidebar-border)` | manual | sidebar | Fixed in ticket 13: `--sidebar-border` now ships in the component's `cssVars` (the `add`/`migrate` writer), so the v3 `hsl(var(--sidebar-border))` resolves. |
| `--sidebar-accent` | `var(--sidebar-accent)` | manual | sidebar | Fixed in ticket 13: `--sidebar-accent` now ships in the component's `cssVars`. |

### Non-colour theme dependencies and hard-coded values

| Item | New | Auto | Used by | Reason |
|---|---|---|---|---|
| animate-pulse-custom | animate-pulse | auto | skeleton | Custom keyframe/animation removed from the theme stylesheet. |
| shadow-xs … shadow-2xl | same class names | auto | many | Names unchanged; values come from Figma effect styles in the new theme stylesheet (ticket 02). |
| shadow-3xl (new) | n/a | auto |  | Added by ticket 02; not used by core. |
| font-sans (DM Sans) | same | auto | all | Unchanged. |
| hard-coded palette classes (bg-red-500, bg-green-500, bg-yellow-500, text-slate-50/950, border-neutral-300) | semantic: bg-destructive / bg-success / bg-warning / text-foreground / border-input | manual | avatar, slider | Not old tokens, but bypass the contract; fix in the component rework. |
| bg-[rgba(94,93,93,0.25)] backdrop (modal.tsx) | bg-black/50 (shadcn overlay) — decision with D17 | manual | modal | Arbitrary value. |
