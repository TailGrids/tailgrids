import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");

export default defineConfig({
  test: {
    include: ["tests/**/*.test.ts"],
    // Tests read the v3.1 sources from the monorepo, never from the network.
    env: {
      TAILGRIDS_REGISTRY_V3_1: path.join(REPO_ROOT, "apps/docs/src/registry/ui"),
      TAILGRIDS_REGISTRY_V3_0: path.join(REPO_ROOT, "apps/docs/src/registry/core")
    }
  }
});
