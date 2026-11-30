import { removedSentence } from "./docs.ts";
import { HANDOFF_AGENT_FILE, HANDOFF_PROGRESS_FILE, HANDOFF_TICKETS_DIR, WAVE3_TICKET_NAME } from "./handoff-paths.ts";
import { DEFAULT_PROJECT_FACTS, buildCommand, cliCommand } from "./project-facts.ts";
import type { HandoffContext } from "./handoff.ts";

/**
 * Wave 3 of the hand-off folder: one serial ticket, run by the main agent
 * after every wave-1 and wave-2 ticket is done. It recomposes the Removed
 * components (Modal, Overlay), maps the project tokens only if the developer
 * asks, and runs the done check.
 */

export const WAVE3_TICKET_FILE = `${HANDOFF_TICKETS_DIR}/${WAVE3_TICKET_NAME}`;

export const wave3ProgressLines = (): string[] => [
  `- [ ] [Wave 3: wrap-up](tickets/${WAVE3_TICKET_NAME}): recompose Removed components, then the done check`
];

export function renderWave3Ticket({ result, reportFile, project = DEFAULT_PROJECT_FACTS }: HandoffContext): string {
  const { removed } = result.plan.components;
  const { projectTokens } = result.plan;
  const moved = new Map(result.moved.map((move) => [move.from, move.to]));
  const build = buildCommand(project);
  return [
    "# Wave 3: wrap-up (serial)",
    "",
    "## Goal",
    "",
    "Run this yourself, once, after every wave-1 and wave-2 ticket is done. Do not hand it to a parallel agent.",
    "",
    "## 1. Removed components",
    "",
    removedSentence(" in v3.1. Recompose each usage with {replace} by hand."),
    "",
    ...(removed.length > 0
      ? ["Found in this project:", "", ...removed.map((c) => `- \`${moved.get(c.file) ?? c.file}\` (${c.component})`)]
      : ["None found in this project. Skip this step."]),
    "",
    "## 2. Project tokens",
    "",
    "Custom properties this project defined itself. `migrate` left them unchanged. Map them onto the v3.1 semantic tokens only if the developer asks; otherwise leave them.",
    "",
    ...(projectTokens.length > 0
      ? projectTokens.map((token) => `- \`${token.name}\` (${token.uses} uses)`)
      : ["None found."]),
    "",
    "## 3. Done check",
    "",
    "1. `npx tsc --noEmit` passes.",
    build ? `2. The project build passes (\`${build}\`).` : "2. The project has no `build` script. Skip the build.",
    `3. \`${cliCommand(project, "migrate --dry-run")}\` reports no \`fix\` item (work list: \`${reportFile}\`).`,
    `4. Every \`decide\` item has a one-line note in \`${HANDOFF_PROGRESS_FILE}\`.`,
    `5. Visual check in light and dark mode (see \`${HANDOFF_AGENT_FILE}\`).`,
    ""
  ].join("\n");
}

export function buildWave3Files(context: HandoffContext): Record<string, string> {
  return { [WAVE3_TICKET_FILE]: renderWave3Ticket(context) };
}
