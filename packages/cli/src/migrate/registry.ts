import fs from "node:fs";
import path from "node:path";
import { getDirname } from "../utils/get-dirname.ts";

function candidates(registryFile: string): string[] {
  const dir = getDirname();
  return [
    // Built package: tsup copies the ready components' registry sources here.
    path.join(dir, "registry", registryFile),
    // Monorepo test/dev fallback.
    path.resolve(dir, "../../../..", "apps/docs/src/registry/core", registryFile)
  ];
}

let repoRoot: string | undefined;

export function getRepoRoot(): string {
  repoRoot ??= path.resolve(getDirname(), "../../../..");
  return repoRoot;
}

/**
 * The v3.1 registry source used to replace a pristine v3 component copy.
 * Looked up next to the built CLI first, then from the monorepo checkout.
 */
export function readRegistrySource(registryFile: string): string {
  for (const candidate of candidates(registryFile)) {
    if (fs.existsSync(candidate)) {
      return fs.readFileSync(candidate, "utf8");
    }
  }

  throw new Error(
    `Could not find registry source for "${registryFile}". Looked in:\n` +
      candidates(registryFile)
        .map((candidate) => `  - ${candidate}`)
        .join("\n")
  );
}
