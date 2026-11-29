import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import chalk from "chalk";
import type { MigrateRunnerHooks } from "./runner.ts";
import { REPORT_FILE } from "./runner.ts";

/**
 * Agent hand-off: detects coding-agent CLIs on the PATH, asks whether to hand
 * the leftover work to one, and starts it after the summary. Detection and
 * launching are injected so tests never start a real agent.
 */

export interface AgentSpec {
  /** name used by `--agent <name>` and the choice list */
  name: string;
  /** executable looked up on the PATH */
  command: string;
  /** arguments that start an interactive session with an initial prompt */
  args(prompt: string): string[];
}

/** Fixed table. `claude [prompt]`, `codex [PROMPT]`, `gemini -i <prompt>`, `cursor-agent [prompt]`. */
export const AGENTS: AgentSpec[] = [
  { name: "claude", command: "claude", args: (prompt) => [prompt] },
  { name: "codex", command: "codex", args: (prompt) => [prompt] },
  { name: "gemini", command: "gemini", args: (prompt) => ["-i", prompt] },
  { name: "cursor-agent", command: "cursor-agent", args: (prompt) => [prompt] }
];

export interface AgentLaunch {
  command: string;
  args: string[];
  cwd: string;
}

/** Short prompt: the report holds the work list and (offline) the agent prompt. */
export function agentPrompt(): string {
  return (
    `Finish the Tailgrids v3.0 to v3.1 migration of this project. ` +
    `Read ${REPORT_FILE}: its "Agent prompt" section has the migration rules (it works offline). ` +
    `Resolve every unresolved and review item listed in the report. ` +
    `Then, optionally, map the project tokens it lists onto v3.1 semantic tokens.`
  );
}

/** Names of the table's agents whose executable is on the PATH. */
export function detectAgents(env: NodeJS.ProcessEnv = process.env): string[] {
  const dirs = (env.PATH ?? "").split(path.delimiter).filter(Boolean);
  const extensions =
    process.platform === "win32" ? (env.PATHEXT ?? ".EXE;.CMD;.BAT").split(";") : [""];
  return AGENTS.filter((agent) =>
    dirs.some((dir) =>
      extensions.some((ext) => {
        try {
          const file = path.join(dir, agent.command + ext);
          if (!fs.statSync(file).isFile()) return false;
          fs.accessSync(file, fs.constants.X_OK);
          return true;
        } catch {
          return false;
        }
      })
    )
  ).map((agent) => agent.name);
}

/** Starts the agent with inherited stdio and waits for it to exit. */
export function launchAgent(launch: AgentLaunch): Promise<void> {
  return new Promise((resolve, reject) => {
    const child = spawn(launch.command, launch.args, {
      cwd: launch.cwd,
      stdio: "inherit",
      shell: process.platform === "win32"
    });
    child.on("error", reject);
    child.on("exit", () => resolve());
  });
}

export interface AgentHooksOptions {
  detect?: () => string[];
  launch?: (launch: AgentLaunch) => Promise<void>;
}

export function createAgentHooks(options: AgentHooksOptions = {}): MigrateRunnerHooks {
  const detect = options.detect ?? (() => detectAgents());
  const launch = options.launch ?? launchAgent;
  let chosen: string | null = null;

  return {
    async ask(context) {
      chosen = null;
      const requested = context.flags.agent;
      if (requested === false) return undefined;
      const detected = detect();

      if (typeof requested === "string") {
        if (!AGENTS.some((a) => a.name === requested)) {
          throw new Error(
            `Unknown agent "${requested}". Choose one of: ${AGENTS.map((a) => a.name).join(", ")}.`
          );
        }
        if (!detected.includes(requested)) {
          throw new Error(`Agent "${requested}" not found on your PATH.`);
        }
        if (!context.plan.hasFollowUp) return undefined;
        chosen = requested;
        return { agent: chosen };
      }

      if (detected.length === 0 || !context.plan.hasFollowUp) return undefined;
      chosen = await context.select<string | null>({
        message: "Hand off the remaining work to a coding agent afterwards?",
        flag: "--agent <name> / --no-agent",
        default: null,
        choices: [
          ...detected.map((name) => ({ name, value: name as string | null })),
          { name: "No", value: null }
        ]
      });
      return { agent: chosen };
    },

    async afterSummary(context) {
      const name = chosen;
      chosen = null;
      const spec = AGENTS.find((a) => a.name === name);
      if (!spec) return;
      if (!context.isTTY) {
        context.out.write(
          chalk.yellow(`Not starting ${spec.name}: it needs an interactive terminal.\n`)
        );
        return;
      }
      await launch({ command: spec.command, args: spec.args(agentPrompt()), cwd: context.cwd });
    }
  };
}
