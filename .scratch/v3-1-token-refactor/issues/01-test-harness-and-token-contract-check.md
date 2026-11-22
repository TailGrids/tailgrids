# 01: Test harness and token contract check

Spec: docs/specs/v3.1-token-refactor.md · Vocabulary: GLOSSARY.md

**What to build:** Introduce Vitest to the monorepo and a token contract check that runs as part of the registry build. The check compiles the theme stylesheet with Tailwind and fails if any utility class used by a core component does not resolve to a defined token. It must pass against today's stylesheet and components, so it can guard every later ticket.

**Blocked by:** None (can start immediately)

**Status:** ready-for-agent

- [ ] Vitest runs from the root via turbo, and CI runs it
- [ ] The contract check runs during the registry build and passes on the current code
- [ ] Introducing a non-existent token class into a core component makes the check fail with a message naming the component and the class
- [ ] The check can be pointed at a different theme stylesheet (needed by 02)
