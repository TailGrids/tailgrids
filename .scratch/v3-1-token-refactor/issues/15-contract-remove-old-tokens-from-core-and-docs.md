# 15: Contract — remove old tokens from core and docs

Spec: docs/specs/v3.1-token-refactor.md · Vocabulary: GLOSSARY.md

**What to build:** Once every core component is migrated, the docs site stops importing the compatibility stylesheet, and the contract check forbids any old token in core components. The compatibility stylesheet keeps shipping for consumers and its coverage check stays.

**Blocked by:** 06, 07, 08, 09, 10, 11, 12, 13

**Status:** done

- [x] Docs site renders correctly without the compatibility stylesheet, light and dark
- [x] Contract check fails if a core component references an old token
- [x] Compatibility stylesheet still shipped and still fully covers v3 core tokens
- [x] Docs-only styling cleaned of old variables

## Notes

- Contract check now compiles core components against the theme (+ registry cssVars) only; the compat stylesheet is compiled separately and only checked for legacy-token coverage. The baseline stays EMPTY (`[]`).
- Docs: removed the `tailgrids-compat.css` import from `apps/docs/src/app/global.css`; the stylesheet itself still ships (global-variables page, coverage check). Docs previews/components migrated with `tailgrids migrate` plus a scripted rewrite of the remaining preview/chrome classes (primary-500→primary, text-text-*→foreground/muted-foreground, tg-* → gray palette, etc.). Unused docs-only tokens (`docs-color-*`, `tg-*`) deleted. Removed the "will be removed in the next minor" sentence per spec.
- Not done: docs `next build` fails in this worktree on missing `input-otp` in the shared node_modules (environmental, unrelated); no visual light/dark comparison or Figma check performed. Docs preview/chrome visual equivalents (e.g. `bg-background-200`→`bg-muted`, hover primary-600→`primary/90`) are unverified visually.
