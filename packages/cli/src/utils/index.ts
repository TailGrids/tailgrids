import fs from "node:fs/promises";
import path from "node:path";
import type { RegistryVersion } from "./project-config.ts";

type GetDefaultTargetPathParams = {
  type: string;
  sourcePath: string;
  srcExists?: boolean;
  /** Registry version; v3.0 (default) installs under `core/`, v3.1 flat. */
  version?: RegistryVersion;
};

export function getDefaultTargetPath({
  type,
  sourcePath,
  srcExists,
  version = "3.0"
}: GetDefaultTargetPathParams) {
  const cwd = process.cwd();
  const filename = path.basename(sourcePath);

  const baseDir = srcExists ? "src" : "";

  const subDir = version === "3.1" ? [] : [type];

  return path.join(
    cwd,
    baseDir,
    "components",
    "tailgrids",
    ...subDir,
    filename
  );
}

export async function directoryExists(dirPath: string) {
  try {
    const stat = await fs.stat(dirPath);
    return stat.isDirectory();
  } catch {
    return false;
  }
}

export async function getTargetDirectory() {
  const cwd = process.cwd();
  const srcExists = await directoryExists(path.join(cwd, "src"));

  const targetDir = srcExists
    ? path.join(cwd, "src", "component", "tailgrids")
    : path.join(cwd, "component", "tailgrids");

  return targetDir;
}
