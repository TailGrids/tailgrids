# 16: Release — v3 branch and CLI registry pinning

Spec: docs/specs/v3.1-token-refactor.md · Vocabulary: GLOSSARY.md

**What to build:** Ship without breaking consumers who don't upgrade. Cut the `v3` branch from `main` before merging. CLI 2.0.0 reads the registry from this release's tag; a CLI 1.4.4 patch pins 1.x installs to the `v3` branch. Prepare changesets and release.

**Blocked by:** 03, 14, 15

**Status:** needs-maintainer (HITL) — branch cutting, tagging and publishing

- [ ] `v3` branch exists and matches the last v3 state of `main`
- [ ] CLI 2.0.0 fetches components from the release tag
- [ ] CLI 1.4.4 fetches components from the `v3` branch
- [ ] Manual check: `add button` with 1.4.4 yields the v3 Button; with 2.0.0 the new Button
- [ ] Manual check: `init` with 2.0.0 produces the single theme stylesheet
- [ ] Changesets prepared; product released as v3.1
