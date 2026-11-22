import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { DEFAULT_THEME_PATH } from "./token-contract.ts";

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(SCRIPT_DIR, "../../..");
const MAPPING_PATH = path.join(
  REPO_ROOT,
  "docs/specs/v3.1-mapping/mapping.json"
);
const CORE_REGISTRY_DIR = path.join(
  REPO_ROOT,
  "apps/docs/src/registry/core"
);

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
 * Copies the CLI templates into `destDir` and adds the theme stylesheet,
 * sourced from the canonical file at build time so it cannot drift.
 */
export async function copyTemplates(srcTemplates: string, destDir: string) {
  await copyDir(srcTemplates, destDir);
  const themesDir = path.join(destDir, "themes");
  await fs.mkdir(themesDir, { recursive: true });
  await fs.copyFile(DEFAULT_THEME_PATH, path.join(themesDir, "tailgrids.css"));
}

interface MappingFile {
  components: Array<{
    codemod?: {
      ready?: boolean;
      registryFile?: string;
      files?: Array<{ registryFile: string }>;
    };
  }>;
}

/**
 * Copies the v3.1 registry sources of every "ready" component into
 * `dist/registry`, where the migrate codemod reads them from at runtime.
 * The list comes from mapping.json so no component names live in code.
 */
export async function copyRegistries(destDir: string) {
  const mapping = JSON.parse(
    await fs.readFile(MAPPING_PATH, "utf8")
  ) as MappingFile;

  await fs.mkdir(destDir, { recursive: true });

  for (const component of mapping.components) {
    const codemod = component.codemod;
    if (!codemod?.ready) continue;
    const registryFiles = [
      ...(codemod.registryFile ? [codemod.registryFile] : []),
      ...(codemod.files ?? []).map((file) => file.registryFile)
    ];
    for (const registryFile of registryFiles) {
      const destination = path.join(destDir, registryFile);
      await fs.mkdir(path.dirname(destination), { recursive: true });
      await fs.copyFile(
        path.join(CORE_REGISTRY_DIR, registryFile),
        destination
      );
    }
  }
}
