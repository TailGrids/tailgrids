import fs from "node:fs";
import path from "node:path";

/**
 * Facts about the project that the hand-off folder needs to give commands an
 * agent can run: the package manager, the framework, the `build` script and the
 * form of CLI invocation that ran `migrate`.
 */

export type PackageManager = "bun" | "pnpm" | "yarn" | "npm";
export type Framework = "Next.js" | "Vite" | "other";

export interface ProjectFacts {
  packageManager: PackageManager;
  framework: Framework;
  /** the project's own `build` script exists */
  hasBuildScript: boolean;
  /** package manager that ran `migrate` (from the user agent), else the lockfile's */
  invokedWith: PackageManager;
}

export const DEFAULT_PROJECT_FACTS: ProjectFacts = {
  packageManager: "npm",
  framework: "other",
  hasBuildScript: true,
  invokedWith: "npm"
};

const LOCKFILES: [string, PackageManager][] = [
  ["bun.lock", "bun"],
  ["bun.lockb", "bun"],
  ["pnpm-lock.yaml", "pnpm"],
  ["yarn.lock", "yarn"],
  ["package-lock.json", "npm"]
];

function readPackageJson(cwd: string): {
  scripts?: Record<string, string>;
  dependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
} {
  try {
    return JSON.parse(fs.readFileSync(path.join(cwd, "package.json"), "utf8"));
  } catch {
    return {};
  }
}

export function detectProjectFacts(cwd: string, env: NodeJS.ProcessEnv = process.env): ProjectFacts {
  const pkg = readPackageJson(cwd);
  const deps = { ...pkg.dependencies, ...pkg.devDependencies };
  const packageManager = LOCKFILES.find(([file]) => fs.existsSync(path.join(cwd, file)))?.[1] ?? "npm";
  const agent = /^(bun|pnpm|yarn|npm)\//.exec(env.npm_config_user_agent ?? "")?.[1] as PackageManager | undefined;
  return {
    packageManager,
    framework: "next" in deps ? "Next.js" : "vite" in deps ? "Vite" : "other",
    hasBuildScript: typeof pkg.scripts?.build === "string",
    invokedWith: agent ?? packageManager
  };
}

/** Runs a package without installing it, as the package manager spells it. */
const EXEC: Record<PackageManager, string> = {
  bun: "bunx",
  pnpm: "pnpm dlx",
  yarn: "npx",
  npm: "npx"
};

/** `build` with the project's package manager, or null when the project has no `build` script. */
export function buildCommand(facts: ProjectFacts): string | null {
  return facts.hasBuildScript ? `${facts.packageManager} run build` : null;
}

/** The Tailgrids CLI in the form that ran `migrate` (no `@latest`: that may predate v3.1). */
export function cliCommand(facts: ProjectFacts, args: string): string {
  return `${EXEC[facts.invokedWith]} @tailgrids/cli ${args}`;
}
