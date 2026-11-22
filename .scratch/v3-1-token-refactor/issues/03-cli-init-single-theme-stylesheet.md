# 03: CLI `init` installs a single theme stylesheet

Spec: docs/specs/v3.1-token-refactor.md · Vocabulary: GLOSSARY.md

**What to build:** `tailgrids init` stops asking for a light/dark theme and installs the single canonical theme stylesheet (replacing or creating the main CSS file as today). The CLI's bundled template is the same file the docs site uses — no copy that can drift.

**Blocked by:** 02

**Status:** ready-for-agent

- [ ] No theme prompt during `init`
- [ ] `init` on a scratch Next.js and Vite project produces one stylesheet with light and `.dark` values
- [ ] The CLI's template is sourced from the canonical stylesheet at build time
- [ ] Old light/dark template files removed from the CLI
