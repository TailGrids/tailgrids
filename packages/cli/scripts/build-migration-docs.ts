import fs from "node:fs";
import path from "node:path";
import {
  renderAgentPrompt,
  renderMigrationGuide
} from "../src/migrate/docs.ts";

// Writes the agent prompt and the migration guide from the mapping table
// (docs/specs/v3.1-mapping/mapping.json). Run through `npm run registry:build`.
const repoRoot = path.resolve(import.meta.dirname, "../../..");
const targets: Array<[string, string]> = [
  ["apps/docs/public/migrate/agent-prompt.md", renderAgentPrompt()],
  ["apps/docs/content/get-started/migration-guide.mdx", renderMigrationGuide()]
];

for (const [file, content] of targets) {
  const full = path.join(repoRoot, file);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content, "utf8");
  console.log(`wrote ${file}`);
}
