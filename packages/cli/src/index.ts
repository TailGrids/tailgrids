#!/usr/bin/env node

import { Command } from "commander";
import { initCommand } from "./commands/init.ts";
import { addCommand } from "./commands/add.ts";
import { migrateCommand } from "./commands/migrate.ts";

process.on("SIGINT", () => process.exit(0));
process.on("SIGTERM", () => process.exit(0));

async function main() {
  const program = new Command()
    .name("tailgrids")
    .description("A CLI tool for managing Tailgrids components")
    .version("1.0.0");

  program.addCommand(initCommand).addCommand(addCommand).addCommand(migrateCommand);

  program.parse();
}

main();
