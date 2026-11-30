---
status: accepted
---

# v3.0 and v3.1 Core components live side by side on `main`

**Legacy CLI** (1.4.3) hard-codes `raw.githubusercontent.com/.../refs/heads/main/apps/docs/src/registry` and downloads `/core/*.tsx` from it, with no update check. Merging v3.1 into that path would install v3.1 components into v3.0 projects. We therefore keep v3.0 Core components at `apps/docs/src/registry/core` and put v3.1 in `apps/docs/src/registry/ui`. CLI 1.5 holds one GitHub URL per **Registry version** and picks the one named by `registryVersion` in `tailgrids.config.json` (missing means v3.0). We use no `v3.0` branch.

## Considered Options

- **Let 1.4.3 break and rely on `npm deprecate`**: rejected, because it breaks users who did nothing wrong. Docs commands used `bun x @tailgrids/cli` without `@latest`, so cached old CLIs are common.
- **Hold v3.1 on a long-lived branch until 1.4.3 fades**: rejected, because the docs site and the default branch would drift apart.
- **Bundle both registries into the npm package**: rejected, because every component fix would then need a CLI release.

## Consequences

- `registry/core` takes **v3.0-compatible maintenance fixes only**. Any edit there reaches Legacy CLI and v3.0 projects on 1.5 immediately. v3.1 work never goes there. No CI guard; this is a team rule.
- Install folders differ by version. v3.1 files install to `components/tailgrids/`; v3.0 files stay in `components/tailgrids/core/`. `migrate` moves all files out of `core/` and rewrites imports.
