import fs from "node:fs";
import path from "node:path";
import type { CssAnswers, MigrateResult } from "./index.ts";
import { buildWave1Files, wave1ProgressLines, type Wave1Copy } from "./wave1.ts";
import { RULE_ARIA, RULE_FOREGROUND, RULE_TOKENS } from "./docs.ts";
import { buildWave2Files, planWave2, wave2TicketFile } from "./wave2.ts";
import { buildWave3Files, wave3ProgressLines } from "./wave3.ts";

/**
 * The hand-off folder: `tailgrids-migrate/` in the project root, a small work
 * package for a coding agent. Later tickets extend `buildHandoffFiles` with
 * tickets, references and labels; `writeHandoff` writes whatever it returns.
 */

export const HANDOFF_DIR = "tailgrids-migrate";
export const HANDOFF_AGENT_FILE = `${HANDOFF_DIR}/AGENT.md`;
export const HANDOFF_PROGRESS_FILE = `${HANDOFF_DIR}/progress.md`;

/** The one-line prompt every agent is launched with. */
export const HANDOFF_PROMPT = `Read \`${HANDOFF_AGENT_FILE}\` and follow it.`;

export interface HandoffContext {
  result: MigrateResult;
  answers: CssAnswers;
  /** file name of the migration report in the project root */
  reportFile: string;
  /** wave-1 copies with their sources, from `loadWave1Copies` (wave1.ts) */
  wave1?: Wave1Copy[];
}

/** Whether a real run leaves work an agent could pick up. */
export function needsHandoff(result: MigrateResult): boolean {
  return result.plan.hasFollowUp;
}

const yesNo = (value: boolean) => (value ? "yes" : "no");

const MAX_LISTED = 12;
const listNames = (names: string[]): string =>
  names.length === 0
    ? "none"
    : names.length > MAX_LISTED
      ? `${names.slice(0, MAX_LISTED).join(", ")} and ${names.length - MAX_LISTED} more`
      : names.join(", ");

export function renderAgentMd({ result, answers, reportFile }: HandoffContext): string {
  const { plan } = result;
  const { customised, renamed, removed } = plan.components;
  const kept = [...customised, ...renamed.filter((entry) => !entry.pristine)];
  const names = (list: { component: string }[]) => listNames(list.map((c) => c.component));
  return [
    "# Finish the Tailgrids v3.0 to v3.1 migration",
    "",
    "`tailgrids migrate` already changed this project. Finish the work it left. This folder is temporary: the developer deletes it afterwards.",
    "",
    "## Project",
    "",
    `- Theme stylesheet: ${plan.mainStylesheet ?? "none found"}`,
    `- Theme replaced: ${yesNo(answers.css)}`,
    `- Compatibility stylesheet: ${yesNo(answers.compat)}`,
    `- Customised copies kept: ${names(kept)}`,
    `- Removed components (recompose by hand): ${names(removed)}`,
    `- Project tokens left unchanged: ${plan.projectTokens.length}`,
    `- Work list: \`${reportFile}\``,
    "",
    "## Rules",
    "",
    "- Never write a v3.1 component from memory. Merge your ticket's `reference/` v3.0 changes onto the real v3.1 source.",
    `- ${RULE_TOKENS}`,
    `- ${RULE_FOREGROUND}`,
    `- ${RULE_ARIA}`,
    "- Edit only the files your ticket owns.",
    "- Do not edit the theme stylesheet, the compatibility stylesheet or any `.bak` file.",
    "- Do not run `tailgrids migrate` again without `--dry-run`.",
    "",
    "## Waves",
    "",
    "Do the tickets in `tailgrids-migrate/tickets/` in this order. Tick each one in `progress.md`.",
    "",
    "1. Wave 1 (`wave1-*`, parallel): port one customised copy per ticket. Check: `npx tsc --noEmit` has no error inside the component folder.",
    "2. Wave 2 (`wave-2-*`, parallel): call sites and review items, one ticket per folder. Start only when wave 1 is done. Check: `npx tsc --noEmit` is clean.",
    "3. Wave 3 (`wave-3-wrap-up`, serial, you): recompose Modal and Overlay with Dialog, map project tokens only if the developer asks, then run the done check.",
    "",
    "Run the tickets of one wave as parallel subagents when you can start them. Without subagents, work through the same tickets one after another, in the same order. The result is the same.",
    "",
    "## Visual check",
    "",
    "Try a browser tool first. If it is blocked, start the dev server and give the developer a list of the pages and routes you changed, to look at in light and dark mode.",
    "",
    "## Done",
    "",
    "- `npx tsc --noEmit` and the project build (`npm run build`) pass.",
    "- `npx @tailgrids/cli@latest migrate --dry-run` reports no `fix` item.",
    "- Every `decide` item has a one-line note in `progress.md` (keep it, or say what you changed).",
    ""
  ].join("\n");
}

export function renderProgressMd(context: HandoffContext): string {
  const { reportFile, wave1 } = context;
  const wave2 = planWave2(context).map(
    (ticket) =>
      `- [ ] [Wave 2, ticket ${ticket.number}: ${ticket.directory || "project root"}](${path.posix.relative(HANDOFF_DIR, wave2TicketFile(ticket))})`
  );
  return [
    "# Migration progress",
    "",
    "## Wave 1",
    "",
    ...wave1ProgressLines(wave1 ?? []),
    "",
    "## Wave 2",
    "",
    ...wave2,
    "",
    "## Wave 3",
    "",
    ...wave3ProgressLines(),
    `- [ ] Work through the items in \`${reportFile}\``,
    "- [ ] Type-check and build pass",
    "",
    "## Notes for `decide` items",
    "",
    "One line per item you keep.",
    ""
  ].join("\n");
}

/** Project-relative path to file content. Extend this to add tickets and references. */
export function buildHandoffFiles(context: HandoffContext): Record<string, string> {
  return {
    [HANDOFF_AGENT_FILE]: renderAgentMd(context),
    [HANDOFF_PROGRESS_FILE]: renderProgressMd(context),
    ...buildWave1Files(context.result, context.wave1 ?? []),
    ...buildWave2Files(context),
    ...buildWave3Files(context)
  };
}

/** Replaces `tailgrids-migrate/` with a fresh folder. Returns false (writing nothing) when there is no follow-up work. */
export function writeHandoff(cwd: string, context: HandoffContext): boolean {
  if (!needsHandoff(context.result)) return false;
  fs.rmSync(path.join(cwd, HANDOFF_DIR), { recursive: true, force: true });
  for (const [file, content] of Object.entries(buildHandoffFiles(context))) {
    const target = path.join(cwd, file);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, content);
  }
  return true;
}
