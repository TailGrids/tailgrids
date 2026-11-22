import path from "node:path";
import { Command } from "commander";
import { migrate } from "../migrate/index.ts";

export const migrateCommand = new Command("migrate")
  .description("Migrate a v3 project to the v3.1 token contract and component APIs")
  .argument("[dir]", "project directory to migrate", ".")
  .option("--dry-run", "print the diff without writing any files")
  .action(async (dir: string, options: { dryRun?: boolean }) => {
    const result = await migrate({
      cwd: path.resolve(process.cwd(), dir),
      dryRun: options.dryRun === true
    });

    if (options.dryRun) {
      process.stdout.write(result.diff);
    }

    process.stdout.write(`${result.output}\n`);
  });
