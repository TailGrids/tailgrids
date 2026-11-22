# 02: Expand — new theme stylesheet + compatibility stylesheet

Spec: docs/specs/v3.1-token-refactor.md · Vocabulary: GLOSSARY.md

**What to build:** The new canonical theme stylesheet, and alongside it the compatibility stylesheet so nothing breaks yet. The docs site switches to the canonical stylesheet (plus compatibility) with next-themes using the `.dark` class, and every docs page renders as before while dark mode now toggles at runtime. Pro block tokens move to an unshipped reference stylesheet at the repo root.

Theme stylesheet contents (values from Figma "New Variable" collection, oklch):
background, foreground, title, card(+fg), popover(+fg), primary(+fg), secondary(+fg), muted(+fg), accent(+fg), destructive(+fg), success(+fg), warning(+fg), info(+fg), border, input (dark = white 15%), ring; `--font-sans` DM Sans; shadows xs–2xl overridden + 3xl added; blurs md/lg/xl overridden — all per Figma. No brand scale, no component tokens, no sidebar/chart vars.

**Blocked by:** 01

**Status:** ready-for-agent

- [ ] One theme stylesheet with `:root` and `.dark` values, a `dark` custom variant on `.dark`, and an inline theme mapping
- [ ] Every value traced to a Figma variable or effect style (light and dark)
- [ ] Compatibility stylesheet aliases every old token used by v3 core components onto the new tokens; Pro block tokens excluded
- [ ] Pro block tokens preserved in an unshipped reference stylesheet, excluded from the CLI build
- [ ] Docs site imports the canonical stylesheet; its separate light/dark variable set is removed; next-themes uses the class attribute
- [ ] All docs pages and previews look unchanged in light mode; dark mode toggles at runtime
- [ ] Contract check (01) runs against the canonical + compatibility stylesheets and additionally asserts compatibility coverage of every old token used by core components
