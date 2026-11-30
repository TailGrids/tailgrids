/**
 * Names of the hand-off folder and the files in it. One module so the writers
 * (`handoff.ts`, `wave1.ts`, `wave2.ts`, `wave3.ts`), the runner and the
 * messages in `index.ts` never repeat a literal.
 */

export const HANDOFF_DIR = "tailgrids-migrate";
export const HANDOFF_TICKETS_DIR = `${HANDOFF_DIR}/tickets`;
export const HANDOFF_AGENT_FILE = `${HANDOFF_DIR}/AGENT.md`;
export const HANDOFF_PROGRESS_FILE = `${HANDOFF_DIR}/progress.md`;

/** Ticket file names, relative to `HANDOFF_TICKETS_DIR`. */
export const WAVE1_TICKET_PREFIX = "wave1-";
export const WAVE2_TICKET_PREFIX = "wave-2-";
export const WAVE3_TICKET_NAME = "wave-3-wrap-up.md";

/** The one-line prompt every agent is launched with. */
export const HANDOFF_PROMPT = `Read \`${HANDOFF_AGENT_FILE}\` and follow it.`;
