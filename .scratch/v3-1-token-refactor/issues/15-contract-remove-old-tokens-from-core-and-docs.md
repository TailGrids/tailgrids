# 15: Contract — remove old tokens from core and docs

Spec: docs/specs/v3.1-token-refactor.md · Vocabulary: GLOSSARY.md

**What to build:** Once every core component is migrated, the docs site stops importing the compatibility stylesheet, and the contract check forbids any old token in core components. The compatibility stylesheet keeps shipping for consumers and its coverage check stays.

**Blocked by:** 06, 07, 08, 09, 10, 11, 12, 13

**Status:** ready-for-agent

- [ ] Docs site renders correctly without the compatibility stylesheet, light and dark
- [ ] Contract check fails if a core component references an old token
- [ ] Compatibility stylesheet still shipped and still fully covers v3 core tokens
- [ ] Docs-only styling cleaned of old variables
