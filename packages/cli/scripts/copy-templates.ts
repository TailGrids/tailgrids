import fs from "node:fs/promises";
import path from "node:path";
import { DEFAULT_COMPAT_PATH, DEFAULT_THEME_PATH } from "./token-contract.ts";

async function copyDir(src: string, dest: string) {
  await fs.mkdir(dest, { recursive: true });
  for (const entry of await fs.readdir(src, { withFileTypes: true })) {
    const from = path.join(src, entry.name);
    const to = path.join(dest, entry.name);
    if (entry.isDirectory()) await copyDir(from, to);
    else await fs.copyFile(from, to);
  }
}

/**
 * Copies the CLI templates into `destDir` and adds the theme stylesheet and
 * the compatibility stylesheet, sourced from the canonical files at build time
 * so they cannot drift.
 */
export async function copyTemplates(srcTemplates: string, destDir: string) {
  await copyDir(srcTemplates, destDir);
  const themesDir = path.join(destDir, "themes");
  await fs.mkdir(themesDir, { recursive: true });
  await fs.copyFile(DEFAULT_THEME_PATH, path.join(themesDir, "tailgrids.css"));
  await fs.copyFile(
    DEFAULT_COMPAT_PATH,
    path.join(themesDir, "tailgrids-v3.0-compat.css")
  );
}
