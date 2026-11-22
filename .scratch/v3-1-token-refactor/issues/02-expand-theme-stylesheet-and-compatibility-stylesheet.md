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

## Implementation notes

- Canonical: `apps/docs/content/get-started/themes/tailgrids.css`; compatibility: `tailgrids-compat.css` (159 v3 tokens used by core components, frozen in `packages/cli/scripts/legacy-tokens.json`); Pro reference: `pro-blocks.reference.css` at repo root.
- `-foreground` for destructive/success/warning/info is white: Figma has no such variable.
- The compatibility stylesheet aliases a v3 token onto a new token only when the value is identical in both modes; otherwise it keeps the v3 value per mode (`--legacy-*`).
- Docs-only legacy tokens used by previews live in the docs `global.css`.
- Google Fonts `@import` and `@plugin '@tailwindcss/forms'` are not in the canonical stylesheet.
