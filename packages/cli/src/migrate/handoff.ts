import fs from "node:fs";
import path from "node:path";
import type { CssAnswers, MigrateResult } from "./index.ts";
import { buildWave1Files, wave1ProgressLines, type Wave1Copy } from "./wave1.ts";
import { buildWave2Files } from "./wave2.ts";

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

export function renderAgentMd({ result, answers, reportFile }: HandoffContext): string {
  const { plan } = result;
  const { customised, removed } = plan.components;
  const names = (list: { component: string }[]) =>
    list.map((c) => c.component).join(", ") || "none";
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
    `- Customised copies kept: ${names(customised)}`,
    `- Removed components (recompose by hand): ${names(removed)}`,
    `- Project tokens left unchanged: ${plan.projectTokens.length}`,
    `- Work list: \`${reportFile}\``,
    "",
    "## Rules",
    "",
    "- Never write a v3.1 component from memory. Use the real v3.1 source.",
    "- Only the semantic tokens exist. `-foreground` means text on a solid fill.",
    "- Keep React Aria props (`onPress`, `isDisabled`, ...).",
    "- Do not edit the theme stylesheet, the compatibility stylesheet or any `.bak` file.",
    "- Do not run `tailgrids migrate` again without `--dry-run`.",
    "",
    `Progress is tracked in \`${HANDOFF_PROGRESS_FILE}\`: tick items as you finish them.`,
    ""
  ].join("\n");
}

export function renderProgressMd({ reportFile, wave1 }: HandoffContext): string {
  return [
    "# Migration progress",
    "",
    ...wave1ProgressLines(wave1 ?? []),
    `- [ ] Work through the items in \`${reportFile}\``,
    "- [ ] Type-check and build pass",
    ""
  ].join("\n");
}

/** Project-relative path to file content. Extend this to add tickets and references. */
export function buildHandoffFiles(context: HandoffContext): Record<string, string> {
  return {
    [HANDOFF_AGENT_FILE]: renderAgentMd(context),
    [HANDOFF_PROGRESS_FILE]: renderProgressMd(context),
    ...buildWave1Files(context.result, context.wave1 ?? []),
    ...buildWave2Files(context)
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
