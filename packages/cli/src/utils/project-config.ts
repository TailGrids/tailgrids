import fs from "node:fs/promises";
import path from "node:path";

export type RegistryVersion = "3.0" | "3.1";

export const REGISTRY_VERSIONS: readonly RegistryVersion[] = ["3.0", "3.1"];

const CONFIG_FILE = "tailgrids.config.json";

export type ProjectConfig = {
  registryVersion: RegistryVersion;
  [key: string]: unknown;
};

async function readRaw(cwd: string): Promise<Record<string, unknown> | null> {
  try {
    return JSON.parse(await fs.readFile(path.join(cwd, CONFIG_FILE), "utf-8"));
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return null;
    throw error;
  }
}

/** Missing file or missing field means "3.0" (Legacy CLI projects). */
export async function readProjectConfig(cwd: string): Promise<ProjectConfig> {
  const raw = (await readRaw(cwd)) ?? {};
  const value = raw.registryVersion;
  if (value === undefined) return { ...raw, registryVersion: "3.0" };
  if (!REGISTRY_VERSIONS.includes(value as RegistryVersion)) {
    throw new Error(
      `Unknown registryVersion "${String(value)}" in ${CONFIG_FILE}. Please upgrade the Tailgrids CLI (npx @tailgrids/cli@latest).`
    );
  }
  return { ...raw, registryVersion: value as RegistryVersion };
}

/** Rewrites only registryVersion; other keys and their order are kept. */
export async function setRegistryVersion(
  cwd: string,
  version: RegistryVersion
): Promise<void> {
  const raw = (await readRaw(cwd)) ?? {};
  raw.registryVersion = version;
  await fs.writeFile(
    path.join(cwd, CONFIG_FILE),
    JSON.stringify(raw, null, 2),
    "utf-8"
  );
}
