import { getRemovedComponents } from "./mapping.ts";

export const AGENT_PROMPT_URL =
  "https://tailgrids.com/docs/migrate/agent-prompt.md";
export const GUIDE_URL = "https://tailgrids.com/docs/get-started/migration-guide";

const joinNames = (names: string[]): string =>
  names.length <= 1 ? (names[0] ?? "") : `${names.slice(0, -1).join(", ")} and ${names.at(-1)}`;

/** "Modal and Overlay no longer exist. <tail>" from the mapping's removed components; `{replace}` is the replacement list. */
export function removedSentence(tail: string): string {
  const removed = getRemovedComponents();
  const replacements = [...new Set(removed.flatMap((r) => (r.replaceWith ? [r.replaceWith] : [])))];
  return `${joinNames(removed.map((r) => r.name))} no longer exist${removed.length === 1 ? "s" : ""}${tail.replace("{replace}", joinNames(replacements))}`;
}

/**
 * Rules shared by the public agent prompt (`apps/docs/public/migrate/agent-prompt.md`,
 * maintained by hand) and the generated `AGENT.md` (handoff.ts). Keep them in sync.
 */
export const RULE_TOKENS =
  "Never invent tokens. Only the semantic tokens in the mapping exist: `background`, `foreground` (body text), `title` (headings and other strong text), `card`, `popover`, `primary`, `secondary`, `muted`, `accent`, `destructive`, `success`, `warning`, `info` (each with a `-foreground` pair), `border`, `input`, `ring`. Everything else comes from the Tailwind default palette.";
export const RULE_FOREGROUND =
  "`-foreground` always means text/icon on a **solid fill** of that color. Text on a tinted surface uses the main color (`text-destructive` on `bg-destructive/10`).";
export const RULE_ARIA =
  "Keep React Aria behavior props (`onPress`, `isDisabled`, `isInvalid`, `isRequired`, `isReadOnly`); the DOM-style `onClick`/`disabled`/`invalid`/`required`/`readOnly` equivalents are removed.";
