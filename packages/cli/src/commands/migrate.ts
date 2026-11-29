import path from "node:path";
import { confirm, select } from "@inquirer/prompts";
import { Command } from "commander";
import { createAgentHooks } from "../migrate/agent.ts";
import { runMigrate, type MigrateFlags, type Prompter } from "../migrate/runner.ts";

const prompter: Prompter = {
  confirm: (question) => confirm(question),
  select: (question) => select(question)
};

export const migrateCommand = new Command("migrate")
  .description("Migrate a v3.0 project to v3.1 (components, tokens, theme)")
  .argument("[dir]", "project directory to migrate", ".")
  .option("-y, --yes", "accept the confirmations and the recommended answers")
  .option("--css", "replace the Tailgrids theme with the v3.1 theme stylesheet")
  .option("--no-css", "leave the main stylesheet's theme alone")
  .option("--compat", "add the v3.0 compatibility stylesheet")
  .option("--no-compat", "do not add the compatibility stylesheet")
  .option("--agent <name>", "hand off to this coding agent afterwards (claude, codex, gemini, cursor-agent)")
  .option("--no-agent", "do not offer the coding agent hand-off")
  .option("--verbose", "print the full diff")
  .option("--dry-run", "show the plan and the answers it would use; write nothing")
  .action(async (dir: string, options: MigrateFlags) => {
    process.exitCode = await runMigrate({
      cwd: path.resolve(process.cwd(), dir),
      flags: options,
      prompter,
      out: process.stdout,
      isTTY: process.stdin.isTTY === true,
      spinner: process.stdout.isTTY === true,
      hooks: createAgentHooks()
    });
  });
