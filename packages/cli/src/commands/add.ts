import { Command } from "commander";
import { handleAddCommand } from "../actions/add/index.ts";

export const addCommand = new Command("add")
  .description("Add Tailgrids components to your project")
  .argument("[components...]", "Component IDs to add (e.g., button dialog)", [])
  .option("--overwrite", "Replace existing files without asking")
  .action(async (components: string[], options: { overwrite?: boolean }) => {
    await handleAddCommand({ components, overwrite: options.overwrite });
  });
