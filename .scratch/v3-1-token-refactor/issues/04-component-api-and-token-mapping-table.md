# 04: Per-component API mapping + token mapping table

Spec: docs/specs/v3.1-token-refactor.md · Vocabulary: GLOSSARY.md

**What to build:** The single mapping table that drives the codemod, the agent prompt, the migration guide and the codemod test fixtures, plus a reviewable document rendered from it.

- Token mapping: every old token used by v3 core components → new semantic token class or tint (e.g. `bg-button-error-outline-background` → `bg-destructive/10 dark:bg-destructive/15`), or "manual" with a reason.
- Component mapping, one entry per core component: shadcn React Aria counterpart (or "none"), old → new exported parts, old → new props and values, removed props, and items flagged for a design decision.

Target: structure/API from shadcn's React Aria base; visual style stays current Tailgrids/Figma; React Aria behaviour props unchanged.

**Blocked by:** None (can start immediately)

**Status:** needs-maintainer-review (HITL) — must be approved before 05 starts

**Draft deliverable:** `docs/specs/v3.1-mapping/` — `mapping.json` (single source of truth), `MAPPING.md` (rendered review copy, decisions in §1), `render.mjs`, `check.mjs` (`node docs/specs/v3.1-mapping/check.mjs` verifies coverage of every core component and every old token used by core).

- [x] Machine-readable table covering every old token referenced by core components (draft — pending maintainer review)
- [x] One entry per core component, including those with no shadcn counterpart (draft — pending maintainer review)
- [x] Each mapping row marked as codemod-automatable or manual (draft — pending maintainer review)
- [x] Flagged decisions listed in one place for review (draft — pending maintainer review)
- [ ] Maintainer approval recorded
