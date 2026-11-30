import fs from "node:fs";
import path from "node:path";

const SKIP_DIRECTORIES = new Set(["node_modules", "dist", ".next", ".git"]);
export const SOURCE_EXTENSIONS = new Set([".ts", ".tsx", ".js", ".jsx"]);
export const STYLESHEET_EXTENSIONS = new Set([".css"]);

/**
 * Recursively lists files with one of `extensions` (default: JS/TS sources)
 * under `root`, skipping build and vendor dirs.
 */
export function discoverFiles(
  root: string,
  extensions: Set<string> = SOURCE_EXTENSIONS
): string[] {
  const files: string[] = [];

  const walk = (directory: string) => {
    let entries: fs.Dirent[];
    try {
      entries = fs.readdirSync(directory, { withFileTypes: true });
    } catch {
      return;
    }

    for (const entry of entries) {
      const full = path.join(directory, entry.name);
      if (entry.isDirectory()) {
        if (SKIP_DIRECTORIES.has(entry.name)) continue;
        walk(full);
        continue;
      }
      if (entry.isFile() && extensions.has(path.extname(entry.name))) {
        files.push(full);
      }
    }
  };

  walk(root);
  return files.sort();
}

export function toPosix(value: string): string {
  return value.split(path.sep).join("/");
}

export function relativeFile(cwd: string, absolute: string): string {
  return toPosix(path.relative(cwd, absolute));
}

/** Removes a known source extension, if present. */
export function withoutExtension(file: string): string {
  return file.replace(/\.(?:tsx?|jsx?)$/, "");
}

/** Lists every file (any extension) under `root`, recursively. */
export function listAllFiles(root: string): string[] {
  const files: string[] = [];
  const walk = (directory: string) => {
    for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
      const full = path.join(directory, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (entry.isFile()) files.push(full);
    }
  };
  walk(root);
  return files.sort();
}
